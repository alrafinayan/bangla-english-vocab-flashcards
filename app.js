const WORDS=[["বই","book"],["স্কুল","school"],["শিক্ষক","teacher"],["ছাত্র","student"],["বন্ধু","friend"],["পানি","water"],["খাবার","food"],["বাড়ি","house"],["রাস্তা","road"],["শহর","city"],["গ্রাম","village"],["নদী","river"],["গাছ","tree"],["ফুল","flower"],["আকাশ","sky"],["সূর্য","sun"],["চাঁদ","moon"],["বৃষ্টি","rain"],["সময়","time"],["দিন","day"],["রাত","night"],["সকাল","morning"],["ভালোবাসা","love"],["আনন্দ","joy"],["জ্ঞান","knowledge"],["প্রশ্ন","question"],["উত্তর","answer"],["কাজ","work"],["স্বপ্ন","dream"],["সাফল্য","success"]];
let order=WORDS.map((_,i)=>i),pos=0,flipped=false,known=new Set();
const $=id=>document.getElementById(id);
function render(){const[bn,en]=WORDS[order[pos]];$("word").textContent=flipped?en:bn;$("hint").textContent=flipped?"English":"Bangla — click to see English";$("progress").textContent=`Card ${pos+1} of ${WORDS.length} · Known: ${known.size}`;}
$("card").onclick=()=>{flipped=!flipped;render();};
$("next").onclick=()=>{pos=(pos+1)%WORDS.length;flipped=false;render();};
$("prev").onclick=()=>{pos=(pos-1+WORDS.length)%WORDS.length;flipped=false;render();};
$("shuffle").onclick=()=>{order.sort(()=>Math.random()-.5);pos=0;flipped=false;render();};
$("know").onclick=()=>{known.add(order[pos]);$("next").click();};
$("dont").onclick=()=>{known.delete(order[pos]);$("next").click();};
render();
