#!/usr/bin/env python3
"""Sync project assets and approved renders between the repo and Google Drive.

Configure optional target folder IDs via environment variables (or .env):
  - VIDEOGEN_DRIVE_ROOT_ID
  - VIDEOGEN_DRIVE_PROJECTS_ID
  - VIDEOGEN_DRIVE_BRAND_ID
  - VIDEOGEN_DRIVE_RENDERS_ID
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

FOLDER_MIME = "application/vnd.google-apps.folder"

DEFAULT_DRIVE_ROOT_ID = os.environ.get("VIDEOGEN_DRIVE_ROOT_ID", "")
DEFAULT_PROJECTS_ID = os.environ.get("VIDEOGEN_DRIVE_PROJECTS_ID", "")
DEFAULT_BRAND_ID = os.environ.get("VIDEOGEN_DRIVE_BRAND_ID", "")
DEFAULT_RENDERS_ID = os.environ.get("VIDEOGEN_DRIVE_RENDERS_ID", "")


def require_folder_id(folder_id: str, env_name: str) -> str:
    if not folder_id:
        raise RuntimeError(
            f"{env_name} is not set. Configure your Google Drive folder ID in environment variables or skip optional Drive sync (local renders live in output/)."
        )
    return folder_id

REPO_ROOT = Path(__file__).resolve().parent.parent


def run_gdrive(args: list[str], expect_json: bool = False) -> object:
    """Execute a gdrive CLI command and return parsed JSON or stdout text."""
    gdrive_bin = shutil.which("gdrive")
    if gdrive_bin is None:
        raise RuntimeError(
            "The 'gdrive' CLI was not found on PATH. Ensure the Google Drive plugin is installed and enabled."
        )
    cmd = [gdrive_bin, *args]
    if expect_json and "--json" not in cmd:
        cmd.append("--json")
    proc = subprocess.run(cmd, capture_output=True, text=True)
    if proc.returncode != 0:
        detail = proc.stderr.strip() or proc.stdout.strip() or f"exit code {proc.returncode}"
        raise RuntimeError(f"gdrive failed ({' '.join(args[:2])}): {detail}")
    out = proc.stdout.strip()
    if not expect_json:
        return out
    return json.loads(out) if out else []


def list_folder(folder_id: str) -> list[dict]:
    """Return all items in a Drive folder."""
    data = run_gdrive(["readonly", "ls", folder_id, "--max", "0"], expect_json=True)
    return data if isinstance(data, list) else []


def find_child(folder_id: str, name: str, is_folder: bool | None = None) -> dict | None:
    """Find a direct child item in folder_id by exact name."""
    for item in list_folder(folder_id):
        if item.get("name") != name:
            continue
        if is_folder is True and item.get("mimeType") != FOLDER_MIME:
            continue
        if is_folder is False and item.get("mimeType") == FOLDER_MIME:
            continue
        return item
    return None


def ensure_folder(parent_id: str, name: str) -> str:
    """Return the ID of subfolder `name` under `parent_id`, creating it if absent."""
    existing = find_child(parent_id, name, is_folder=True)
    if existing:
        return existing["id"]
    created = run_gdrive(["mutate", "mkdir", name, "--parent", parent_id], expect_json=True)
    if isinstance(created, list) and created:
        return created[0]["id"]
    if isinstance(created, dict) and "id" in created:
        return created["id"]
    # Fallback lookup if mkdir returned plain text or an unexpected shape
    found = find_child(parent_id, name, is_folder=True)
    if not found:
        raise RuntimeError(f"Created folder '{name}' under {parent_id}, but could not resolve its ID.")
    return found["id"]


def upload_or_update_file(local_path: Path, parent_id: str, skip_existing: bool = False) -> str:
    """Upload a local file to `parent_id`, updating in-place if a file with the same name exists."""
    if not local_path.is_file():
        raise FileNotFoundError(f"Local file does not exist: {local_path}")
    existing = find_child(parent_id, local_path.name, is_folder=False)
    if existing:
        if skip_existing:
            print(f"[skip] {local_path.name} already in Drive ({existing['id']})")
            return existing["id"]
        print(f"[update] {local_path} -> Drive ID {existing['id']}")
        run_gdrive(["mutate", "update", existing["id"], str(local_path)], expect_json=False)
        return existing["id"]

    print(f"[upload] {local_path} -> folder {parent_id}")
    res = run_gdrive(["mutate", "upload", str(local_path), "--parent", parent_id], expect_json=True)
    if isinstance(res, dict) and "id" in res:
        return res["id"]
    if isinstance(res, list) and res and "id" in res[0]:
        return res[0]["id"]
    found = find_child(parent_id, local_path.name, is_folder=False)
    return found["id"] if found else ""


def sync_dir_up(local_dir: Path, drive_parent_id: str, skip_existing: bool = False) -> int:
    """Recursively upload all files in `local_dir` into `drive_parent_id`."""
    if not local_dir.exists():
        print(f"[warn] Local directory missing, skipping: {local_dir}")
        return 0
    count = 0
    for entry in sorted(local_dir.iterdir()):
        if entry.name.startswith(".") or entry.name == "__pycache__":
            continue
        if entry.is_dir():
            sub_id = ensure_folder(drive_parent_id, entry.name)
            count += sync_dir_up(entry, sub_id, skip_existing=skip_existing)
        elif entry.is_file():
            upload_or_update_file(entry, drive_parent_id, skip_existing=skip_existing)
            count += 1
    return count


def sync_dir_down(drive_folder_id: str, local_dir: Path, overwrite: bool = False) -> int:
    """Recursively download all files in `drive_folder_id` into `local_dir`."""
    local_dir.mkdir(parents=True, exist_ok=True)
    count = 0
    for item in list_folder(drive_folder_id):
        name = item["name"]
        if item.get("mimeType") == FOLDER_MIME:
            count += sync_dir_down(item["id"], local_dir / name, overwrite=overwrite)
            continue
        target = local_dir / name
        if target.exists() and not overwrite:
            print(f"[skip] Local file already exists: {target}")
            continue
        print(f"[download] {name} -> {target}")
        run_gdrive(["readonly", "download", item["id"], "--out", str(target)], expect_json=False)
        count += 1
    return count


def default_local_render_dir() -> Path:
    """Return VIDEOGEN_EXPORT_DIR, D:\\Generated_Videos if present on Windows, or ./output."""
    env_dir = os.environ.get("VIDEOGEN_EXPORT_DIR")
    if env_dir:
        return Path(env_dir).expanduser()
    if os.name == "nt" and Path("D:/Generated_Videos").exists():
        return Path("D:/Generated_Videos")
    return REPO_ROOT / "output"


def cmd_list_renders(_args: argparse.Namespace) -> int:
    renders_id = require_folder_id(DEFAULT_RENDERS_ID, "VIDEOGEN_DRIVE_RENDERS_ID")
    items = [i for i in list_folder(renders_id) if i.get("mimeType") != FOLDER_MIME]
    if not items:
        print("No renders found in Google Drive 'renders/' folder.")
        return 0
    for item in sorted(items, key=lambda x: x.get("modifiedTime", ""), reverse=True):
        size_mb = ""
        if "size" in item and str(item["size"]).isdigit():
            size_mb = f" ({int(item['size']) / (1024 * 1024):.1f} MB)"
        print(f"{item['name']}{size_mb}  |  id={item['id']}  |  modified={item.get('modifiedTime', '')}")
    return 0


def cmd_upload_render(args: argparse.Namespace) -> int:
    renders_id = require_folder_id(DEFAULT_RENDERS_ID, "VIDEOGEN_DRIVE_RENDERS_ID")
    file_path = Path(args.file).expanduser().resolve()
    file_id = upload_or_update_file(file_path, renders_id, skip_existing=False)
    print(f"Uploaded render '{file_path.name}' to Drive renders/ (ID: {file_id}).")
    return 0


def cmd_pull_render(args: argparse.Namespace) -> int:
    renders_id = require_folder_id(DEFAULT_RENDERS_ID, "VIDEOGEN_DRIVE_RENDERS_ID")
    items = [i for i in list_folder(renders_id) if i.get("mimeType") != FOLDER_MIME]
    if not items:
        print("No renders found in Drive 'renders/' folder.", file=sys.stderr)
        return 1

    if args.latest:
        target_item = sorted(items, key=lambda x: x.get("modifiedTime", ""), reverse=True)[0]
    elif args.name:
        matches = [i for i in items if i["name"] == args.name]
        if not matches:
            print(f"Render '{args.name}' not found in Drive 'renders/'. Available:", file=sys.stderr)
            for i in items:
                print(f"  - {i['name']}", file=sys.stderr)
            return 1
        target_item = matches[0]
    else:
        print("Pass a filename or --latest.", file=sys.stderr)
        return 1

    out_dir = Path(args.out_dir).expanduser() if args.out_dir else default_local_render_dir()
    out_dir.mkdir(parents=True, exist_ok=True)
    dest = out_dir / target_item["name"]
    print(f"Downloading '{target_item['name']}' (ID: {target_item['id']}) -> {dest}")
    run_gdrive(["readonly", "download", target_item["id"], "--out", str(dest)], expect_json=False)
    print(f"Saved render to: {dest}")
    return 0


def cmd_push_project(args: argparse.Namespace) -> int:
    projects_id = require_folder_id(DEFAULT_PROJECTS_ID, "VIDEOGEN_DRIVE_PROJECTS_ID")
    proj_id = ensure_folder(projects_id, args.project)
    uploaded = 0

    public_dir = REPO_ROOT / "public" / args.project
    if public_dir.exists():
        pub_drive_id = ensure_folder(proj_id, "public")
        uploaded += sync_dir_up(public_dir, pub_drive_id, skip_existing=args.skip_existing)

    if args.include_scratch:
        scratch_dir = REPO_ROOT / "scratch" / args.project
        if scratch_dir.exists():
            scr_drive_id = ensure_folder(proj_id, "scratch")
            uploaded += sync_dir_up(scratch_dir, scr_drive_id, skip_existing=args.skip_existing)

    used_ledger = REPO_ROOT / "scratch" / "used_assets_master.txt"
    if used_ledger.is_file():
        upload_or_update_file(used_ledger, projects_id, skip_existing=False)
        uploaded += 1

    print(f"Pushed {uploaded} file(s) for project '{args.project}' to Drive.")
    return 0


def cmd_pull_project(args: argparse.Namespace) -> int:
    projects_id = require_folder_id(DEFAULT_PROJECTS_ID, "VIDEOGEN_DRIVE_PROJECTS_ID")
    proj_item = find_child(projects_id, args.project, is_folder=True)
    if not proj_item:
        print(f"Project '{args.project}' not found in Drive projects/.", file=sys.stderr)
        return 1
    downloaded = 0

    pub_item = find_child(proj_item["id"], "public", is_folder=True)
    if pub_item:
        downloaded += sync_dir_down(pub_item["id"], REPO_ROOT / "public" / args.project, overwrite=args.overwrite)

    if args.include_scratch:
        scr_item = find_child(proj_item["id"], "scratch", is_folder=True)
        if scr_item:
            downloaded += sync_dir_down(scr_item["id"], REPO_ROOT / "scratch" / args.project, overwrite=args.overwrite)

    used_ledger = find_child(projects_id, "used_assets_master.txt", is_folder=False)
    if used_ledger:
        ledger_dest = REPO_ROOT / "scratch" / "used_assets_master.txt"
        ledger_dest.parent.mkdir(parents=True, exist_ok=True)
        run_gdrive(["readonly", "download", used_ledger["id"], "--out", str(ledger_dest)], expect_json=False)
        downloaded += 1

    print(f"Pulled {downloaded} file(s) for project '{args.project}' from Drive.")
    return 0


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(description="VideoGen Studio Google Drive Cloud Sync")
    sub = parser.add_subparsers(dest="command", required=True)

    p_list = sub.add_parser("list-renders", help="List approved renders in Google Drive renders/")
    p_list.set_defaults(func=cmd_list_renders)

    p_up_r = sub.add_parser("upload-render", help="Upload a finished MP4 render to Google Drive renders/")
    p_up_r.add_argument("file", help="Path to the rendered MP4 file")
    p_up_r.set_defaults(func=cmd_upload_render)

    p_pull_r = sub.add_parser("pull-render", help="Download a finished render to local output dir")
    p_pull_r.add_argument("name", nargs="?", help="Exact file name in Drive renders/")
    p_pull_r.add_argument("--latest", action="store_true", help="Download the most recently modified render")
    p_pull_r.add_argument("--out-dir", help="Destination directory (default: VIDEOGEN_EXPORT_DIR or ./output)")
    p_pull_r.set_defaults(func=cmd_pull_render)

    p_push_p = sub.add_parser("push-project", help="Sync public/<project> (and optional scratch) up to Drive")
    p_push_p.add_argument("project", help="Project folder name under public/ and scratch/")
    p_push_p.add_argument("--include-scratch", action="store_true", help="Also upload scratch/<project>/")
    p_push_p.add_argument("--skip-existing", action="store_true", help="Skip files already present in Drive")
    p_push_p.set_defaults(func=cmd_push_project)

    p_pull_p = sub.add_parser("pull-project", help="Restore public/<project> (and optional scratch) from Drive")
    p_pull_p.add_argument("project", help="Project folder name in Drive projects/")
    p_pull_p.add_argument("--include-scratch", action="store_true", help="Also download scratch/<project>/")
    p_pull_p.add_argument("--overwrite", action="store_true", help="Overwrite existing local files")
    p_pull_p.set_defaults(func=cmd_pull_project)

    return parser


def main() -> int:
    parser = build_parser()
    args = parser.parse_args()
    try:
        return args.func(args)
    except Exception as exc:
        print(f"Error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
