# What is this about
This script features converting .csv password export file from google chrome to bitwarden. 

# Usecase
As of `22 Mar 2026` [PearPass](https://pass.pears.com/) doesn't support import from chrome csv. So this script can be used to simple convert from chrome export to something that pearpass can understand

# Usage
Inside a folder, name your chrome csv export file as `chrome_passwords.csv`.   
In the same folder have this script downloaded as `convert_passwords_chrome2bitwarden.js`. 
Run the script using NodeJS binary `node convert_passwords_chrome2bitwarden.js`.  
You will have a file named `chrome2bitwarden_passwords.csv`.  

That is all folks. 
