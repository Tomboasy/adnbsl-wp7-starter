#!/usr/bin/env python3
"""Archive installable du thème depuis sa copie Git, sans outils locaux de recette."""
import argparse
import json
import re
import subprocess
import zipfile
from pathlib import Path


def main():
    root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output-dir", type=Path, default=root / "outputs")
    args = parser.parse_args()
    version = re.search(r"^Version:\s*(\S+)", (root / "style.css").read_text(), re.M).group(1)
    listed = subprocess.check_output(
        ["git", "ls-files", "--cached", "--others", "--exclude-standard", "-z"], cwd=root
    ).decode().split("\0")
    excluded = {".git", "work", "outputs", "node_modules", "vendor"}
    files = sorted({name for name in listed if name and Path(name).parts[0] not in excluded and (root / name).is_file()})
    args.output_dir.mkdir(parents=True, exist_ok=True)
    output = args.output_dir / f"adnbsl-wp7-starter-{version}.zip"
    with zipfile.ZipFile(output, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        for name in files:
            archive.write(root / name, Path("adnbsl-wp7-starter") / name)
    with zipfile.ZipFile(output) as archive:
        if archive.testzip() is not None:
            raise RuntimeError("Archive corrompue")
        names = archive.namelist()
        if "adnbsl-wp7-starter/style.css" not in names:
            raise RuntimeError("En-tête de thème absent")
        if any(set(Path(name).parts) & excluded for name in names):
            raise RuntimeError("Un dossier de travail figure dans l’archive")
    print(json.dumps({"archive": str(output), "files": len(files), "bytes": output.stat().st_size}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
