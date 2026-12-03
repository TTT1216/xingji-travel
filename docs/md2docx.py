# -*- coding: utf-8 -*-
"""把本项目的 Markdown 报告排版成中文课程报告样式的 .docx。

用法：
    python docs/md2docx.py --md 实验报告初稿.md \
        --out 提交材料/《人工智能基础与应用》实验报告.docx --cover
    python docs/md2docx.py --md AI交互记录.md --out 提交材料/AI交互记录.docx

支持的 Markdown 子集（够本项目用）：标题 #/##/###/####、段落、**加粗**、`行内代码`、
表格（三线表）、```代码块```、![图注](图片路径)、无序/有序列表、> 引用。
"""
import argparse
import os
import re

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from PIL import Image

FONT_SONG = '宋体'
FONT_HEI = '黑体'
FONT_KAI = '楷体'
FONT_MONO = 'Consolas'

INK = RGBColor(0x1a, 0x1a, 0x1a)
GREY = RGBColor(0x66, 0x66, 0x66)
ACCENT = RGBColor(0x8c, 0x3b, 0x2e)


def set_run_font(run, ascii_font=FONT_SONG, east_font=FONT_SONG, size=None,
                 bold=None, color=None):
    if size is not None:
        run.font.size = Pt(size)
    if bold is not None:
        run.font.bold = bold
    if color is not None:
        run.font.color.rgb = color
    run.font.name = ascii_font
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.find(qn('w:rFonts'))
    if rfonts is None:
        rfonts = OxmlElement('w:rFonts')
        rpr.append(rfonts)
    rfonts.set(qn('w:eastAsia'), east_font)
    rfonts.set(qn('w:ascii'), ascii_font)
    rfonts.set(qn('w:hAnsi'), ascii_font)


def shade(element, fill):
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), fill)
    element.append(shd)


def para_border(paragraph, edge='left', color='8C3B2E', size=18):
    pPr = paragraph._p.get_or_add_pPr()
    borders = pPr.find(qn('w:pBdr'))
    if borders is None:
        borders = OxmlElement('w:pBdr')
        pPr.append(borders)
    el = OxmlElement(f'w:{edge}')
    el.set(qn('w:val'), 'single')
    el.set(qn('w:sz'), str(size))
    el.set(qn('w:space'), '8')
    el.set(qn('w:color'), color)
    borders.append(el)


def add_field(paragraph, instruction, placeholder='1', size=9, font=FONT_SONG):
    run = paragraph.add_run()
    fld_begin = OxmlElement('w:fldChar')
    fld_begin.set(qn('w:fldCharType'), 'begin')
    instr = OxmlElement('w:instrText')
    instr.set(qn('xml:space'), 'preserve')
    instr.text = instruction
    fld_sep = OxmlElement('w:fldChar')
    fld_sep.set(qn('w:fldCharType'), 'separate')
    text = OxmlElement('w:t')
    text.text = placeholder
    fld_end = OxmlElement('w:fldChar')
    fld_end.set(qn('w:fldCharType'), 'end')
    run._r.append(fld_begin)
    run._r.append(instr)
    run._r.append(fld_sep)
    run._r.append(text)
    run._r.append(fld_end)
    set_run_font(run, size=size, color=GREY, ascii_font=font, east_font=font)


INLINE = re.compile(r'(\*\*.+?\*\*|`[^`]+`)')


def add_inline(paragraph, text, size=12, color=INK, base_bold=False):
    """处理 **加粗**、`行内代码` 与段内换行。"""
    for piece in INLINE.split(text):
        if not piece:
            continue
        if '\n' in piece:
            parts = piece.split('\n')
            for k, part in enumerate(parts):
                if k:
                    paragraph.add_run().add_break()
                if part:
                    run = paragraph.add_run(part)
                    set_run_font(run, size=size, bold=base_bold, color=color)
            continue
        if piece.startswith('**') and piece.endswith('**') and len(piece) > 4:
            run = paragraph.add_run(piece[2:-2])
            set_run_font(run, size=size, bold=True, color=color)
        elif piece.startswith('`') and piece.endswith('`') and len(piece) > 2:
            run = paragraph.add_run(piece[1:-1])
            set_run_font(run, ascii_font=FONT_MONO, east_font=FONT_SONG, size=size - 1, color=color)
        else:
            run = paragraph.add_run(piece)
            set_run_font(run, size=size, bold=base_bold, color=color)


