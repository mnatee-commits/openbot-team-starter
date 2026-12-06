#!/usr/bin/env python3
"""Build openbot-lead-pack.zip from this skill.

usage: build_lead_pack.py <output-dir> [path-to-extra-skill-folder ...]
Extra skill folders (for example openbot-plan-limits) are copied into skills/ as they are.
"""
import hashlib, pathlib, shutil, sys, tempfile, zipfile

def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    skill = pathlib.Path(__file__).resolve().parent.parent
    out = pathlib.Path(sys.argv[1]).resolve()
    out.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        root = pathlib.Path(tmp) / 'openbot-lead-pack'
        skills = root / 'skills'
        shutil.copytree(skill, skills / skill.name,
                        ignore=shutil.ignore_patterns('__pycache__', '.git', '*.pyc'))
        cc = skills / 'openbot-capability-check'
        shutil.copytree(skill / 'assets/lead-pack/openbot-capability-check', cc)
        (cc / 'SKILL.template.md').rename(cc / 'SKILL.md')
        for extra in sys.argv[2:]:
            e = pathlib.Path(extra).resolve()
            if not (e / 'SKILL.md').is_file():
                sys.exit(f'not a skill folder: {e}')
            shutil.copytree(e, skills / e.name)
        shutil.copy(skill / 'assets/lead-pack/START_HERE.md', root / 'START_HERE.md')
        shutil.copy(skill / 'assets/lead-pack/START_HERE.en.md', root / 'START_HERE.en.md')
        if (skill / 'LICENSE').is_file():
            shutil.copy(skill / 'LICENSE', root / 'LICENSE')
        files = sorted(p for p in root.rglob('*') if p.is_file())
        lines = [f'{hashlib.sha256(p.read_bytes()).hexdigest()}  {p.relative_to(root).as_posix()}' for p in files]
        (root / 'MANIFEST.sha256').write_text('\n'.join(lines) + '\n', encoding='utf-8')
        target = out / 'openbot-lead-pack.zip'
        with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED) as z:
            for p in sorted(q for q in root.rglob('*') if q.is_file()):
                z.write(p, pathlib.Path(root.name) / p.relative_to(root))
    print(target, len(lines), 'files')

if __name__ == '__main__':
    main()
