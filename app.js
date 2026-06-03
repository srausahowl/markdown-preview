const editor=document.getElementById('editor'),preview=document.getElementById('preview');
const defaultText=`# Welcome to Markdown Preview\n\nWrite your markdown on the left, see the preview on the right.\n\n## Features\n\n- **Bold**, *italic*, ~~strikethrough~~\n- Code blocks with syntax highlighting\n- Tables, lists, blockquotes\n- Links and images\n\n## Code Example\n\n\`\`\`javascript\nfunction hello() {\n  console.log("Hello, World!");\n}\n\`\`\`\n\n> This is a blockquote\n\n| Name | Age |\n|------|-----|\n| Alice | 30 |\n| Bob | 25 |\n\n---\n\nMade with ❤️`;

function parseMarkdown(md){let html=md
// Escape HTML
html=html.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
// Code blocks
html=html.replace(/\`\`\`(\w*)\n([\s\S]*?)\`\`\`/g,'<pre><code>$2</code></pre>')
// Inline code
html=html.replace(/\`([^\`]+)\`/g,'<code>$1</code>')
// Headers
html=html.replace(/^### (.+)$/gm,'<h3>$1</h3>')
html=html.replace(/^## (.+)$/gm,'<h2>$1</h2>')
html=html.replace(/^# (.+)$/gm,'<h1>$1</h1>')
// Bold, italic, strikethrough
html=html.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
html=html.replace(/\*(.+?)\*/g,'<em>$1</em>')
html=html.replace(/~~(.+?)~~/g,'<del>$1</del>')
// Links & images
html=html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g,'<img src="$2" alt="$1">')
html=html.replace(/\[([^\]]+)\]\(([^)]+)\)/g,'<a href="$2" target="_blank">$1</a>')
// Blockquotes
html=html.replace(/^> (.+)$/gm,'<blockquote>$1</blockquote>')
// Horizontal rule
html=html.replace(/^---$/gm,'<hr>')
// Unordered lists
html=html.replace(/^- (.+)$/gm,'<li>$1</li>')
html=html.replace(/(<li>.*<\/li>)/s,m=>'<ul>'+m+'</ul>')
// Tables
html=html.replace(/^\|(.+)\|$/gm,(m,content)=>{const cells=content.split('|').map(c=>c.trim());
if(cells.every(c=>/^[-:]+$/.test(c)))return'<tr>'+cells.map(c=>'<th></th>').join('')+'</tr>';
const tag=cells.some(c=>/^[-:]+$/.test(c))?'th':'td';
return'<tr>'+cells.map(c=>`<${tag}>${c}</${tag}>`).join('')+'</tr>'})
html=html.replace(/(<tr>.*<\/tr>)/s,m=>'<table>'+m+'</table>')
// Paragraphs
html=html.replace(/\n\n/g,'</p><p>')
html=html.replace(/\n/g,'<br>')
return'<p>'+html+'</p>'}

function render(){preview.innerHTML=parseMarkdown(editor.value)}

function insertMd(before,after){const start=editor.selectionStart,end=editor.selectionEnd,text=editor.value;
const selected=text.substring(start,end);editor.value=text.substring(0,start)+before+selected+after+text.substring(end);
editor.selectionStart=start+before.length;editor.selectionEnd=start+before.length+selected.length;editor.focus();render()}

editor.addEventListener('input',render);
editor.value=localStorage.getItem('mdContent')||defaultText;
editor.addEventListener('input',()=>localStorage.setItem('mdContent',editor.value));
document.getElementById('copyHtml').addEventListener('click',()=>{navigator.clipboard.writeText(preview.innerHTML);alert('HTML copied!')});
document.getElementById('downloadBtn').addEventListener('click',()=>{const a=document.createElement('a');a.download='document.md';a.href=URL.createObjectURL(new Blob([editor.value],{type:'text/markdown'}));a.click()});
render();