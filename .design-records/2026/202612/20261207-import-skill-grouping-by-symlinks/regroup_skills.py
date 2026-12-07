"""plugin の skill を依存の組ごとの群へ移し、path を書き換える。

usage: python3 -I regroup_skills.py <repository root>

- 群に入る skill の directory を plugins/tumeda-dev/skills/<群>/<skill>/ へ移す
- 各 text file の相対 path を、移す前の置き場で実在の file・directory に解き、移した後の置き場から同じ実体を指す形へ直す
- repository の root からの path（plugins/tumeda-dev/skills/<skill>）と、skills/<skill>/ で始まる path を直す
- .agents/skills/<skill> と docs/maintenance_policies の symlink を張り替える
- .design-records/ は書き換えない（過去の記録）
"""
import os
import pathlib
import re
import sys

ROOT = pathlib.Path(sys.argv[1]).resolve()
SKILLS = ROOT / "plugins/tumeda-dev/skills"
GROUPS = {
    "task-design": ["task-design", "prepare-design-record", "name-work-directory", "facilitate-discussion",
                    "advance-roadmap", "tasklist-executor", "test-runner", "visual-inspector", "unattended-execution",
                    "application-ui-design-screens", "doc-enricher", "skill-update-review", "document-review"],
    "plugin-maintenance": ["maintenance-plugin-context", "escalate-plugin-skill-fix", "initialize-repository-for-plugin"],
    "git": ["plan-commits", "share-work-in-progress"],
}
GROUP_OF = {s: g for g, ss in GROUPS.items() for s in ss}
EXTS = {".md", ".mjs", ".js", ".sh", ".json", ".yaml", ".yml", ".py", ".txt", ".sample"}
SKIP_DIRS = {".git", ".design-records", ".idea", "node_modules"}

for s in GROUP_OF:
    assert (SKILLS / s / "SKILL.md").is_file(), f"skill not found (already moved?): {s}"


def new_path(old: pathlib.Path) -> pathlib.Path:
    """移す前の絶対 path を、移した後の絶対 path へ写す。"""
    try:
        rel = old.relative_to(SKILLS)
    except ValueError:
        return old
    parts = rel.parts
    if parts and parts[0] in GROUP_OF:
        return SKILLS / GROUP_OF[parts[0]] / pathlib.Path(*parts)
    return old


def text_files():
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for f in filenames:
            p = pathlib.Path(dirpath) / f
            if p.suffix in EXTS and not p.is_symlink():
                yield p


REL_TOKEN = re.compile(r"(?<![A-Za-z0-9_\-./])(\.{1,2}/[A-Za-z0-9_\-./]*)")
ABS_PLUGIN = re.compile(r"plugins/tumeda-dev/skills/(" + "|".join(map(re.escape, GROUP_OF)) + r")(?![A-Za-z0-9_-])")
ABS_SKILLS = re.compile(r"(?<=[\s`(\[\"'])skills/(" + "|".join(map(re.escape, GROUP_OF)) + r")/")


def rewrite(path: pathlib.Path, text: str) -> str:
    base_old = path.parent
    base_new = new_path(path).parent

    def rel_sub(m):
        token = m.group(1)
        core, trail = token, ""
        # 文末の句点を path に含めない（「.」で終わり、そのままでは実在しない時だけ外す）
        while core.endswith(".") and not core.endswith("/.") and core not in (".", "..") and not os.path.lexists(base_old / core):
            core, trail = core[:-1], "." + trail
        cand = base_old / core
        if not os.path.lexists(cand):
            return token
        target_old = pathlib.Path(os.path.normpath(cand))
        target_new = new_path(target_old)
        if target_new == target_old and base_new == base_old:
            return token
        rel = os.path.relpath(target_new, base_new)
        if core.endswith("/") and not rel.endswith("/"):
            rel += "/"
        if core.startswith("./") and not rel.startswith("../"):
            rel = "./" + rel
        return rel + trail

    out = REL_TOKEN.sub(rel_sub, text)
    out = ABS_PLUGIN.sub(lambda m: f"plugins/tumeda-dev/skills/{GROUP_OF[m.group(1)]}/{m.group(1)}", out)
    out = ABS_SKILLS.sub(lambda m: f"skills/{GROUP_OF[m.group(1)]}/{m.group(1)}/", out)
    return out


# 1. 移す前の置き場で、全 file の書き換え後の中身を計算する
planned = {}
for p in text_files():
    try:
        text = p.read_text()
    except UnicodeDecodeError:
        continue
    new = rewrite(p, text)
    if new != text:
        planned[new_path(p)] = new

# 2. skill の directory を群の下へ移す（群と同じ名前の skill は一度退避する）
for group, skills in GROUPS.items():
    gdir = SKILLS / group
    if group in skills and (gdir / "SKILL.md").exists():
        tmp = SKILLS / f".regroup-tmp-{group}"
        os.rename(gdir, tmp)
        gdir.mkdir()
        os.rename(tmp, gdir / group)
    gdir.mkdir(exist_ok=True)
    for s in skills:
        src = SKILLS / s
        if src.exists() and src != gdir:
            os.rename(src, gdir / s)

# 3. 書き換えた中身を書き込む
for p, text in planned.items():
    p.write_text(text)

# 4. symlink を張り替える
agents = ROOT / ".agents/skills"
for s, g in GROUP_OF.items():
    link = agents / s
    if link.is_symlink():
        link.unlink()
        link.symlink_to(f"../../plugins/tumeda-dev/skills/{g}/{s}")
mp = ROOT / "docs/maintenance_policies"
if mp.is_symlink():
    mp.unlink()
    mp.symlink_to("../plugins/tumeda-dev/skills/plugin-maintenance/maintenance-plugin-context/maintenance_policies")

print(f"moved {len(GROUP_OF)} skills into {len(GROUPS)} groups; rewrote {len(planned)} files")
for p in sorted(planned):
    print("  rewrote", p.relative_to(ROOT))
