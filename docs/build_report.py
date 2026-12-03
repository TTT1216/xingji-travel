"""把 实验报告.md 排版成与课程《实验报告样例》一致的 docx。

版式全部继承样例模板：A4、上下 2.54cm / 左右 3.175cm、正文 ReportBody（宋体小四、
1.5 倍行距、首行缩进 2 字符、段后 4pt）、一级标题 ReportHeading1（黑体四号）、
二级标题 ReportHeading2（黑体小四）。封面沿用模板（校徽 + 标题 + 手填字段）。

用法：
    python docs/build_report.py --md 实验报告.md --out "提交材料/《人工智能基础与应用》实验报告.docx"
"""

import argparse
import os
import re
import sys

from docx import Document
from docx.enum.section import WD_SECTION
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_LINE_SPACING
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

FONT_SONG = '宋体'
FONT_HEI = '黑体'
FONT_MONO = 'Consolas'
TEXT_WIDTH_CM = 14.65  # 21 - 3.175 * 2
INK = RGBColor(0x1A, 0x1A, 0x1A)
GREY = RGBColor(0x55, 0x55, 0x55)


# --------------------------------------------------------------------------- #
# 基础工具
# --------------------------------------------------------------------------- #
def set_run_font(run, east=FONT_SONG, ascii_font=None, size=12, bold=False, color=INK):
    ascii_font = ascii_font or ('Times New Roman' if east == FONT_SONG else east)
    run.font.size = Pt(size)
    run.font.bold = bold
    run.font.color.rgb = color
    run.font.name = ascii_font
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.find(qn('w:rFonts'))
    if rfonts is None:
        rfonts = OxmlElement('w:rFonts')
        rpr.append(rfonts)
    rfonts.set(qn('w:ascii'), ascii_font)
    rfonts.set(qn('w:hAnsi'), ascii_font)
    rfonts.set(qn('w:eastAsia'), east)


INLINE = re.compile(r'(\*\*.+?\*\*|`[^`]+`)')


def add_inline(paragraph, text, size=12, east=FONT_SONG, bold=False, color=INK):
    for piece in INLINE.split(text):
        if not piece:
            continue
        if piece.startswith('**') and piece.endswith('**') and len(piece) > 4:
            run = paragraph.add_run(piece[2:-2])
            set_run_font(run, east=east, size=size, bold=True, color=color)
        elif piece.startswith('`') and piece.endswith('`') and len(piece) > 2:
            run = paragraph.add_run(piece[1:-1])
            set_run_font(run, east=east, ascii_font=FONT_MONO, size=size - 0.5, bold=bold, color=color)
        else:
            run = paragraph.add_run(piece)
            set_run_font(run, east=east, size=size, bold=bold, color=color)


def para(doc, style='ReportBody'):
    p = doc.add_paragraph(style=style)
    return p


def add_body(doc, text):
    p = para(doc, 'ReportBody')
    p.paragraph_format.space_after = Pt(4)
    p.paragraph_format.line_spacing = 1.5
    p.paragraph_format.first_line_indent = Cm(0.74)
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    add_inline(p, text, size=12)
    return p


def add_heading(doc, text, level):
    style = 'ReportHeading1' if level == 1 else 'ReportHeading2'
    p = para(doc, style)
    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
    p.paragraph_format.first_line_indent = Cm(0)
    p.paragraph_format.line_spacing = 1.5
    if level == 1:
        p.paragraph_format.space_before = Pt(12)
        p.paragraph_format.space_after = Pt(8)
        size = 14
    else:
        p.paragraph_format.space_before = Pt(8)
        p.paragraph_format.space_after = Pt(4)
        size = 12
    p.paragraph_format.keep_with_next = True
    run = p.add_run(text)
    set_run_font(run, east=FONT_HEI, size=size, bold=(level >= 2))
    return p


def add_h3(doc, text):
    """三级小标题：黑体小四加粗，前空 6pt，不缩进。"""
    p = para(doc, 'ReportBody')
    p.paragraph_format.first_line_indent = Cm(0)
    p.paragraph_format.space_before = Pt(6)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.line_spacing = 1.5
    p.paragraph_format.keep_with_next = True
    run = p.add_run(text)
    set_run_font(run, east=FONT_HEI, size=12, bold=True)
    return p


