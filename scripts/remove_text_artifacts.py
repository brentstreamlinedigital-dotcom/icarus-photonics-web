import re

BUNDLE_PATH = 'icarus-photonics-web-dpfx.bolt.host/assets/index-BxJvU6ii.js'

with open(BUNDLE_PATH, 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Remove numbering from section headers
replacements = {
    '"01 / Introduction"': '"Introduction"',
    '"02 / Explore our technology"': '"Explore our technology"',
    '"03 / Product spotlight"': '"Product spotlight"',
    '"04 / Designed for real-world use"': '"Designed for real-world use"',
    '"05 / Technical confidence"': '"Technical confidence"',
    '"06 / Enquiry"': '"Enquiry"'
}

for old_val, new_val in replacements.items():
    if old_val in content:
        content = content.replace(old_val, new_val, 1)
        print(f"Replaced {old_val} -> {new_val}")
    else:
        print(f"Warning: {old_val} not found!")

# 2. Remove "passive observation" box and top artifact row from the 4 application blocks
# Current structure in realWorldApplications.map:
# children:[f.jsxs("div",{children:[f.jsxs("div",{className:"flex items-center justify-between",children:[f.jsxs("span",{className:"font-mono text-xs font-medium text-phosphor",children:[r.num," /"]}),f.jsx("span",{className:"font-mono text-[10px] uppercase tracking-[0.14em] text-sec-text/60 border border-warm-white/[0.08] px-2 py-0.5",children:r.tag})]}),f.jsx("h3",{className:"mt-5 font-grotesk text-lg font-medium tracking-tight text-warm-white group-hover:text-warm-white transition-colors",children:r.title})

target_block_pattern = r'f\.jsxs\("div",\{children:\[f\.jsxs\("div",\{className:"flex items-center justify-between",children:\[f\.jsxs\("span",\{className:"font-mono text-xs font-medium text-phosphor",children:\[r\.num," /"\]\}\),f\.jsx\("span",\{className:"font-mono text-\[10px\] uppercase tracking-\[0\.14em\] text-sec-text/60 border border-warm-white/\[0\.08\] px-2 py-0\.5",children:r\.tag\}\)\]\}\),f\.jsx\("h3",\{className:"mt-5 font-grotesk'

if re.search(target_block_pattern, content):
    replacement_block = 'f.jsxs("div",{children:[f.jsx("h3",{className:"font-grotesk'
    content = re.sub(target_block_pattern, replacement_block, content, count=1)
    print("Successfully removed 'passive observation' box and numbering top row from application blocks!")
else:
    print("Warning: target_block_pattern not found! Checking exact substring...")
    idx = content.find('border border-warm-white/[0.08] px-2 py-0.5",children:r.tag')
    if idx != -1:
        print("Found context around r.tag:", repr(content[idx-120:idx+150]))

# 3. Remove CAT / 0${r+1} from category cards
cat_pattern = r'f\.jsx\("div",\{className:"absolute left-5 top-5",children:f\.jsx\("span",\{className:"mono-label",children:`CAT / 0\$\{r\+1\}`\}\)\}\),'
if re.search(cat_pattern, content):
    content = re.sub(cat_pattern, '', content, count=1)
    print("Successfully removed CAT / 0${r+1} text artifact from category cards!")
else:
    print("Warning: cat_pattern not found!")

with open(BUNDLE_PATH, 'w', encoding='utf-8') as f:
    f.write(content)

print("Done updating bundle!")
