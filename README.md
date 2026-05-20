# ហាង លក់ឥវ៉ាន់គ្រប់ប្រភេទ

GitHub repository: https://github.com/chhunly19/w-sale
Live website: https://wsale.vercel.app

ឈុតគំរូនេះគឺជា website លក់ទំនិញដែលមាន cart និងផលិតផលពេញនិយម។ វាអាច upload ឬ deploy ទៅ Vercel ជាកម្មវិធី static site បានយ៉ាងងាយស្រួល។

## របៀបប្រើ

1. បើក `index.html` នៅក្នុង browser ដើម្បីមើល និងសាកល្បង cart។
2. ដើម្បីផ្លាស់ប្តូរផលិតផល:
   - ថែម/កែប្រែ `article.product-card` នៅក្នុង `index.html`។
   - បន្ទប់ `data-name` និង `data-price` របស់ផលិតផល។
3. ប្ដូររូបភាពដោយបញ្ចូល URL រូបភាពថ្មីនៅ `img src`។

## អំពីកន្ត្រក

- ពេលអ្នកចុច "បញ្ចូលក្នុងកន្ត្រក" ទំនិញនឹងចូលទៅកន្ត្រក។
- អ្នកអាចបើក/បិទកន្ត្រក និងលុបទំនិញបាន។
- ប៊ូតុង "ទិញឥឡូវនេះ" នឹងបង្ហាញសារ success នៅលើ browser។

## ដាក់ឡើងទៅ Vercel

1. បើក https://vercel.com និងចុះឈ្មោះ/ចូល។
2. ចុច "New Project" ហើយជ្រើស GitHub repository របស់អ្នក ឬ upload folder `d:\w.sale`។
3. ជ្រើស project root ជា repository root។
4. Vercel នឹង detect site ជា static site និង deploy ឲ្យបានស្រេច。

## Deploy ជាមួយ Vercel CLI

1. បើក Command Prompt ឬ PowerShell ជា Administrator។
2. នៅក្នុង folder `d:\w.sale` ដាក់បញ្ជា:
   ```bat
   deploy-vercel.bat
   ```
3. បន្ទាប់ពី install សម្រេច, ចុច:
   ```bat
   vercel login
   vercel --prod --confirm
   ```
4. ប្រសិនបើមានសំណួរ login, Vercel CLI នឹងបើក browser ឬផ្ញើ email verification។

> បញ្ជាក់: `deploy-vercel.bat` នឹង install Vercel CLI និង verify version ជាបឋម។

## កំណត់សម្គាល់

- ឯកសារ `index.html`, `styles.css`, និង `script.js` ជាភាសាស្ថិតសម្រាប់ប្រើប្រាស់និងកែប្រែ។
- ប្រើ `README.md` នេះសម្រាប់ការរួមចំណែកឬសរសេរ README ថ្មីក្នុង GitHub repository មុន deploy។