def add_list_item(doc, text, level=0):
    p = para(doc, 'ReportBody')
    pf = p.paragraph_format
    pf.first_line_indent = Cm(-0.0)
    pf.left_indent = Cm(0.74 + 0.6 * level)
    pf.space_after = Pt(3)
    pf.line_spacing = 1.5
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    add_inline(p, text, size=12)
    return p


def add_code(doc, lines):
    for i, line in enumerate(lines):
        p = para(doc, 'ReportBody')
        pf = p.paragraph_format
        pf.first_line_indent = Cm(0)
        pf.left_indent = Cm(0.9)
        pf.space_before = Pt(3 if i == 0 else 0)
        pf.space_after = Pt(3 if i == len(lines) - 1 else 0)
        pf.line_spacing = 1.0
        run = p.add_run(line if line else ' ')
        set_run_font(run, east=FONT_SONG, ascii_font=FONT_MONO, size=9.5, color=RGBColor(0x33, 0x33, 0x33))
        shade = OxmlElement('w:shd')
        shade.set(qn('w:val'), 'clear')
        shade.set(qn('w:fill'), 'F5F2EC')
        p._p.get_or_add_pPr().append(shade)


def add_caption(doc, text, before=3, after=10):
    p = para(doc, 'ReportBody')
    pf = p.paragraph_format
    pf.first_line_indent = Cm(0)
    pf.space_before = Pt(before)
    pf.space_after = Pt(after)
    pf.line_spacing = 1.15
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    add_inline(p, text, size=10.5, color=RGBColor(0x33, 0x33, 0x33))
    return p


def add_image(doc, path, width_cm):
    p = para(doc, 'ReportBody')
    pf = p.paragraph_format
    pf.first_line_indent = Cm(0)
    pf.space_before = Pt(6)
    pf.space_after = Pt(2)
    pf.line_spacing = 1.0
    pf.keep_with_next = True
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.add_run().add_picture(path, width=Cm(width_cm))


def set_cell_border(cell, **edges):
    tcPr = cell._tc.get_or_add_tcPr()
    borders = tcPr.find(qn('w:tcBorders'))
    if borders is None:
        borders = OxmlElement('w:tcBorders')
        tcPr.append(borders)
    for edge in ('top', 'bottom', 'left', 'right'):
        if edge in edges:
            spec = edges[edge]
            el = borders.find(qn('w:' + edge))
            if el is None:
                el = OxmlElement('w:' + edge)
                borders.append(el)
            el.set(qn('w:val'), 'single' if spec else 'nil')
            if spec:
                el.set(qn('w:sz'), str(spec))
                el.set(qn('w:color'), '000000')


def visual_len(text):
    plain = re.sub(r'[*`]', '', text)
    return sum(1 if ord(ch) > 127 else 0.55 for ch in plain)


def is_number(text):
    return bool(re.fullmatch(r'[-+]?[\d.]+%?|—|-|－', re.sub(r'[*`]', '', text).strip()))