def setup_document(doc):
    section = doc.sections[0]
    section.page_width = Cm(21.0)
    section.page_height = Cm(29.7)
    section.top_margin = Cm(2.54)
    section.bottom_margin = Cm(2.54)
    section.left_margin = Cm(2.8)
    section.right_margin = Cm(2.6)

    normal = doc.styles['Normal']
    normal.font.name = FONT_SONG
    normal.font.size = Pt(12)
    rpr = normal.element.get_or_add_rPr()
    rfonts = rpr.find(qn('w:rFonts'))
    if rfonts is None:
        rfonts = OxmlElement('w:rFonts')
        rpr.append(rfonts)
    rfonts.set(qn('w:eastAsia'), FONT_SONG)
    rfonts.set(qn('w:ascii'), 'Times New Roman')
    rfonts.set(qn('w:hAnsi'), 'Times New Roman')
    pf = normal.paragraph_format
    pf.line_spacing = 1.5
    pf.space_before = Pt(0)
    pf.space_after = Pt(0)

    # 页脚：第 X 页 / 共 Y 页
    footer = section.footer
    p = footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run('第 ')
    set_run_font(r, size=9, color=GREY)
    add_field(p, ' PAGE ')
    r = p.add_run(' 页 / 共 ')
    set_run_font(r, size=9, color=GREY)
    add_field(p, ' NUMPAGES ')
    r = p.add_run(' 页')
    set_run_font(r, size=9, color=GREY)


