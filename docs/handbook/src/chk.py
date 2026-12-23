import zipfile,re,subprocess,collections
x=zipfile.ZipFile('magistrate-handbook.docx').read('word/document.xml').decode()
d=''.join(re.findall(r'<w:t[^>]*>([^<]*)',x)); p=subprocess.run(['pdftotext','magistrate-handbook.pdf','-'],capture_output=True,text=True).stdout
D=collections.Counter(re.findall(r'\d',d)); P=collections.Counter(re.findall(r'\d',p))
print('digits word/pdf',sum(D.values()),sum(P.values()),'(pdf must be larger: page numbers, repeated headings)')
print('case nos word/pdf',len(re.findall(r'\d{4}/[HS]C-',d)),len(re.findall(r'\d{4}/[HS]C-',p)))
assert sum(P.values())>=sum(D.values()),'ROWS LOST IN PDF'