def add_table(doc, rows):
    header = rows[0]
    body = rows[1:]
    ncol = len(header)
    table = doc.add_table(rows=1 + len(body), cols=ncol)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    tblPr = table._tbl.tblPr
    layout = OxmlElement('w:tblLayout')
    layout.set(qn('w:type'), 'fixed')
    tblPr.append(layout)

    # 列宽：数字列收窄，说明列放宽
    weights, floors = [], []
    for j in range(ncol):
        col = [r[j] for r in rows if j < len(r)]
        longest = max(visual_len(c) for c in col)
        weights.append(max(3.0, min(longest, 22.0)))
        numeric = col and all(is_number(c) or not c.strip() for c in col[1:])
        # 保底宽度要同时放得下表头和短单元格，否则会被折行
        data_cap = max((visual_len(c) for c in col[1:]), default=0)
        floor = max(visual_len(header[j]), min(data_cap, 6)) * 0.33 + 0.32
        floors.append(max(1.0 if numeric else 1.3, floor))
    extra = TEXT_WIDTH_CM - sum(floors)
    if extra <= 0:
        widths = [f * TEXT_WIDTH_CM / sum(floors) for f in floors]
    else:
        wsum = sum(weights)
        widths = [floors[j] + extra * weights[j] / wsum for j in range(ncol)]
    widths = [w * TEXT_WIDTH_CM / sum(widths) for w in widths]

    cell_size = 9.5 if ncol <= 4 else 9.0

    for r, row in enumerate(rows):
        for c in range(ncol):
            cell = table.cell(r, c)
            cell.width = Cm(widths[c])
            text = row[c] if c < len(row) else ''
            p = cell.paragraphs[0]
            p.paragraph_format.space_before = Pt(2)
            p.paragraph_format.space_after = Pt(2)
            p.paragraph_format.line_spacing = 1.15
            p.paragraph_format.first_line_indent = Cm(0)
            if r == 0:
                p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                add_inline(p, text, size=cell_size, east=FONT_HEI, bold=True)
            else:
                if is_number(text) or (text and len(re.sub(r'[*`]', '', text)) <= 6):
                    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
                else:
                    p.alignment = WD_ALIGN_PARAGRAPH.LEFT
                add_inline(p, text, size=cell_size)

    # 三线表
    for c in range(ncol):
        set_cell_border(table.cell(0, c), top=12, bottom=6, left=None, right=None)
        for r in range(1, len(rows)):
            last = (r == len(rows) - 1)
            set_cell_border(table.cell(r, c), top=None, left=None, right=None,
                            bottom=12 if last else None)

    for row in table.rows:
        trPr = row._tr.get_or_add_trPr()
        trPr.append(OxmlElement('w:cantSplit'))
    table.rows[0]._tr.get_or_add_trPr().append(OxmlElement('w:tblHeader'))

    # 短表整表不跨页：除末行外都 keep_with_next
    if len(rows) <= 12:
        for row in table.rows[:-1]:
            for cell in row.cells:
                for cp in cell.paragraphs:
                    cp.paragraph_format.keep_with_next = True

    spacer = doc.add_paragraph(style='ReportBody')
    spacer.paragraph_format.space_before = Pt(0)
    spacer.paragraph_format.space_after = Pt(4)
    spacer.paragraph_format.first_line_indent = Cm(0)
    spacer.paragraph_format.line_spacing = 1.0
    run = spacer.add_run('')
    set_run_font(run, size=6)


# --------------------------------------------------------------------------- #
# 文档组装
# --------------------------------------------------------------------------- #
def clear_tail(doc, keep_until_text):
    """保留封面（到「成果链接」那行为止），删掉模板正文。"""
    idx = None
    for i, p in enumerate(doc.paragraphs):
        if keep_until_text in p.text:
            idx = i
            break
    if idx is None:
        raise RuntimeError('模板里没找到封面锚点：' + keep_until_text)
    for p in doc.paragraphs[idx + 1:]:
        p._element.getparent().remove(p._element)


def fill_experiment_name(doc, name):
    for p in doc.paragraphs:
        if p.text.strip().startswith('实验名称'):
            for r in list(p.runs):
                r._element.getparent().remove(r._element)
            run = p.add_run('实验名称：')
            set_run_font(run, east=FONT_SONG, size=16)
            run = p.add_run(name)
            set_run_font(run, east=FONT_SONG, size=16)
            return


def add_page_number_footer(section):
    section.footer.is_linked_to_previous = False
    p = section.footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.first_line_indent = Cm(0)
    run = p.add_run()
    set_run_font(run, size=9, color=GREY)
    fld_begin = OxmlElement('w:fldChar')
    fld_begin.set(qn('w:fldCharType'), 'begin')
    instr = OxmlElement('w:instrText')
    instr.set(qn('xml:space'), 'preserve')
    instr.text = ' PAGE '
    fld_end = OxmlElement('w:fldChar')
    fld_end.set(qn('w:fldCharType'), 'end')
    run._r.append(fld_begin)
    run._r.append(instr)
    run._r.append(fld_end)

    # 正文从第 1 页开始编号
    sectPr = section._sectPr
    pg = sectPr.find(qn('w:pgNumType'))
    if pg is None:
        pg = OxmlElement('w:pgNumType')
        sectPr.append(pg)
    pg.set(qn('w:start'), '1')


