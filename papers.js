// The digest is editorial. Each entry links to its sources and a separate teaching model.
const issues=[
{
 id:'attention',field:'Artificial intelligence',color:'#9cbcff',years:'2017 — 2025',
 title:'How does a machine know which words matter?',
 deck:'“We sat on the bank and watched the river rise.” You knew which kind of bank I meant before you finished the sentence. What could a machine do with that last clue?',
 bridge:'The first paper gives words a way to exchange information. The second asks a different question. Once a message arrives, how much of it should pass through?',
 papers:[
 {
  year:2017,name:'Attention Is All You Need',by:'Ashish Vaswani et al.',source:'NeurIPS · Architecture study',url:'https://arxiv.org/abs/1706.03762',
  heading:'Let words look sideways.',
  idea:'Imagine every word holding a question and a label. A word compares its question with the other labels, gives each a share of its attention, then collects a weighted mix of their messages. The model learns those questions, labels and messages from examples. Researchers call them queries, keys and values.',
  result:'The team built a translation system around this operation, called attention. Several groups of calculations, called heads, run in parallel and can pick up different relationships. Their Transformer beat earlier published systems on the English-to-German benchmark they tested.',
  example:'Give “river” a weight of 0.8 and “loan” a weight of 0.2. If their messages along one imaginary direction are +1 and −1, the mix is 0.8 minus 0.2, or +0.6. A result above zero points toward the river in this example.',
  use:'In a search tool for nursing notes, test whether nearby words help distinguish “discharge from hospital” from “wound discharge”. Try sentences where the clue comes much later.',
  limit:'The researchers tested translation. A single attention weight cannot explain why a whole model made a decision, and this example uses invented numbers.'
 },
 {
  year:2025,name:'Gated Attention for Large Language Models: Non-linearity, Sparsity, and Attention-Sink-Free',by:'Zihan Qiu et al.',source:'Model experiments · arXiv',url:'https://arxiv.org/abs/2505.06708',
  heading:'Give each head a volume control.',
  idea:'Even when none of the available words helps much, the usual attention weights still have to add up to one. Qiu and colleagues added a learned gate after the mix. It looks at the current query and can turn a head’s contribution down close to zero.',
  result:'The researchers compared more than 30 variants. In their tests, gating after attention improved performance on longer inputs and reduced a habit of assigning a large share of attention to the first token, even when it carried little information.',
  example:'Keep the +0.6 mix from above. A gate set to 0.25 sends just +0.15 onward. The two words still have an 80/20 split. Only the strength of the outgoing message has changed.',
  use:'When evaluating a long-document assistant, move an irrelevant preamble around and check whether the answer stays stable. Compare gated and ungated models on the same questions.',
  limit:'The gate is learned during training. It does not tell you whether a statement is true. Performance on longer test sequences leaves open how well this works on your own documents.'
 }],
 lab:'Attention mixer',prompt:'Change the context, then turn down the message.',controls:[['Weight on “river”',0,100,80,'%'],['Gate open',0,100,25,'%']],
 instructions:'River sends +1 and loan sends −1. The two weights add up to 100%. Try closing the gate while leaving the weights untouched.',
 note:'One invented head, one direction and two clues. A real model learns many dimensions and gates.'
},
{
 id:'ward',field:'Clinical care',color:'#ff9975',years:'2001 — 2025',
 title:'What does a ward know before an alarm sounds?',
 deck:'At handover, one patient has a long series of extra observations. The latest numbers look ordinary. Could the fact that someone kept checking be a signal in itself?',
 bridge:'The first study asks whether a score identifies higher risk. The second asks what happens when clinical teams can see a warning informed by how nurses work. These are different questions, studied in different hospitals.',
 papers:[
 {
  year:2001,name:'Validation of a modified Early Warning Score in medical admissions',by:'C. P. Subbe et al.',source:'QJM · Prospective cohort',url:'https://pubmed.ncbi.nlm.nih.gov/11588210/',
  heading:'A shared language for concern.',
  idea:'A Modified Early Warning Score (MEWS) combines several bedside observations into one number. The idea is that several small changes together can look more concerning than any one reading in isolation.',
  result:'Researchers followed 709 emergency medical admissions at one hospital. In that group, people with scores of five or more had higher odds of death and intensive care admission. The estimated odds ratio for death was 5.4, with a 95% confidence interval from 2.8 to 10.7.',
  example:'What do odds mean? In an imaginary group where 1 in 10 people experiences an event, the odds are 1 to 9. Double the odds to 2 to 9 and the probability becomes 2 in 11, about 18%. Odds and probability change differently.',
  use:'In a teaching exercise, compare simulated handovers with and without a shared score. Check whether participants notice a trend and describe what else they need to know.',
  limit:'This was an observational study. The association cannot tell us how many deaths a score would prevent. Its threshold is a study detail, never a substitute for local clinical protocols.'
 },
 {
  year:2025,name:'Real-time surveillance system for patient deterioration: a pragmatic cluster-randomized controlled trial',by:'Sarah C. Rossetti et al.',source:'Nature Medicine · Cluster trial',url:'https://www.nature.com/articles/s41591-025-03609-7',
  heading:'The pattern of checking matters.',
  idea:'CONCERN uses patterns in nurses’ electronic documentation to estimate when a patient may deteriorate. The team tested the effect of showing that estimate to care teams. They randomly assigned whole units to the intervention or usual care.',
  result:'Across 74 units in two health systems and 60,893 hospital encounters, the intervention group had a lower rate of death at a given time among people still at risk (adjusted hazard ratio 0.64). The corresponding rate of unexpected intensive care transfer was higher (1.25).',
  example:'Imagine two wards with the same latest observations. One documents extra checks whenever staff become concerned. The other enters a batch of notes at shift change. A system reading timestamps could interpret these very different routines as a difference in patient risk.',
  use:'Before testing a similar approach in a new hospital, map who records what and when. Then audit missed events, false alarms and the time staff spend responding, alongside patient outcomes.',
  limit:'These ratios do not give the number of lives saved per 100 admissions. The trial did not compare CONCERN directly with MEWS. An April 2026 correction revised the analyses for length of stay and readmission.',
  correction:'https://doi.org/10.1038/s41591-026-04382-x'
 }],
 lab:'The alert paradox',prompt:'See why a good detector can still overwhelm a ward.',controls:[['Cases per 1,000',10,500,50,''],['False alarm rate',0,30,10,'%']],
 instructions:'An imaginary detector catches 80% of cases. The false alarm rate applies only to people without the event. Lower the case count and watch the mix of alerts.',
 note:'Hypothetical counts rounded to whole people. These are neither trial results nor a clinical decision tool.'
},
{
 id:'risk',field:'Quantitative finance',color:'#c2f57c',years:'1952 — 2026',
 title:'When do two trades behave like one?',
 deck:'You split your money evenly between two strategies. On Monday both lose money. On Tuesday they do it again. How much protection did that second strategy buy you?',
 bridge:'Markowitz shows why the way investments move together matters. The newer paper asks how much faith to put in a precise allocation when even the estimates going into it can change.',
 papers:[
 {
  year:1952,name:'Portfolio Selection',by:'Harry Markowitz',source:'The Journal of Finance · Theory',url:'https://doi.org/10.1111/j.1540-6261.1952.tb01525.x',
  heading:'Count shared movements.',
  idea:'Volatility describes how widely returns swing around their average. Correlation describes how closely the swings line up. Combining two investments that rarely move together can smooth the ride, even if both are volatile on their own.',
  result:'Markowitz described how to find portfolios that give the lowest variance for a chosen expected return. Variance is volatility squared. The best trade-offs between these two estimates form what is now called the efficient frontier.',
  example:'Suppose both strategies have 20% annual volatility. Put half in each. If they move perfectly together, the mix still has 20% volatility. If their correlation is zero, the same calculation gives about 14.1%.',
  use:'When adding a strategy to a backtest, line up its returns with the existing strategy by date. Compare their movements during the worst weeks as well as across the full sample.',
  limit:'A correlation estimated from past returns can change. Volatility treats upside and downside moves alike and does not describe every kind of loss.'
 },
 {
  year:2026,name:'From Efficient Frontier to Fragile Frontier: A Global Sensitivity Analysis of Markowitz Portfolios',by:'Stefano Pellegrino, Giulia Vannucci & Roberta Siciliano',source:'arXiv · Preprint',url:'https://arxiv.org/abs/2608.03518',
  heading:'Nudge the assumptions.',
  idea:'A computer can give a very precise answer to an uncertain question. The researchers changed several inputs and rules together, then measured which changes explained most of the variation in the resulting portfolios.',
  result:'In their baseline study of exchange-traded funds, a penalty that discourages large weights mattered most at lower return targets. At ambitious targets, the cap on any single holding and small changes in expected returns became increasingly important.',
  example:'Imagine two funds with expected returns of 4% and 8%. To target exactly 7%, you need 75% in the second. Revise its estimate down to 7.5% and the required share rises to about 86%. An 80% cap now makes that target impossible.',
  use:'Build a sensitivity report alongside a backtest. Vary return estimates and holding limits, rerun the allocation and record how often the target becomes impossible or the largest holding changes.',
  limit:'This is a preprint. The ranking of inputs depends on the funds, constraints and ranges tested. The two-fund example is illustrative and does not reproduce the authors’ study.'
 }],
 lab:'Correlation bench',prompt:'Split a portfolio and test what happens when trades move together.',controls:[['Weight in strategy A',0,100,50,'%'],['Correlation',-100,100,0,'ρ']],
 instructions:'Each strategy has 20% annual volatility. Move correlation toward +1, then change the split. The curve shows volatility at every possible allocation.',
 note:'The model assumes fixed volatility and correlation, with no costs or leverage. Educational illustration only.'
}
];
