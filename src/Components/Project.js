import React from 'react';
import {Box,Button,Chip,Typography} from '@mui/material';
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import ScrollReveal from './Shared/ScrollReveal';
import {projects} from './content';
import {usePortfolio} from './PortfolioContext';
const englishContent={
1:{description:'An application that helps people quickly find items or equipment they need nearby. It also lets people lend unused equipment temporarily and earn income.',problem:'Find needed equipment quickly near home.',solution:'Connect people looking for equipment with people able to lend it temporarily.',outcome:'Make access to and temporary lending of equipment easier.'},
2:{description:'A supermarket project that showcases the store and enables online sales.',problem:'Showcase the supermarket and offer its products online.',solution:'Create an online storefront for the supermarket.',outcome:'Promote the supermarket and sell its products online.'},
3:{description:'A project for a school to present its organization, simplify student registration, and track results and attendance.',problem:'Present a school and make registration and student tracking easier.',solution:'Build a platform for school information, registration, results, and attendance tracking.',outcome:'Make student registration and tracking easier.'}};
export default function Project(){
 const {t,language}=usePortfolio();
 return <Box component="section" id="projects" sx={{py:{xs:8,md:12}}}>
  <Box sx={{maxWidth:1200,mx:'auto',px:{xs:2,md:4}}}>
   <ScrollReveal><Typography sx={{fontSize:13,color:'#22d3ee',fontWeight:700,mb:1}}>{t.projectEyebrow}</Typography><Typography component="h2" sx={{fontSize:{xs:32,md:46},fontWeight:750,letterSpacing:'-.04em',mb:5}}>{t.projectTitle}</Typography></ScrollReveal>
   <Box sx={{display:'grid',gridTemplateColumns:{xs:'1fr',md:'repeat(2,minmax(0,1fr))'},gap:3}}>
    {projects.map((p,i)=>{
     const live=p.status==='live'&&p.liveUrl;
     const status=p.status==='live'?t.statusLive:p.status==='github'?t.statusGithub:t.statusProgress;
     const content=language==='en'?englishContent[p.id]:p;
     return <ScrollReveal key={p.id} delay={i*.06}><Box component="article" sx={{height:'100%',overflow:'hidden',borderRadius:4,border:'1px solid rgba(148,148,255,.14)',bgcolor:'rgba(16,15,28,.82)',transition:'transform .25s,border-color .25s,box-shadow .25s','&:hover':{transform:'translateY(-5px)',borderColor:'rgba(34,211,238,.45)',boxShadow:'0 24px 70px rgba(0,0,0,.3)'}}}>
      <Box component="img" src={p.image} alt={p.title} loading="lazy" sx={{display:'block',width:'100%',aspectRatio:'16/9',objectFit:'cover',bgcolor:'#151426'}}/>
      <Box sx={{p:{xs:2.5,md:3.5}}}><Chip label={status} size="small" sx={{mb:1.5,color:'#b9c5e8',bgcolor:'rgba(99,102,241,.16)',border:'1px solid rgba(148,148,255,.2)'}}/><Typography component="h3" sx={{fontSize:22,fontWeight:700,mb:1}}>{p.title}</Typography><Typography sx={{color:'text.secondary',lineHeight:1.75}}>{content.description}</Typography>
       <Box sx={{display:'flex',gap:.75,flexWrap:'wrap',mt:2}}>{p.stack.slice(0,5).map(x=><Chip key={x} label={x} size="small" variant="outlined" sx={{borderColor:'rgba(148,148,255,.22)',color:'#aeb3ca'}}/>)}</Box>
       <Box sx={{mt:3,pt:2.5,borderTop:'1px solid rgba(148,148,255,.1)'}}><Typography sx={{fontSize:12,color:'#22d3ee',fontWeight:700,mb:1.5}}>{t.caseStudy}</Typography>{[[t.problem,content.problem],[t.solution,content.solution],[t.technologies,p.stack.slice(0,5).join(' · ')],[t.outcome,content.outcome]].map(([label,value])=><Typography key={label} sx={{fontSize:13,lineHeight:1.65,color:'text.secondary',mb:.7}}><Box component="strong" sx={{color:'#e8e8f4'}}>{label}: </Box>{value}</Typography>)}</Box>
       <Box sx={{display:'flex',gap:1,mt:2,flexWrap:'wrap'}}>{live&&<Button component="a" href={p.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={t.viewLive+': '+p.title} endIcon={<ArrowOutwardIcon/>} variant="contained" sx={{background:'linear-gradient(135deg,#818cf8,#22d3ee)',color:'#08080f',fontWeight:700}}>{t.viewLive}</Button>}{p.repoUrl&&<Button component="a" href={p.repoUrl} target="_blank" rel="noopener noreferrer" aria-label={t.viewCode+': '+p.title} endIcon={<ArrowOutwardIcon/>} variant={live?'outlined':'contained'} sx={live?{borderColor:'rgba(196,201,255,.3)',color:'text.primary'}:{background:'linear-gradient(135deg,#818cf8,#22d3ee)',color:'#08080f',fontWeight:700}}>{t.viewCode}</Button>}</Box>
      </Box></Box></ScrollReveal>
    })}
   </Box>
  </Box>
 </Box>
}