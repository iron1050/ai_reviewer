import { searchCode, readCode } from './tools.ts';



console.log(await readCode.execute({filePath: "tools.ts", startLine:1, endLine:200}, ));