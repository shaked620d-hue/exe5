import leftPad from "left-pad";
import fs from 'fs/promises';
import { titleCase } from "title-case";

let fileContent = '';
for(let i=1; i<=15; i++)
{
    let text = 'hello world'
    if(i%2!==0)
    {
        text = titleCase(text);
    }
    const output = leftPad(text,text.length+i);
    console.log(output);
    fileContent += output + '\n';
    
}


try{
    await fs.writeFile('output.txt',fileContent,'utf-8');
    console.log('\nהקובץ output.txt נשמר בהצלחה!');
}
catch
{
    console.error('שגיאה בכתיבה לקובץ:', err);
}