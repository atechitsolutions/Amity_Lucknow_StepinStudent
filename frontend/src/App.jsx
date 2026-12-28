import React,{useState}from'react';
import{motion}from'framer-motion';
import{ArrowUpRight,Menu,X,MapPin,Phone,Mail,GraduationCap,BookOpen,Microscope,Building2,ShieldCheck,ChevronDown}from'lucide-react';
import{API_BASE,CANONICAL_URL,STEPINSTUDENT_HOME}from'./config';
import{trackEvent}from'./analytics';

const API=API_BASE;
const assetBase=import.meta.env.BASE_URL;
const campus=`${assetBase}assets/amity-university-lucknow-campus.webp`;
const infrastructure=`${assetBase}assets/amity-university-lucknow-infrastructure.jpg`;
const programs=[
 ['Law','B.A. LL.B. (Hons), BBA LL.B. (Hons), B.Com. LL.B. (Hons), LL.B., LL.M.',STEPINSTUDENT_HOME],
 ['Management','BBA, BBA (Business Intelligence & Data Analytics), MBA and related programmes',STEPINSTUDENT_HOME],
 ['Engineering & IT','Engineering, Computer Science / IT and technology programmes',STEPINSTUDENT_HOME],
 ['Sciences & Biotechnology','Applied Sciences, Biotechnology, Microbiology and related programmes',STEPINSTUDENT_HOME],
 ['Architecture & Design','Architecture, Planning, Fine Arts and Design programmes',STEPINSTUDENT_HOME],
 ['Humanities & Communication','Liberal Arts, Journalism, Mass Communication, Education and Psychology',STEPINSTUDENT_HOME]
];
const faqs = [
 [
  'Is Amity University Lucknow admission open for 2027?',
  'Amity University Lucknow offers undergraduate, postgraduate and PhD programmes. Students interested in the 2027–28 academic session can enquire about available programmes, eligibility and admission procedures. Admission dates and seat availability are subject to official university announcements.'
 ],
 [
  'Which courses are available at Amity University Lucknow Campus?',
  'Amity University Lucknow offers programmes across Engineering and Technology (B.Tech), Computer Applications (BCA, MCA), Management (BBA, MBA), Law (BA LLB, BBA LLB, B.Com LLB, LLB, LLM), Architecture and Design, Sciences and Biotechnology, Commerce, Psychology, Pharmacy, and Media and Communication. Programme availability and specialisations depend on the current academic session.'
 ],
 [
  'What are the Amity Lucknow fees for 2027?',
  'Amity University Lucknow fees vary depending on the selected programme and specialisation. Published programme fee examples include BCA, BBA, B.Sc IT and other undergraduate courses. The final 2027–28 fee structure, including tuition and additional charges, should be confirmed with the university before admission. Students can submit an enquiry to receive guidance regarding programme-wise fees and applicable scholarships.'
 ],
 [
  'What is the eligibility for Amity Lucknow admission?',
  'Eligibility requirements vary depending on the programme. Undergraduate applicants generally require a recognised Class 12 qualification, while postgraduate applicants must meet the relevant graduation requirements. B.Tech requires programme-specific subject requirements, and MBA requires graduation with applicable selection criteria. Final eligibility and selection requirements are determined by the university.'
 ],
 [
  'Does Amity University Lucknow offer direct admission or management quota?',
  'Admission to Amity University Lucknow is subject to the university’s prescribed eligibility and selection process. Requirements may differ across undergraduate, postgraduate and doctoral programmes. Students should verify admission routes, selection criteria and applicable rules directly with the university. No third-party admission guarantee should be considered an official confirmation.'
 ],
 [
  'How can I get admission guidance for Amity Lucknow?',
  'Students interested in Amity University Lucknow can submit the enquiry form on this StepinStudent page. Our counselling team can assist with information regarding available courses, eligibility, fee structures, scholarships and admission procedures. Submitting the enquiry form does not constitute an official university application or guarantee admission. Sharing information with the university is a separate process.'
 ],
 [
  'Where is Amity University Lucknow Campus located?',
  'Amity University Lucknow Campus is located at Malhaur, near the railway station, Post Office Chinhut, Lucknow, Uttar Pradesh – 226028. Students can contact the university directly for campus visits, directions and official admission-related information.'
 ],
 [
  'Is this the official Amity University Lucknow website?',
  'No. This is an independent admission enquiry page operated by StepinStudent to help prospective students explore programmes and receive admission guidance. It is not the official Amity University website or application portal. For official admission announcements, programme details and university information, visit https://www.amity.edu/lucknow/.'
 ]
];
const schema={
 '@context':'https://schema.org',
 '@graph':[
  {'@type':'Organization',name:'StepinStudent',url:STEPINSTUDENT_HOME},
  {'@type':'WebSite',name:'Amity University Lucknow StepinStudent Admissions',url:CANONICAL_URL},
  {'@type':'EducationalOrganization',name:'Amity University Lucknow Campus',address:{'@type':'PostalAddress',streetAddress:'Malhaur, Near Railway Station, Post Office Chinhut',addressLocality:'Lucknow',addressRegion:'Uttar Pradesh',postalCode:'226028',addressCountry:'IN'}},
  {'@type':'WebPage',name:'Amity University Lucknow Admission 2027',url:CANONICAL_URL},
  {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'StepinStudent',item:STEPINSTUDENT_HOME},{'@type':'ListItem',position:2,name:'Amity University Lucknow Admissions',item:CANONICAL_URL}]},
  {'@type':'FAQPage',mainEntity:faqs.map(([question,answer])=>({'@type':'Question',name:question,acceptedAnswer:{'@type':'Answer',text:answer}}))}
 ]
};
function Brand(){return <a href="#home" className="brand" aria-label="Amity University Lucknow Campus"><img src={`${assetBase}assets/amity-university-lucknow-logo.webp`} alt="Amity University Lucknow official logo" width="180" height="54"/></a>}
function App(){
 const[menu,setMenu]=useState(false),[busy,setBusy]=useState(false),[message,setMessage]=useState('');
 const[form,setForm]=useState({name:'',phone:'',email:'',whatsapp:'',level:'Undergraduate',program:'',state:'',city:'',session:'2027',contactConsent:false,shareConsent:false});
 const update=e=>setForm({...form,[e.target.name]:e.target.type==='checkbox'?e.target.checked:e.target.value});
 async function submit(e){e.preventDefault();setBusy(true);setMessage('');try{const r=await fetch(`${API}/leads`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...form,source:'Amity Lucknow Landing Page',pageUrl:location.href})});if(!r.ok)throw new Error('Could not submit. Please try again.');setMessage('Thank you! Your enquiry has been received.');trackEvent('form_submit',{form_name:'college_match',programme:form.program});setForm({name:'',phone:'',email:'',whatsapp:'',level:'Undergraduate',program:'',state:'',city:'',session:'2027',contactConsent:false,shareConsent:false});}catch(err){setMessage('Unable to reach the server. Check that the Java backend is running, then try again.');}finally{setBusy(false)}}
 return <div id="home">
  <div className="topbar"><span>AMITY UNIVERSITY LUCKNOW CAMPUS</span><span>Admissions enquiry • 2027</span></div>
  <header><div className="nav wrap"><Brand/><button className="hamb" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button><nav className={menu?'open':''}><a href="#about">About Campus</a><a href="#programmes">Programmes</a><a href="#experience">Campus Life</a><a href={STEPINSTUDENT_HOME} target="_blank" rel="noreferrer">Explore Courses</a><a className="navcta" href="#enquire" onClick={()=>trackEvent('admission_help_click',{location:'header'})}>Enquire Now <ArrowUpRight size={17}/></a></nav></div></header>
  <main>
   <nav className="breadcrumb wrap" aria-label="Breadcrumb"><a href={STEPINSTUDENT_HOME}>StepinStudent</a><span>›</span><span>Amity University Lucknow admissions</span></nav>
   <section className="hero">
    <div className="heroimg" style={{backgroundImage:`linear-gradient(90deg,rgba(4,26,53,.82),rgba(4,26,53,.25)),url(${campus})`}}/>
    <div className="wrap heroContent"><motion.div initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.7}} className="herotext"><span className="eyebrow">LUCKNOW CAMPUS · ADMISSIONS 2027</span><h1>Amity University<br/><em>Lucknow admission 2027</em></h1><p>Explore Amity Lucknow programmes in Law, Management, Engineering, Sciences, Design and Humanities. Verify 2027 eligibility and fees with Amity University, or request admission guidance from StepinStudent.</p><div className="heroactions"><a className="goldbtn" href="#enquire" onClick={()=>trackEvent('admission_help_click',{location:'hero'})}>Get admission help <ArrowUpRight size={18}/></a><a className="ghostbtn" href="#programmes">Explore programmes</a></div><div className="herofoot"><span><MapPin size={16}/> Malhaur, Gomti Nagar Extension, Lucknow</span></div></motion.div>
    <motion.aside id="enquire" className="formcard" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} transition={{delay:.15,duration:.7}}><div className="formhead"><span className="formtag">ADMISSIONS 2027</span><h2>Request a call back</h2><p>Share your details to receive programme and admission information.</p></div><form onSubmit={submit}><label>Full name<input name="name" value={form.name} onChange={update} placeholder="Enter your full name" required/></label><label>Mobile number<input name="phone" value={form.phone} onChange={update} placeholder="10-digit mobile number" pattern="[6-9][0-9]{9}" required/></label><label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required/></label><label>WhatsApp number <small>(optional)</small><input name="whatsapp" value={form.whatsapp} onChange={update} placeholder="WhatsApp number"/></label><div className="twocol"><label>Study level<select name="level" value={form.level} onChange={update}><option>Undergraduate</option><option>Postgraduate</option><option>PhD</option></select></label><label>Admission session<select name="session" value={form.session} onChange={update}><option>2027</option><option>2026</option></select></label></div><label>Area of interest<select name="program" value={form.program} onChange={update} required><option value="">Select programme area</option>{programs.map(p=><option key={p[0]}>{p[0]}</option>)}</select></label><div className="twocol"><label>State<input name="state" value={form.state} onChange={update} placeholder="State" required/></label><label>City<input name="city" value={form.city} onChange={update} placeholder="City" required/></label></div><label className="consent"><input type="checkbox" name="contactConsent" checked={form.contactConsent} onChange={update} required/><span>I agree that StepinStudent may contact me about this enquiry.</span></label><label className="consent"><input type="checkbox" name="shareConsent" checked={form.shareConsent} onChange={update}/><span>I separately consent to sharing my details with Amity University Lucknow for admission follow-up.</span></label><button className="submit" disabled={busy}>{busy?'Submitting…':'Submit enquiry'} <ArrowUpRight size={18}/></button>{message&&<p className="status">{message}</p>}<small className="privacy">Your information is handled according to the privacy notice.</small></form></motion.aside>
    </div>
   </section>
   <section className="stats"><div className="wrap statsgrid"><div><b>40 acres</b><span>Campus landscape</span></div><div><b>17</b><span>Institutions</span></div><div><b>112</b><span>Programmes</span></div><div><b>6,000+</b><span>Students</span></div></div><small>Campus figures are based on information published on Amity University Lucknow's official website.</small></section>
   <section className="keyfacts wrap" aria-label="Verified campus key facts"><div><span>Campus</span><b>Lucknow</b><small>Malhaur, Gomti Nagar Extension</small></div><div><span>Admissions</span><b>2027</b><small>Undergraduate and postgraduate intake</small></div><div><span>Campus view</span><b>40 acres</b><small>Published campus information</small></div><div><span>Guidance</span><b>Free enquiry</b><small>Programme and application support</small></div></section>
   <section id="about" className="section wrap about"><div><span className="eyebrow blue">THE LUCKNOW CAMPUS</span><h2>A place to learn,<br/><i>grow and belong.</i></h2><p>Amity University Lucknow Campus is a constituent unit of Amity University, Uttar Pradesh. The campus brings together academic disciplines, research facilities and student experiences in Lucknow.</p><a className="textlink" href={STEPINSTUDENT_HOME} target="_blank" rel="noreferrer">Get admission information <ArrowUpRight size={17}/></a></div><div className="aboutphoto"><img src={infrastructure} alt="Real infrastructure view of Amity University Lucknow Campus" width="720" height="390" loading="lazy"/><span>AMITY UNIVERSITY · LUCKNOW</span></div></section>
   <section id="programmes" className="section programs"><div className="wrap"><div className="sectiontitle"><span className="eyebrow blue">FIND YOUR DIRECTION</span><h2>Explore academic areas</h2><p>Browse programme categories and verify current course details and eligibility on the official university website.</p></div><div className="programgrid">{programs.map((p,i)=><motion.a whileHover={{y:-6}} className="program" href={p[2]} target="_blank" key={p[0]}><div className="programicon">{[<BookOpen/>,<Building2/>,<GraduationCap/>,<Microscope/>,<Building2/>,<BookOpen/>][i]}</div><span className="programnum">0{i+1}</span><h3>{p[0]}</h3><p>{p[1]}</p><b>View programmes <ArrowUpRight size={16}/></b></motion.a>)}</div></div></section>
   <section id="experience" className="experience"><div className="wrap experiencegrid"><div><span className="eyebrow">CAMPUS EXPERIENCE</span><h2>More than a classroom.</h2><p>Explore learning spaces, research, student activities and campus facilities and request guidance for the 2027 admission process.</p><a className="goldbtn" href="#enquire" onClick={()=>trackEvent('admission_help_click',{location:'campus'})}>View admission guidance <ArrowUpRight size={18}/></a></div><div className="expimage"><img src={campus} alt="Real evening view of Amity University Lucknow Campus" width="720" height="330" loading="lazy"/><div className="expbadge"><ShieldCheck/><span>Learn · Explore · Grow</span></div></div></div></section>
   <section id="faqs" className="faqs wrap"><div className="sectiontitle"><span className="eyebrow blue">ADMISSION QUESTIONS</span><h2>Amity Lucknow admission FAQs</h2></div><div className="faqgrid">{faqs.map(([question,answer])=><article key={question}><h3>{question}</h3><p>{answer}</p></article>)}</div><</section>
   <section className="finalcta"><div className="wrap"><span className="eyebrow">YOUR NEXT STEP</span><h2>Make your next move<br/>with confidence.</h2><a className="goldbtn" href="#enquire" onClick={()=>trackEvent('admission_help_click',{location:'final_cta'})}>Request admission guidance <ArrowUpRight size={18}/></a></div></section>
  </main>
  <footer><div className="wrap footgrid"><div><Brand/><p>StepinStudent admission enquiry page. Not the official Amity University website.</p></div><div><h4>QUICK LINKS</h4><a href={STEPINSTUDENT_HOME}>Visit StepinStudent</a><a href="#programmes">Programme areas</a><a href="#enquire" onClick={()=>trackEvent('admission_help_click',{location:'footer'})}>Admission guidance</a></div><div><h4>AMITY LUCKNOW CAMPUS</h4><p>Malhaur (Near Railway Station),<br/>Post Office: Chinhut,<br/>Lucknow, Uttar Pradesh – 226028</p><p><Phone size={15}/> 7303-789-789</p><p><Mail size={15}/> admissionslko@amity.edu</p></div></div><div className="copyright"><div className="wrap">© 2027 StepinStudent · Independent enquiry and lead-management page <a href={STEPINSTUDENT_HOME}>Visit StepinStudent ↗</a></div></div></footer>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
 </div>
}
export default App;