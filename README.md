# CloudFiles — 10-нұсқа
Файлдардың метадеректерін басқару (нақты файл жүктелмейді).

## Іске қосу
Node.js 22, PostgreSQL қажет. `npm install`, `.env.example` файлын `.env` деп көшіріп, DATABASE_URL мәнін өз базаңыздың connection string мәнімен толтырыңыз. Бұлттық DB провайдері талап етсе URL-ге `sslmode=require` қосыңыз, сертификат талаптарын провайдер нұсқаулығына сай баптаңыз. `npm run init-db`, `npm start`. http://localhost:3000 ашыңыз.
№5 үшін `stage5` қалтасын бөлек іске қосыңыз: `npm install`, PowerShell: `$env:STUDENT_VARIANT='10'; npm start`.

## Жариялау
GitHub-та бос репозиторий құрып, `git init`, `git add .`, `git commit -m "CloudFiles"`, `git branch -M main`, `git remote add origin <URL>`, `git push -u origin main`. Render Web Service: Node, main, build `npm install`, start `npm start`, қолжетімді тегін жоспар. DATABASE_URL, STUDENT_VARIANT=10 және APP_ENV=production мәндерін Environment бөлімінде орнатыңыз. Алдын ала PostgreSQL SQL редакторында schema.sql орындаңыз немесе жергілікті `npm run init-db` арқылы бұлттық базаға қосылыңыз. Құпия мәндерді жарияламаңыз. Тегін жоспардың қолжетімділігін аккаунтта тексеріңіз.

## Тест (PowerShell)
`$base='http://localhost:3000'`
`Invoke-RestMethod "$base/api/files"`
`Invoke-RestMethod "$base/api/files/1"`
`Invoke-RestMethod "$base/api/files" -Method Post -ContentType 'application/json' -Body '{"name":"new.pdf","mime_type":"application/pdf","size_kb":100}'`
`Invoke-RestMethod "$base/api/files/1" -Method Put -ContentType 'application/json' -Body '{"name":"updated.pdf","mime_type":"application/pdf","size_kb":420}'`
`curl.exe -i "$base/api/files/999999"`; `curl.exe -i "$base/health"`; `curl.exe -i "$base/health/db"`.
POST бос JSON: 400. Ақауды тек сынақ ортасында DATABASE_URL хостын 127.0.0.1:1 етіп өзгертіп, серверді қайта іске қосу арқылы тексеріңіз: /health 200, /health/db 503, API 500. Бастапқы мәнді қалпына келтіріп, қайта іске қосыңыз.

Бұл архивте нақты құпия мәндер мен жария URL жоқ. Node синтаксисі тексерілді, бірақ npm registry желісі қолжетімсіз болғандықтан толық Express/PostgreSQL интеграциясы және Render жариялауы тексерілмеді.