def cover(doc, meta):
    for _ in range(4):
        doc.add_paragraph()
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run(meta['course'])
    set_run_font(r, ascii_font=FONT_HEI, east_font=FONT_HEI, size=22, bold=True, color=INK)
    p.paragraph_format.space_after = Pt(6)

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run('实　验　报　告')
    set_run_font(r, ascii_font=FONT_HEI, east_font=FONT_HEI, size=36, bold=True, color=INK)
    p.paragraph_format.space_after = Pt(30)

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run(meta['subject'])
    set_run_font(r, ascii_font=FONT_HEI, east_font=FONT_HEI, size=16, bold=False, color=ACCENT)
    p.paragraph_format.space_after = Pt(60)

    rows = [
        ('学　　号', meta.get('sid', '')),
        ('姓　　名', meta.get('name', '')),
        ('班　　级', meta.get('klass', '')),
        ('指导教师', meta.get('teacher', '')),
        ('提交日期', meta.get('date', '')),
    ]
    table = doc.add_table(rows=len(rows), cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    for i, (label, value) in enumerate(rows):
        row = table.rows[i]
        row.cells[0].width = Cm(3.4)
        row.cells[1].width = Cm(7.6)
        c0 = row.cells[0].paragraphs[0]
        c0.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        r = c0.add_run(label + '：')
        set_run_font(r, ascii_font=FONT_HEI, east_font=FONT_HEI, size=14, color=INK)
        c1 = row.cells[1].paragraphs[0]
        r = c1.add_run(value or '')
        set_run_font(r, size=14, color=INK)
        for cell in row.cells:
            cell.paragraphs[0].paragraph_format.line_spacing = 1.5
            # 下划线式表格：只保留下边框
            tcPr = cell._tc.get_or_add_tcPr()
            borders = OxmlElement('w:tcBorders')
            bottom = OxmlElement('w:bottom')
            bottom.set(qn('w:val'), 'single')
            bottom.set(qn('w:sz'), '6')
            bottom.set(qn('w:color'), '999999')
            borders.append(bottom)
            tcPr.append(borders)

    doc.add_paragraph()
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run(meta.get('site', ''))
    set_run_font(r, size=10.5, color=GREY)


def add_toc(doc, entries=None, title='目　　录'):
    """静态目录：条目 + 点线 + 页码。页码由第一遍排版回读后传入。"""
    from docx.enum.text import WD_TAB_ALIGNMENT, WD_TAB_LEADER
    entries = entries or []

    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.page_break_before = True
    r = p.add_run(title)
    set_run_font(r, ascii_font=FONT_HEI, east_font=FONT_HEI, size=18, bold=True, color=INK)
    p.paragraph_format.space_after = Pt(16)

    for level, text, page in entries:
        line = doc.add_paragraph()
        pf = line.paragraph_format
        pf.left_indent = Cm(0 if level == 1 else 0.85)
        pf.space_before = Pt(6 if level == 1 else 0)
        pf.space_after = Pt(6 if level == 1 else 0)
        pf.line_spacing = 1.25
        pf.tab_stops.add_tab_stop(Cm(15.4), WD_TAB_ALIGNMENT.RIGHT, WD_TAB_LEADER.DOTS)
        r = line.add_run(re.sub(r'[*`]', '', text))
        set_run_font(r, ascii_font=FONT_HEI if level == 1 else FONT_SONG,
                     east_font=FONT_HEI if level == 1 else FONT_SONG,
                     size=12 if level == 1 else 11,
                     bold=(level == 1))
        r = line.add_run('\t' + str(page))
        set_run_font(r, size=12 if level == 1 else 11, bold=(level == 1))

def add_heading(doc, text, level, first_h1_seen, force_break=False, flow=False):
    p = doc.add_paragraph()
    p.style = doc.styles['Heading %d' % min(level, 3)]
    if level == 1:
        size = 18
        if ((not first_h1_seen) or force_break) and not flow:
            p.paragraph_format.page_break_before = True
        p.paragraph_format.space_before = Pt(6)
        p.paragraph_format.space_after = Pt(12)
    elif level == 2:
        size = 14
        p.paragraph_format.space_before = Pt(14)
        p.paragraph_format.space_after = Pt(8)
    else:
        size = 12
        p.paragraph_format.space_before = Pt(10)
        p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.line_spacing = 1.35
    p.paragraph_format.keep_with_next = True
    p.paragraph_format.first_line_indent = Pt(0)

    clean = re.sub(r'[*`]', '', text)
    run = p.add_run(clean)
    set_run_font(run, ascii_font=FONT_HEI, east_font=FONT_HEI, size=size,
                 bold=True, color=INK)
    # 让目录能识别：Heading 样式本身带大纲级别，字号再覆盖
    return p


def add_body(doc, text, indent=True, size=12, color=INK, space_after=4):
    p = doc.add_paragraph()
    p.paragraph_format.line_spacing = 1.5
    p.paragraph_format.space_after = Pt(space_after)
    if indent:
        p.paragraph_format.first_line_indent = Pt(size * 2)
    add_inline(p, text, size=size, color=color)
    return p


def add_quote(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Cm(0.8)
    p.paragraph_format.right_indent = Cm(0.4)
    p.paragraph_format.space_before = Pt(4)
    p.paragraph_format.space_after = Pt(8)
    p.paragraph_format.line_spacing = 1.4
    para_border(p, 'left')
    add_inline(p, text, size=10.5, color=GREY)
    for run in p.runs:
        set_run_font(run, ascii_font=FONT_KAI, east_font=FONT_KAI, size=10.5, color=GREY)


def add_code(doc, lines):
    for i, line in enumerate(lines):
        p = doc.add_paragraph()
        p.paragraph_format.left_indent = Cm(0.6)
        p.paragraph_format.line_spacing = 1.2
        p.paragraph_format.space_before = Pt(4 if i == 0 else 0)
        p.paragraph_format.space_after = Pt(6 if i == len(lines) - 1 else 0)
        r = p.add_run(line if line else ' ')
        set_run_font(r, ascii_font=FONT_MONO, east_font=FONT_SONG, size=9.5, color=RGBColor(0x33, 0x33, 0x33))
        shade(p._p.get_or_add_pPr(), 'F5F3EE')


def cell_text(cell, text, bold=False, size=9.5, align=WD_ALIGN_PARAGRAPH.LEFT):
    cell.paragraphs[0].text = ''
    p = cell.paragraphs[0]
    p.alignment = align
    p.paragraph_format.line_spacing = 1.15
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.first_line_indent = Pt(0)
    for piece in INLINE.split(text):
        if not piece:
            continue
        if piece.startswith('**') and piece.endswith('**') and len(piece) > 4:
            r = p.add_run(piece[2:-2])
            set_run_font(r, size=size, bold=True)
        elif piece.startswith('`') and piece.endswith('`') and len(piece) > 2:
            r = p.add_run(piece[1:-1])
            set_run_font(r, ascii_font=FONT_MONO, east_font=FONT_SONG, size=size - 0.5)
        else:
            r = p.add_run(piece)
            set_run_font(r, size=size, bold=bold)


def add_table(doc, rows):
    header, body = rows[0], rows[1:]
    table = doc.add_table(rows=len(rows), cols=len(header))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER

    def visual_len(text):
        plain = re.sub(r'[*`]', '', text)
        return sum(1 if ord(ch) > 127 else 0.55 for ch in plain)

    def is_number(text):
        return bool(re.fullmatch(r'[-+]?[\d.]+%?|—|-', re.sub(r'[*`]', '', text).strip()))

    target = 15.2
    weights, floors = [], []
    for j in range(len(header)):
        col = [row[j] for row in rows if j < len(row)]
        longest = max(visual_len(c) for c in col)
        weights.append(max(3.0, min(longest, 22.0)))
        numeric = col and all(is_number(c) or not c.strip() for c in col[1:])
        floors.append(1.0 if numeric else 1.45)

    extra = target - sum(floors)
    if extra <= 0:
        widths = [f * target / sum(floors) for f in floors]
    else:
        wsum = sum(weights)
        widths = [floors[j] + extra * weights[j] / wsum for j in range(len(floors))]
    widths = [w * target / sum(widths) for w in widths]

    table.autofit = False
    tblPr0 = table._tbl.tblPr
    layout = OxmlElement('w:tblLayout')
    layout.set(qn('w:type'), 'fixed')
    tblPr0.append(layout)
    for j, w in enumerate(widths):
        for row in table.rows:
            row.cells[j].width = Cm(w)

    cell_size = 9.0 if len(header) >= 7 else 9.5

    for j, text in enumerate(header):
        cell = table.rows[0].cells[j]
        cell_text(cell, text, bold=True, size=cell_size, align=WD_ALIGN_PARAGRAPH.CENTER)
        cell.paragraphs[0].paragraph_format.keep_with_next = True
        shade(cell._tc.get_or_add_tcPr(), 'F0EBE1')
    for i, row in enumerate(body, start=1):
        for j, text in enumerate(row):
            cell_text(table.rows[i].cells[j], text, size=cell_size,
                      align=WD_ALIGN_PARAGRAPH.CENTER if j > 0 and len(text) <= 12 else WD_ALIGN_PARAGRAPH.LEFT)
    # 行内不断页 + 跨页重复表头
    for row in table.rows:
        trPr = row._tr.get_or_add_trPr()
        cant = OxmlElement('w:cantSplit')
        trPr.append(cant)
    trPr0 = table.rows[0]._tr.get_or_add_trPr()
    hdr = OxmlElement('w:tblHeader')
    trPr0.append(hdr)

    # 三线表边框
    tbl = table._tbl
    tblPr = tbl.tblPr
    borders = OxmlElement('w:tblBorders')
    for edge, sz in (('top', '12'), ('bottom', '12')):
        el = OxmlElement(f'w:{edge}')
        el.set(qn('w:val'), 'single')
        el.set(qn('w:sz'), sz)
        el.set(qn('w:color'), '333333')
        borders.append(el)
    el = OxmlElement('w:insideH')
    el.set(qn('w:val'), 'single')
    el.set(qn('w:sz'), '4')
    el.set(qn('w:color'), 'CCCCCC')
    borders.append(el)
    tblPr.append(borders)

    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(10)
    p.paragraph_format.line_spacing = 1.0
    for r in p.runs:
        set_run_font(r, size=6)


def add_image(doc, src, caption, base_dir):
    path = src if os.path.isabs(src) else os.path.join(base_dir, src)
    if not os.path.exists(path):
        add_body(doc, f'［缺少图片：{src}］')
        return
    with Image.open(path) as im:
        px_w, px_h = im.size
    width_cm = 15.6
    # 竖长图按高度收一收，避免一张图占满整页
    height_cm = width_cm * px_h / px_w
    if height_cm > 17.5:
        width_cm = width_cm * 17.5 / height_cm
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(6)
    p.paragraph_format.space_after = Pt(4)
    p.paragraph_format.first_line_indent = Pt(0)
    p.paragraph_format.keep_with_next = True
    p.add_run().add_picture(path, width=Cm(width_cm))

    if caption:
        cap = doc.add_paragraph()
        cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
        cap.paragraph_format.space_after = Pt(12)
        cap.paragraph_format.line_spacing = 1.2
        cap.paragraph_format.first_line_indent = Pt(0)
        r = cap.add_run(re.sub(r'[*`]', '', caption))
        set_run_font(r, ascii_font=FONT_HEI, east_font=FONT_HEI, size=10, color=RGBColor(0x44, 0x44, 0x44))


def parse_table(lines, i):
    rows = []
    while i < len(lines) and lines[i].strip().startswith('|'):
        raw = lines[i].strip().strip('|')
        cells = [c.strip() for c in raw.split('|')]
        if not all(re.fullmatch(r':?-{2,}:?', c.replace(' ', '')) for c in cells):
            rows.append(cells)
        i += 1
    return rows, i


def build(md_path, out_path, with_cover=False, meta=None, toc_pages=None, flow=False):
    with open(md_path, encoding='utf-8') as f:
        text = f.read()
    lines = text.split('\n')
    base_dir = os.path.dirname(os.path.abspath(md_path))

    doc = Document()
    setup_document(doc)

    # 标题
    title = ''
    body_start = 0
    for idx, line in enumerate(lines):
        if line.startswith('# '):
            title = line[2:].strip()
            body_start = idx + 1
            break

    meta = meta or {}
    if with_cover:
        meta.setdefault('course', title.strip('#《》') or '人工智能基础与应用')
        cover(doc, meta)
        entries = []
        pages_map = toc_pages or {}
        for line in lines:
            m2 = re.match(r'^(#{2,3})\s+(.*)$', line.strip())
            if m2:
                text = re.sub(r'[*`]', '', m2.group(2))
                entries.append((len(m2.group(1)) - 1, text, pages_map.get(text, '—')))
        add_toc(doc, entries)
    else:
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = p.add_run(re.sub(r'[*`]', '', title))
        set_run_font(r, ascii_font=FONT_HEI, east_font=FONT_HEI, size=20, bold=True)
        p.paragraph_format.space_after = Pt(14)

    i = body_start
    if with_cover:
        while i < len(lines) and not re.match(r'^#{2,4}\s', lines[i].strip()):
            i += 1
    first_h1 = True
    in_code = False
    code_buf = []

    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        if stripped.startswith('```'):
            if in_code:
                add_code(doc, code_buf)
                code_buf = []
                in_code = False
            else:
                in_code = True
            i += 1
            continue
        if in_code:
            code_buf.append(line.rstrip())
            i += 1
            continue

        if not stripped:
            i += 1
            continue

        if stripped.startswith('# '):
            # 多重 # 一级标题
            first_h1 = False
            i += 1
            continue

        m = re.match(r'^(#{1,4})\s+(.*)$', stripped)
        if m:
            level = len(m.group(1)) - 1  # ## -> 1
            if level <= 0:
                level = 1
            add_heading(doc, m.group(2), level, first_h1, force_break=with_cover, flow=flow)
            first_h1 = False
            i += 1
            continue

        img = re.match(r'^!\[(.*?)\]\((.*?)\)\s*$', stripped)
        if img:
            add_image(doc, img.group(2), img.group(1), base_dir)
            i += 1
            continue

        if stripped.startswith('|'):
            rows, i = parse_table(lines, i)
            if rows:
                # 封皮已包含的课程信息表，正文里不再重复
                if with_cover and rows[0][:2] == ['项目', '内容']:
                    continue
                add_table(doc, rows)
            continue

        if stripped.startswith('>'):
            buf = []
            while i < len(lines) and lines[i].strip().startswith('>'):
                buf.append(lines[i].strip().lstrip('>').strip())
                i += 1
            add_quote(doc, ' '.join(buf))
            continue

        m = re.match(r'^(-|\*)\s+(.*)$', stripped)
        if m:
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Cm(1.0)
            p.paragraph_format.first_line_indent = Cm(-0.45)
            p.paragraph_format.line_spacing = 1.45
            p.paragraph_format.space_after = Pt(3)
            r = p.add_run('· ')
            set_run_font(r, size=12, color=ACCENT)
            add_inline(p, m.group(2), size=12)
            i += 1
            continue

        m = re.match(r'^(\d+)[.、)]\s+(.*)$', stripped)
        if m:
            p = doc.add_paragraph()
            p.paragraph_format.left_indent = Cm(1.0)
            p.paragraph_format.first_line_indent = Cm(-0.45)
            p.paragraph_format.line_spacing = 1.45
            p.paragraph_format.space_after = Pt(3)
            r = p.add_run(m.group(1) + '. ')
            set_run_font(r, size=12, color=INK, bold=True)
            add_inline(p, m.group(2), size=12)
            i += 1
            continue

        # 普通段落：连续非空行合并
        buf = [stripped]
        i += 1
        while i < len(lines):
            nxt = lines[i].strip()
            if (not nxt or nxt.startswith('#') or nxt.startswith('|')
                    or nxt.startswith('>') or nxt.startswith('```')
                    or nxt.startswith('![') or re.match(r'^(-|\*)\s+', nxt)
                    or re.match(r'^\d+[.、)]\s+', nxt)):
                break
            buf.append(nxt)
            i += 1
        add_body(doc, '\n'.join(buf))

    if code_buf:
        add_code(doc, code_buf)

    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    doc.save(out_path)
    print('已生成', out_path)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--md', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--cover', action='store_true')
    ap.add_argument('--course', default='人工智能基础与应用')
    ap.add_argument('--subject', default='行迹 · 旅行全流程个人平台')
    ap.add_argument('--sid', default='')
    ap.add_argument('--name', default='')
    ap.add_argument('--klass', default='')
    ap.add_argument('--teacher', default='')
    ap.add_argument('--date', default='2026 年 12 月')
    ap.add_argument('--site', default='')
    ap.add_argument('--toc-pages', default='')
    ap.add_argument('--flow', action='store_true', help='一级标题不强制分页（适合交互记录这类长文）')
    a = ap.parse_args()
    pages = None
    if a.toc_pages and os.path.exists(a.toc_pages):
        import json
        with open(a.toc_pages, encoding='utf-8') as f:
            pages = json.load(f)
    build(a.md, a.out, a.cover, {
        'course': a.course,
        'subject': a.subject,
        'sid': a.sid, 'name': a.name, 'klass': a.klass,
        'teacher': a.teacher, 'date': a.date, 'site': a.site,
    }, toc_pages=pages, flow=a.flow)
