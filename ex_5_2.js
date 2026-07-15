import fs from 'fs/promises';
import colors from 'colors';
import { log } from 'console';



async function Products() {
    try
    {
        const data = await fs.readFile('products.txt','utf-8');
        const products = data.split('\n').map(p=>p.trim()).filter(Boolean);
        const Colors = [
            colors.red,
      colors.blue,
      colors.yellow,
      colors.magenta,
      colors.cyan
        ];
    console.log('----print colorful products----');
    products.forEach((product,i )=> {
        const colorFunction = Colors[i % Colors.length];
    console.log(colorFunction(product)); });
    }
    catch(err){
        console.error('שגיאה בקריאת הקובץ:', err);
    }
}

Products();