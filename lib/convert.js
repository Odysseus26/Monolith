import fs from 'fs'

export default function ReadCode(inputFile){
    const content = fs.readFileSync(inputFile,'utf8')
    return content;
}

