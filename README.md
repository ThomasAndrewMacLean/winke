INFO 2026: to run this first use "nvm use 12" to use older npm veresion

to deploy you sould run npm run deploy and then push it

Create a airtable, with base NEXT, columns id and NL
add keys to .env (and to github secrets)


add script to block in airtable to trigger deployment

find and replace every winke with the name of your new repo

Add secrets (airtable app, airtable api key, github deploy token) to github secrets

For forms =>
copy project in a & g =>
create new sheet,
copy sheet id in google cloud function
add email to google sheet share
add allUsers to cloud function

!!!"export": "next export && mv .next/sw.js out/sw.js && mv .next/workbox\* out"

trigger build:
https://docs.netlify.com/configure-builds/build-hooks/#parameters

smooth scroll safari:
https://dev.to/jonaskuske/comment/8n5j

TODO:
- remove privacy and terms

The mobile work carousel includes every image from the desktop galleries, in
desktop list order: work, project galleries, commissioned work, then studies.
Images within each gallery retain their original order.
Each mobile image always shows its title and description underneath, without
requiring a tap.
