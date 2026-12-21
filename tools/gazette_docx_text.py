"""Plain text of a Government Gazette Word file, one paragraph a line. Line breaks inside a paragraph (<w:br/>)
become spaces, so words at the end of a printed line are not run together; a page break starts a new line."""
import re, sys, zipfile, html


def text(path):
    x = zipfile.ZipFile(path).read('word/document.xml').decode('utf-8')
    out = []
    for p in re.findall(r'<w:p[ >].*?</w:p>', x, flags=re.S):
        p = re.sub(r'<w:br [^>]*w:type="page"[^>]*/>', '<w:t>\n</w:t>', p)
        p = re.sub(r'<w:br\s*/>|<w:br [^>]*/>|<w:tab\s*/>', '<w:t> </w:t>', p)
        t = ''.join(re.findall(r'<w:t(?: [^>]*)?>([^<]*)</w:t>', p))
        for line in html.unescape(t).split('\n'):
            line = re.sub(r'\s+', ' ', line).strip()
            if line:
                out.append(line)
    return out


if __name__ == '__main__':
    L = text(sys.argv[1])
    open(sys.argv[2], 'w', encoding='utf-8').write('\n'.join(L) + '\n')
    print(len(L), 'lines')