def parse_table(lines, i):
    rows = []
    while i < len(lines) and lines[i].strip().startswith('|'):
        raw = lines[i].strip().strip('|')
        cells = [c.strip() for c in raw.split('|')]
        if not all(re.fullmatch(r':?-{2,}:?', c) for c in cells if c):
            rows.append(cells)
        i += 1
    return rows, i


def build(md_path, template, out_path):
    with open(md_path, encoding='utf-8') as f:
        lines = f.read().split('\n')

    doc = Document(template)
    clear_tail(doc, '成果链接')
    fill_experiment_name(doc, '行迹 · 旅行全流程个人平台')

    # 正文另起一节（页码从 1 开始，封面不编号）
    body = doc.add_section(WD_SECTION.NEW_PAGE)
    body.left_margin = Cm(3.175)
    body.right_margin = Cm(3.175)
    body.top_margin = Cm(2.54)
    body.bottom_margin = Cm(2.54)
    add_page_number_footer(body)

    base_dir = os.path.dirname(os.path.abspath(md_path))
    fig_no = 0
    i = 0
    first_h1 = True
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        if not stripped or stripped == '---':
            i += 1
            continue
        if stripped.startswith('<!--'):
            while i < len(lines) and not lines[i].strip().endswith('-->'):
                i += 1
            i += 1
            continue

        m = re.match(r'^(#{1,3})\s+(.*)$', stripped)
        if m:
            level = len(m.group(1))
            text = m.group(2).strip()
            if level == 1:
                p = add_heading(doc, text, 1)
                if first_h1:
                    p.paragraph_format.page_break_before = True
                    first_h1 = False
            elif level == 2:
                add_heading(doc, text, 2)
            else:
                add_h3(doc, text)
            i += 1
            continue

        if stripped.startswith('```'):
            j = i + 1
            block = []
            while j < len(lines) and not lines[j].strip().startswith('```'):
                block.append(lines[j])
                j += 1
            add_code(doc, block)
            i = j + 1
            continue

        if re.match(r'^表\s*\d+[　 ]', stripped):
            add_caption(doc, re.sub(r'[*`]', '', stripped), before=8, after=3)
            doc.paragraphs[-1].paragraph_format.keep_with_next = True
            i += 1
            continue

        if stripped.startswith('|'):
            rows, i = parse_table(lines, i)
            if rows:
                add_table(doc, rows)
            continue

        m = re.match(r'^!\[(.*?)\]\((.*?)\)$', stripped)
        if m:
            caption, rel = m.group(1), m.group(2)
            path = os.path.join(base_dir, rel)
            if not os.path.exists(path):
                print('缺图：', path, file=sys.stderr)
                i += 1
                continue
            from PIL import Image
            w_px, h_px = Image.open(path).size
            width = max(9.0, min(TEXT_WIDTH_CM, w_px / 2 / 96 * 2.54))
            # 单图高度不超过 10cm，避免一张图占掉大半页
            if width * h_px / w_px > 10.0:
                width = 10.0 * w_px / h_px
            # 两张目的地组合框截图并排出现，统一宽度
            if os.path.basename(path).startswith('fig10'):
                width = 8.6
            add_image(doc, path, width)
            fig_no += 1
            add_caption(doc, caption if caption.startswith('图') else f'图 {fig_no}　{caption}',
                        before=2, after=10)
            i += 1
            continue

        m = re.match(r'^(\d+)\.\s+(.*)$', stripped)
        if m:
            add_list_item(doc, stripped)
            i += 1
            continue

        if re.match(r'^（\d+）', stripped):
            add_list_item(doc, stripped, level=1)
            i += 1
            continue

        add_body(doc, stripped)
        i += 1

    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    doc.save(out_path)
    print('saved', out_path, 'figures', fig_no)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--md', default='实验报告.md')
    ap.add_argument('--template', default=os.path.join('docs', 'template', 'report-template.docx'))
    ap.add_argument('--out', default=os.path.join('提交材料', '《人工智能基础与应用》实验报告.docx'))
    a = ap.parse_args()
    build(a.md, a.template, a.out)
