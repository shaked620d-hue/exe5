import fs from 'fs/promises';
import colors from 'colors';
import { log } from 'console';

colors.setTheme({
    customGreen: ['green', 'underline']
});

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

    products.forEach(product => {

        console.log(product.customGreen);        

    });

    }
    catch(err){
        console.error('שגיאה בקריאת הקובץ:', err);
    }
}

Products();