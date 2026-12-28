import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const csv=rows=>rows.map(row=>row.map(value=>`"${String(value).replaceAll('"','""')}"`).join(',')).join('\n');
const siteUrl='https://ashasvitech.com/admission/amity_lucknow/';
const courses=['B.A. LL.B. (Hons)','BBA LL.B. (Hons)','B.Com. LL.B. (Hons)','LL.B.','LL.M.','BBA','MBA','BBA Business Intelligence & Data Analytics','B.Tech Computer Science','BCA','MCA','B.Sc. Biotechnology','M.Sc. Microbiology','B.Arch','B.Des','BA Journalism','BA Psychology','M.A. Psychology','B.Ed'];
const patterns=[
 [course=>`${course} admission in Lucknow`,'Transactional',5],
 [course=>`Amity University Lucknow ${course} admission 2027`,'Transactional',5],
 [course=>`apply for ${course} at Amity Lucknow`,'Transactional',5],
 [course=>`${course} fees at Amity Lucknow`,'Commercial',4],
 [course=>`${course} eligibility Amity Lucknow`,'Informational',3],
 [course=>`${course} cutoff Amity Lucknow`,'Informational',2],
 [course=>`${course} scholarship Amity Lucknow`,'Commercial',3],
 [course=>`${course} college in Lucknow`,'Commercial',4],
 [course=>`best ${course} college in Lucknow after 12th`,'Commercial',3],
 [course=>`${course} direct admission Lucknow`,'Transactional',4],
 [course=>`college admission consultant for ${course} in Lucknow`,'Local',5],
 [course=>`${course} admission 2027 Uttar Pradesh`,'Transactional',5],
 [course=>`${course} CUET colleges in Lucknow`,'Commercial',3],
 [course=>`how to apply for ${course} at Amity Lucknow`,'Informational',4]
];
const map=new Map();
const add=(keyword,intent,source,score)=>{const k=keyword.replace(/\s+/g,' ').trim();if(!map.has(k.toLowerCase()))map.set(k.toLowerCase(),[k,intent,source,score]);};
for(const course of courses)for(const [pattern,intent,score] of patterns)add(pattern(course),intent,'Amity Lucknow course and intent pattern',score);
[
 ['Amity University Lucknow admission 2027','Transactional','Primary page topic',5],
 ['Amity Lucknow courses','Commercial','Course catalogue',4],
 ['Amity Lucknow fees and eligibility','Informational','Admission FAQ pattern',3],
 ['Amity University Lucknow admission guidance','Local','Counselling page',5],
 ['Amity Lucknow management quota admission','Informational','Admission question pattern',2],
 ['Amity Lucknow B.Tech admission','Transactional','Course catalogue',5],
 ['Amity Lucknow BBA admission','Transactional','Course catalogue',5],
 ['Amity Lucknow law admission','Transactional','Law course catalogue',5],
 ['Amity Lucknow MBA admission','Transactional','Management course catalogue',5],
 ['college admission consultant in Lucknow','Local','Local search pattern',5]
].forEach(row=>add(...row));
const candidates=[['keyword','intent','source','conversion_score'],...map.values()];
const keywordMap=[
 ['keyword','intent','volume','difficulty','conversion_score','priority','target_url','page_type'],
 ['Amity University Lucknow admission 2027','Transactional','unverified','unverified',5,1,siteUrl,'Admissions landing page'],
 ['Amity Lucknow courses','Commercial','unverified','unverified',4,2,siteUrl,'Admissions landing page'],
 ['Amity Lucknow fees and eligibility','Informational','unverified','unverified',3,3,siteUrl,'Admissions landing page'],
 ['Amity University Lucknow admission guidance','Local','unverified','unverified',5,2,siteUrl,'Admissions landing page'],
 ['Amity Lucknow B.Tech admission','Transactional','unverified','unverified',5,2,siteUrl,'Admissions landing page']
];
const output=resolve(process.cwd(),'..','seo');
await mkdir(output,{recursive:true});
await writeFile(resolve(output,'keywords.csv'),`${csv(candidates)}\n`);
await writeFile(resolve(output,'keyword-map.csv'),`${csv(keywordMap)}\n`);
console.log(`Generated ${candidates.length-1} Amity Lucknow keyword candidates.`);
