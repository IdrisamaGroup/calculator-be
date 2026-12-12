'use strict';
const tools=[
['Percentage','Hoeveel is een percentage van een bedrag?',['Bedrag','Percentage'],[100,21],(a,b)=>a*b/100],
['Procentuele verandering','Stijging of daling in procent',['Oude waarde','Nieuwe waarde'],[100,120],(a,b)=>a!==0?(b/a-1)*100:NaN,'%'],
['BTW inclusief','Bedrag inclusief gekozen btw-tarief',['Bedrag exclusief btw (€)','BTW (%)'],[100,21],(a,b)=>a*(1+b/100),'€'],
['BTW exclusief','Bedrag zonder gekozen btw-tarief',['Bedrag inclusief btw (€)','BTW (%)'],[121,21],(a,b)=>b>=0?a/(1+b/100):NaN,'€'],
['Hypotheek','Maandelijkse aflossing, exclusief bijkomende kosten',['Lening (€)','Jaarlijkse rente (%)','Looptijd (jaar)'],[250000,3.5,25],(a,b,c)=>{let r=b/1200,n=c*12;return a>=0&&b>=0&&n>0?(r===0?a/n:a*r/(-Math.expm1(-n*Math.log1p(r)))):NaN},'€/maand'],
['Samengestelde interest','Jaarlijkse kapitalisatie',['Startkapitaal (€)','Rente (%)','Jaren'],[10000,4,10],(a,b,c)=>a*(1+b/100)**c,'€'],
['Korting','Prijs na korting',['Prijs (€)','Korting (%)'],[100,20],(a,b)=>b>=0&&b<=100?a*(1-b/100):NaN,'€'],
['Prijs per kilogram','Vergelijk verpakkingen',['Prijs (€)','Gewicht (gram)'],[3.5,500],(a,b)=>b>0?a*1000/b:NaN,'€/kg'],
['Elektrische auto','Kosten van een laadbeurt',['Energie (kWh)','Prijs per kWh (€)'],[85,.25],(a,b)=>a*b,'€'],
['Brandstofkosten','Kosten van een rit',['Afstand (km)','Verbruik (l/100 km)','Prijs per liter (€)'],[100,6,1.7],(a,b,c)=>a*b*c/100,'€'],
['Elektriciteitsverbruik','Kosten per jaar',['Vermogen (watt)','Uren per dag','Prijs per kWh (€)'],[100,5,.3],(a,b,c)=>a*b*c*365/1000,'€/jaar'],
['BMI','Indicatieve BMI voor volwassenen',['Gewicht (kg)','Lengte (cm)'],[80,180],(a,b)=>b>0&&a>0?a/(b/100)**2:NaN],
['Oppervlakte','Rechthoekige ruimte',['Lengte (m)','Breedte (m)'],[5,4],(a,b)=>a*b,'m²'],
['Volume','Rechthoekig volume',['Lengte (m)','Breedte (m)','Hoogte (m)'],[5,4,2],(a,b,c)=>a*b*c,'m³'],
['Uurloon','Bruto uurloon op basis van maandloon',['Maandloon (€)','Werkuren per week'],[3000,38],(a,b)=>b>0?a*12/(52*b):NaN,'€/uur'],
['Loonindexering','Simulatie met zelfgekozen indexpercentage',['Brutoloon (€)','Index (%)'],[3000,2],(a,b)=>a*(1+b/100),'€'],
['Snelheid','Gemiddelde snelheid',['Afstand (km)','Tijd (uur)'],[100,2],(a,b)=>b>0?a/b:NaN,'km/u'],
['Verhouding','Bereken een evenredige waarde',['A','B','C'],[2,4,6],(a,b,c)=>a!==0?b*c/a:NaN],
['Celsius naar Fahrenheit','Temperatuur omrekenen',['Celsius'],[20],a=>a*9/5+32,'°F'],
['Fahrenheit naar Celsius','Temperatuur omrekenen',['Fahrenheit'],[68],a=>(a-32)*5/9,'°C']];
const root=document.querySelector('#tools');const search=document.querySelector('#search');const fmt=new Intl.NumberFormat('nl-BE',{maximumFractionDigits:2});function render(){root.replaceChildren();for(const [name,desc,labels,defaults,calc,unit=''] of tools){if(!(name+' '+desc).toLowerCase().includes(search.value.toLowerCase()))continue;const card=document.createElement('article');const h=document.createElement('h2');h.textContent=name;card.append(h);const p=document.createElement('p');p.textContent=desc;card.append(p);const inputs=labels.map((label,i)=>{const l=document.createElement('label');l.textContent=label+' ';const input=document.createElement('input');input.type='number';input.step='any';input.value=defaults[i];l.append(input);card.append(l);return input});const out=document.createElement('output');out.setAttribute('aria-live','polite');function calculate(){const a=inputs.map(i=>i.valueAsNumber);const result=calc(...a);out.textContent=a.every(Number.isFinite)&&Number.isFinite(result)?fmt.format(result)+' '+unit:'Controleer de invoer.'}const btn=document.createElement('button');btn.textContent='Bereken';btn.onclick=calculate;card.append(btn,out);inputs.forEach(i=>i.addEventListener('input',calculate));calculate();root.append(card)}}search.addEventListener('input',render);render();