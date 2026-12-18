"""Builds Violet Night (a Telegram-like dark palette) from Slick's nord theme by mapping each colour."""
import json, re, sys

src, out = sys.argv[1], sys.argv[2]
accent = sys.argv[3] if len(sys.argv) > 3 else 'violet'
HEX = {
    '#2e3440': '#181818',  # base
    '#3b4252': '#212121',  # panels
    '#434c5e': '#2c2c2c',  # raised / hover
    '#4c566a': '#3a3a3a',  # borders
    '#eceff4': '#ffffff',
    '#e5e9f0': '#e8e8e8',
    '#d8dee9': '#aaaaaa',
    '#81a1c1': '#8774e1',  # accent
    '#88c0d0': '#a594ff',  # accent, lighter
    '#5e81ac': '#6f5fd0',
    '#5677a0': '#6a5acd',
    '#a3be8c': '#8774e1',  # nord's green buttons -> accent
    '#8fbcbb': '#9a89ee',
    '#ebcb8b': '#e8b85a',
    '#bf616a': '#e5535a',
    '#b35b64': '#d14d57',
    '#d08770': '#ff8a65',
}
RGB = {
    '236,239,244': '255,255,255',
    '46,52,64': '24,24,24',
    '129,161,193': '135,116,225',
    '216,222,233': '170,170,170',
    '59,66,82': '33,33,33',
    '76,86,106': '58,58,58',
    '136,192,208': '165,148,255',
    '229,233,240': '232,232,232',
    '67,76,94': '44,44,44',
    '235,203,139': '232,184,90',
    '191,97,106': '229,83,90',
}

ACCENTS = {
    'violet': {
        'name': 'Violet Night',
        'hex': {'#81a1c1': '#8774e1', '#88c0d0': '#a594ff', '#5e81ac': '#6f5fd0', '#5677a0': '#6a5acd',
                '#a3be8c': '#8774e1', '#8fbcbb': '#9a89ee'},
        'rgb': {'129,161,193': '135,116,225', '136,192,208': '165,148,255'},
    },
    'ember': {
        'name': 'Ember Night',
        'hex': {'#81a1c1': '#e8772e', '#88c0d0': '#ffa25e', '#5e81ac': '#c9621f', '#5677a0': '#c25e1d',
                '#a3be8c': '#e8772e', '#8fbcbb': '#f08c48', '#d08770': '#ffb27a'},
        'rgb': {'129,161,193': '232,119,46', '136,192,208': '255,162,94'},
    },
    'graphite': {
        'name': 'Graphite Night',
        'hex': {'#81a1c1': '#7d7d82', '#88c0d0': '#aeb9cc', '#5e81ac': '#6a6a70', '#5677a0': '#66666c',
                '#a3be8c': '#7d7d82', '#8fbcbb': '#8e8e94'},
        'rgb': {'129,161,193': '125,125,130', '136,192,208': '174,185,204'},
        # wallpaper glows used by the Messenger plugin
        'vars': {'--msgr-glow-1': '#a0a0a8', '--msgr-glow-2': '#5d6a80', '--msgr-badge': '#e6e6e8', '--msgr-badge-fg': '#151515'},
    },
}
HEX.update(ACCENTS[accent]['hex'])
RGB.update(ACCENTS[accent]['rgb'])

text = open(src).read()
text = re.sub(r'#[0-9a-fA-F]{6}', lambda m: HEX.get(m.group(0).lower(), m.group(0)), text)
text = re.sub(r'(?<![\d.])(\d{1,3}), ?(\d{1,3}), ?(\d{1,3})(?!\d)',
              lambda m: RGB.get(f'{m.group(1)},{m.group(2)},{m.group(3)}', m.group(0)), text)
theme = json.loads(text)
theme['name'] = ACCENTS[accent]['name']
theme['description'] = f'Near-black panels with a {accent} accent, made for the Messenger plugin.'
v = theme['vars']
green = '#5fc96b'
for key in ('--dt_color-content-hgl-2', '--dt_color-content-inv-hgl-2', '--dt_color-otl-hgl-2'):
    v[key] = green
v['--dt_color-otl-hgl-2-sec'] = green + '33'
v['--dt_color-surf-hgl-2'] = green + '33'
v['--TextyTheme-send-fg'] = '#ffffff'
v.update(ACCENTS[accent].get('vars', {}))
v['--dt_color-theme-content-ter'] = '#ffffff'
v['--dt_color-content-inv-education'] = '#ffffff'
v['--sk_inverted_foreground'] = '255,255,255'
theme['sidebar']['badge-text-color'] = '#ffffff'
# accent fills get white text, not nord's dark text
theme['css'] = [c.replace('color:#181818 !important', 'color:#ffffff !important') for c in theme['css']]
json.dump(theme, open(out, 'w'), indent=2, ensure_ascii=False)
left = set(re.findall(r'#[0-9a-f]{6}', open(out).read().lower())) - set(HEX.values()) - {'#ffffff', green}
print('unmapped:', left or 'none')
