const fs = require('fs');

// Create a minimal but valid PDF with sample resume content
const pdfContent = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj
2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj
3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
/Resources <<
/Font <<
/F1 <<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica-Bold
>>
/F2 <<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica
>>
>>
>>
>>
endobj
4 0 obj
<<
/Length 350
>>
stream
BT
/F1 24 Tf
100 750 Td
(Sheriff Falana) Tj
0 -30 Td
/F2 12 Tf
(Resume) Tj
0 -40 Td
/F1 16 Tf
(Professional Summary) Tj
0 -25 Td
/F2 11 Tf
(Experienced professional with a strong background) Tj
0 -15 Td
(in software development and technology solutions.) Tj
0 -30 Td
/F1 16 Tf
(Contact Information) Tj
0 -25 Td
/F2 11 Tf
(Email: sheriff.falana@example.com) Tj
0 -15 Td
(Phone: +1 (555) 123-4567) Tj
ET
endstream
endobj
xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000306 00000 n 
trailer
<<
/Size 5
/Root 1 0 R
>>
startxref
696
%%EOF`;

fs.writeFileSync('public/resume.pdf', pdfContent, 'binary');
console.log('Sample PDF created successfully!');

