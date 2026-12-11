// Run with Node.js 18+: node test_analysis.cjs
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
const core = html.match(/<script id="analysis-core">([\s\S]*?)<\/script>/)[1];
const ctx = vm.createContext({});
vm.runInContext(core,ctx);
const run = code=>JSON.parse(JSON.stringify(vm.runInContext(code,ctx)));
assert.deepEqual(run(`parseSpectrum('x,y\\n3,0\\n1,0\\n2,2')`),[[1,0],[2,2],[3,0]]);
assert.deepEqual(run(`parseSpectrum('3 0\\n1 0\\n2 2')`),[[1,0],[2,2],[3,0]]);
assert.deepEqual(run(`parseSpectrum('x\\ty\\n3\\t0\\n1\\t0\\n2\\t2')`),[[1,0],[2,2],[3,0]]);
assert.deepEqual(run(`parseSpectrum('x;y\\n3;0\\n1;0\\n2;2')`),[[1,0],[2,2],[3,0]]);
for(const txt of ['x,y\n1,2\n1,3\n2,0','x,y\n1,2\n2,NaN\n3,0','x,y\n1,2\n2,\n3,0'])assert.throws(()=>run(`parseSpectrum(${JSON.stringify(txt)})`));
assert.deepEqual(run(`analyzeSpectrum([[0,0],[1,3],[2,1],[3,2],[4,0]],.5,false).peaks.map(p=>[p.x,p.prominence])`),[[1,3],[3,1]]);
assert.deepEqual(run(`analyzeSpectrum([[0,0],[1,2],[2,2],[3,0]],1,false).peaks.map(p=>p.x)`),[1]);
assert.deepEqual(run(`analyzeSpectrum([[0,2],[1,4],[2,2]],.5,true).y`),[0,1,0]);
assert.throws(()=>run(`analyzeSpectrum([[0,2],[1,2],[2,2]],.5,true)`));
assert.equal(run(`analyzeSpectrum([[0,1],[1,2],[2,3]],.1,false).peaks.length`),0);
assert.equal(run(`analyzeSpectrum(example('uvvis')[0].points,.05,false).maxX`),446);
assert.equal(run(`analyzeSpectrum(example('pxrd')[0].points,50,false).peaks.length`),4);
console.log('All 14 analysis checks passed.');
let added=0;
function eq(code,expected){assert.deepEqual(run(code),expected);added++;}
function approx(code,expected){assert.ok(Math.abs(run(code)-expected)<1e-9,code);added++;}
function rejects(code){assert.throws(()=>run(code),undefined,code);added++;}
eq('massForSolution(1,10,400)',4);
eq('massForSolution(1,10,400,80)',5);
eq('concentrationFromMass(5,10,400,80)',1);
approx('dilution(1,.01,3).stockVolume',.03);
approx('dilution(1,.01,3).nominalSolvent',2.97);
eq('dilution(1,1,3).nominalSolvent',0);
approx('equivalents(3.36,2,200).mg',1.344);
approx('stockAliquot(2.52,25)',100.8);
eq('reactionYield(3,500,10,1).percent',60);
eq('reactionYield(3,500,10,.5).percent',120);
rejects('massForSolution(1,10,400,101)');rejects('massForSolution("",10,400)');rejects('stockAliquot(1,0)');rejects('dilution(1,2,3)');rejects('validOffset(-1)');eq('validOffset(0)',0);
eq('interpolate([[30,100],[130,90],[230,70]],80)',95);
eq('interpolate([[30,100],[130,90],[230,70]],300)',null);
eq('analyzeTGA([[30,100],[130,90],[230,70]],"percent",80,180).intervalLoss',15);
eq('analyzeTGA([[30,100],[130,90],[230,70]],"percent",80,180).t5',80);
eq('analyzeTGA([[30,100],[130,90],[230,70]],"percent",80,180).t10',130);
eq('analyzeTGA([[30,10],[130,9],[230,7]],"mg",30,230).totalLoss',30);
eq('analyzeTGA([[30,100],[130,99],[230,98]],"percent",30,300).t5',null);
eq('analyzeTGA([[30,100],[130,99],[230,98]],"percent",30,300).intervalLoss',null);
rejects('analyzeTGA([[30,0],[130,1],[230,2]],"mg",30,230)');rejects('analyzeTGA([[30,100],[130,90],[230,70]],"percent",230,30)');
console.log(`All ${added} additional v0.2.0 checks passed.`);
