
import React, { useState } from 'react';
import { 
  BookOpen, 
  ExternalLink, 
  Scale, 
  Gavel, 
  FileText, 
  Search, 
  Library, 
  AlertTriangle,
  Copy,
  Check,
  ChevronRight,
  ShieldAlert,
  ListPlus,
  Trash2,
  Anchor,
  Landmark
} from 'lucide-react';
import { GlossaryTerm, Statute, NotifyFn } from '../types';

interface LegalResourcesProps {
  notify?: NotifyFn;
}

// --- LAWFUL ANCHORING PROTOCOL ---
// Definition -> Continuity -> Ethos

const GLOSSARY_DB: GlossaryTerm[] = [
  {
    term: "Ashwander Rules",
    definition: "A set of seven principles set forth by Justice Brandeis in Ashwander v. TVA (1936) governing judicial restraint. The Supreme Court will not decide a constitutional question if a case can be disposed of on some other ground.",
    sovereign_note: "STRATEGY: Do not argue the Constitution first. Argue the statute, the procedure, and the contract. Use Ashwander to force the court to stick to the 'lesser' facts, where they often make errors you can exploit."
  },
  {
    term: "Ministerial Duty",
    definition: "A duty that is absolute, certain, and imperative, involving merely the execution of a specific duty arising from fixed and designated facts. (Black's Law Dictionary).",
    sovereign_note: "CONTINUITY: This concept is codified in administrative law. We do not ask for discretion; we demand the execution of the fixed duty to file."
  },
  {
    term: "Administrative Exhaustion",
    definition: "The requirement that a party must use all available agency appeal procedures before seeking judicial review in court.",
    sovereign_note: "ETHOS: We preserve the record. We do not skip steps. We exhaust every administrative remedy to prove we are not 'frivolous' but procedurally rigorous."
  },
  {
    term: "Person",
    definition: "A legal entity, fiction, or corporation. Often distinguished from 'living man' or 'woman' in sovereign constructs. See 26 USC §7701(a)(1).",
    sovereign_note: "ANCHOR: The statute itself distinguishes between 'natural persons' and 'legal persons'. We merely affirm this statutory distinction."
  },
  {
    term: "Strawman",
    definition: "The artificial legal person created by the state at birth via the Birth Certificate, often denoted by the name in ALL CAPITAL LETTERS.",
    sovereign_note: "REALITY: This entity holds the debts and liabilities, distinct from the living beneficiary. This is trust law, not theory."
  },
  {
    term: "Accepted for Value (A4V)",
    definition: "A commercial process of accepting a presentment (bill/claim) and returning it to the issuer for discharge, rather than dishonoring it.",
    sovereign_note: "COMMERCE: Based on the concept that U.S. citizens are creditors of the bankrupt US Corporation (HJR 192). Silence is dishonor; acceptance is remedy."
  },
  {
    term: "Sui Juris",
    definition: "Of one's own right; possessing full social and civil rights; not under any legal disability, or the power of another, or guardianship.",
    sovereign_note: "STATUS: The claim of a free sovereign inhabitant who has reached the age of majority and mental competence."
  },
  {
    term: "UCC 1-308",
    definition: "Performance or Acceptance under Reservation of Rights. 'A party that with explicit reservation of rights performs... does not thereby prejudice the rights reserved.'",
    sovereign_note: "THE KEY: The 'Golden Key' to interact with the commercial system without waiving common law rights. Formerly UCC 1-207."
  },
  {
    term: "Cestui Que Vie Trust",
    definition: "A trust created when a person is declared 'dead at sea' or lost. In sovereign theory, this trust is created at birth for the strawman.",
    sovereign_note: "ORIGIN: Reclaiming the value of this trust is the goal of status correction. We are the beneficiary returning from sea."
  }
];

const STATUTE_DB: Statute[] = [
  {
    id: 'ashwander-rules',
    title: 'Doctrine of Constitutional Avoidance',
    citation: 'Ashwander v. TVA, 297 U.S. 288 (1936)',
    fullText: `The Court developed, for its own governance in the cases confessedly within its jurisdiction, a series of rules under which it has avoided passing upon a large part of all the constitutional questions pressed upon it for decision.\n\n4. The Court will not pass upon a constitutional question although properly presented by the record, if there is also present some other ground upon which the case may be disposed of.\n\n7. When the validity of an act of the Congress is drawn in question, and even if a serious doubt of constitutionality is raised, it is a cardinal principle that this Court will first ascertain whether a construction of the statute is fairly possible by which the question may be avoided.`,
    riskAnalysis: {
      frictionLevel: 'Low',
      mainstreamView: 'A standard principle of judicial restraint respected by all courts.',
      sovereignView: 'CRITICAL SHIELD. Use Rule 4 to stop courts from dismissing you as a "Constitutional nut". Force them to rule on the contract/statute first.'
    }
  },
  {
    id: 'ucc-1-308',
    title: 'Performance or Acceptance Under Reservation of Rights',
    citation: 'UCC § 1-308',
    fullText: `(a) A party that with explicit reservation of rights performs or promises performance or assents to performance in a manner demanded or offered by the other party does not thereby prejudice the rights reserved. Such words as "without prejudice," "under protest," or the like are sufficient.\n\n(b) Subsection (a) does not apply to an accord and satisfaction.`,
    riskAnalysis: {
      frictionLevel: 'Medium',
      mainstreamView: 'Allows parties to continue performance under a contract while reserving rights to sue later.',
      sovereignView: 'Essential to prevent Joinder. Sign everything with "Without Prejudice".'
    }
  },
  {
    id: 'ucc-3-603',
    title: 'Tender of Payment',
    citation: 'UCC § 3-603',
    fullText: `(a) If tender of payment of an obligation to pay an instrument is made to a person entitled to enforce the instrument... the effect of tender is governed by principles of law applicable to tender of payment under a simple contract.\n\n(b) If tender... is refused, there is discharge, to the extent of the amount of the tender...`,
    riskAnalysis: {
      frictionLevel: 'High',
      mainstreamView: 'Tendering payment stops interest if refused. Does not typically discharge principal debt for primary obligor.',
      sovereignView: 'If you tender an instrument (A4V) and they refuse it, the debt is discharged.'
    }
  },
  {
    id: 'hjr-192',
    title: 'Joint Resolution to Suspend the Gold Standard',
    citation: 'HJR 192 (Public Law 73-10)',
    fullText: `Resolved... That (a) every provision... which purports to give the obligee a right to require payment in gold... is declared to be against public policy... Every obligation... shall be discharged upon payment, dollar for dollar, in any coin or currency which at the time of payment is legal tender...`,
    riskAnalysis: {
      frictionLevel: 'High',
      mainstreamView: 'Repealed/Superseded. Courts dismiss "redemption" theories.',
      sovereignView: 'The basis for "discharge" rather than "payment". Since the state took the gold, they must provide a remedy (credit) to discharge debts.'
    }
  },
  {
    id: 'fdcpa-809',
    title: 'Validation of Debts',
    citation: '15 USC § 1692g',
    fullText: `(a) Notice of debt... (b) Disputed debts... If the consumer notifies the debt collector in writing within the thirty-day period... the debt collector shall cease collection of the debt... until the debt collector obtains verification of the debt...`,
    riskAnalysis: {
      frictionLevel: 'Low',
      mainstreamView: 'Standard consumer protection. Collectors must validate.',
      sovereignView: 'Use this to demand the "original wet-ink contract". If they lack it, they cannot collect.'
    }
  }
];

const ECONOMICS_TABLE = [
  { claim: "Futures are Pooled", anchor: "Social Security Act § 201", strategy: "Keep at program level; use actuarial references." },
  { claim: "Securitization Exists", anchor: "31 U.S.C. § 3123; Treasury Mechanics", strategy: "Describe obligations, coupons, and servicing sources." },
  { claim: "Fed Monetizes Debt", anchor: "Open Market Operations", strategy: "Explain liquidity support without implying private bonds at birth." },
  { claim: "Identity Marks Entry", anchor: "State Vital Records Statutes", strategy: "Emphasize evidentiary nature, not negotiable instrument status." }
];

const LegalResources: React.FC<LegalResourcesProps> = ({ notify }) => {
  const [activeTab, setActiveTab] = useState<'statutes' | 'glossary' | 'citations' | 'economics' | 'library'>('statutes');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatute, setSelectedStatute] = useState<Statute>(STATUTE_DB[0]);
  const [citationList, setCitationList] = useState<string[]>([]);

  const filteredTerms = GLOSSARY_DB.filter(t => 
    t.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.definition.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredStatutes = STATUTE_DB.filter(s => 
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.citation.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    notify?.('success', `${label} copied to clipboard.`);
  };

  const addToCitationList = (text: string) => {
    if (!citationList.includes(text)) {
      setCitationList([...citationList, text]);
      notify?.('success', 'Added to Citation Builder.');
    }
  };

  const removeFromCitationList = (index: number) => {
    const newList = [...citationList];
    newList.splice(index, 1);
    setCitationList(newList);
  };

  const copyAllCitations = () => {
    const text = citationList.join('\n\n');
    navigator.clipboard.writeText(text);
    notify?.('success', 'Full citation list copied.');
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
       <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
              <Anchor className="w-6 h-6 text-indigo-500" />
              Sovereign Doctrine Library
            </h2>
            <p className="text-slate-400">
              Lawful Anchoring Protocol: Definition &#8594; Continuity &#8594; Ethos.
            </p>
          </div>
          <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800 overflow-x-auto">
             <button 
               onClick={() => setActiveTab('statutes')}
               className={`px-4 py-2 rounded text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'statutes' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
             >
               <Scale className="w-4 h-4" /> Statutes
             </button>
             <button 
               onClick={() => setActiveTab('glossary')}
               className={`px-4 py-2 rounded text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'glossary' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
             >
               <BookOpen className="w-4 h-4" /> Glossary
             </button>
             <button 
               onClick={() => setActiveTab('economics')}
               className={`px-4 py-2 rounded text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'economics' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
             >
               <Landmark className="w-4 h-4" /> Sovereign Economics
             </button>
             <button 
               onClick={() => setActiveTab('citations')}
               className={`px-4 py-2 rounded text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'citations' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
             >
               <ListPlus className="w-4 h-4" /> Citation Builder
               {citationList.length > 0 && <span className="bg-indigo-400 text-indigo-950 text-[10px] px-1.5 rounded-full ml-1">{citationList.length}</span>}
             </button>
             <button 
               onClick={() => setActiveTab('library')}
               className={`px-4 py-2 rounded text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap ${activeTab === 'library' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
             >
               <Library className="w-4 h-4" /> Links
             </button>
          </div>
       </div>

       {/* --- CITATION BUILDER --- */}
       {activeTab === 'citations' && (
         <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 flex flex-col p-6 animate-in fade-in">
            <div className="flex justify-between items-center mb-6">
               <h3 className="text-lg font-bold text-white flex items-center gap-2">
                 <ListPlus className="w-5 h-5 text-indigo-500" /> Constructed Reference List
               </h3>
               <div className="flex gap-2">
                 <button 
                   onClick={() => setCitationList([])}
                   className="text-xs text-red-400 hover:text-red-300 px-3 py-1.5 rounded border border-red-500/20 hover:bg-red-500/10"
                 >
                   Clear All
                 </button>
                 <button 
                   onClick={copyAllCitations}
                   disabled={citationList.length === 0}
                   className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-1.5 rounded font-medium disabled:opacity-50 flex items-center gap-2"
                 >
                   <Copy className="w-3 h-3" /> Copy All
                 </button>
               </div>
            </div>

            {citationList.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-800 rounded-lg">
                 <BookOpen className="w-12 h-12 mb-3 opacity-20" />
                 <p>Go to Statutes or Glossary to add citations here.</p>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto space-y-3">
                 {citationList.map((cite, idx) => (
                   <div key={idx} className="bg-slate-950 p-4 rounded border border-slate-800 relative group">
                      <button 
                        onClick={() => removeFromCitationList(idx)}
                        className="absolute top-2 right-2 p-1.5 text-slate-600 hover:text-red-400 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <pre className="font-serif text-sm text-slate-300 whitespace-pre-wrap">{cite}</pre>
                   </div>
                 ))}
              </div>
            )}
         </div>
       )}

       {/* --- ECONOMICS THESIS --- */}
       {activeTab === 'economics' && (
         <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 flex flex-col p-6 animate-in slide-in-from-right-4 duration-300">
            <div className="mb-6">
               <h3 className="text-xl font-bold text-white mb-2">Lawful Linkage: Identity & Securitization</h3>
               <p className="text-slate-400 text-sm leading-relaxed max-w-3xl">
                 Population-level futures (taxes) are forecast, pooled in statutory trust funds, and converted into Treasury obligations. Identity registration marks entry into this administrative ledger. This thesis is grounded in statute to remain rebuttable resilient.
               </p>
            </div>

            <div className="overflow-x-auto">
               <table className="w-full text-sm text-left">
                  <thead className="bg-slate-950 text-slate-400 uppercase text-xs">
                     <tr>
                        <th className="px-6 py-3 rounded-tl-lg">Claim</th>
                        <th className="px-6 py-3">Lawful Anchor</th>
                        <th className="px-6 py-3 rounded-tr-lg">Resilience Strategy</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                     {ECONOMICS_TABLE.map((row, i) => (
                        <tr key={i} className="hover:bg-slate-800/50 transition-colors">
                           <td className="px-6 py-4 font-bold text-slate-200">{row.claim}</td>
                           <td className="px-6 py-4 text-indigo-400 font-mono text-xs">{row.anchor}</td>
                           <td className="px-6 py-4 text-slate-400">{row.strategy}</td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="bg-slate-950 p-5 rounded-lg border border-slate-800">
                  <h4 className="text-sm font-bold text-emerald-400 uppercase mb-2">Identity & Enumeration</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                     Birth registration creates the state identity record. SSN issuance establishes the federal identity line for obligations and entitlements. These artifacts are evidentiary records, not tradable securities in themselves.
                  </p>
               </div>
               <div className="bg-slate-950 p-5 rounded-lg border border-slate-800">
                  <h4 className="text-sm font-bold text-amber-400 uppercase mb-2">Pooling & Discharge</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                     Contributions are aggregated at the program level (Social Security). Obligations are extinguished by lawful payment and remittance, leading to settlement and legal discharge (Flora v. United States).
                  </p>
               </div>
            </div>
         </div>
       )}

       {/* --- STATUTE VIEWER --- */}
       {activeTab === 'statutes' && (
         <div className="flex-1 flex flex-col lg:flex-row gap-6 h-full min-h-[500px]">
           {/* Sidebar List */}
           <div className="w-full lg:w-1/3 bg-slate-900 rounded-xl border border-slate-800 flex flex-col overflow-hidden">
             <div className="p-4 border-b border-slate-800 bg-slate-950/50">
               <div className="relative">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Search Codes (UCC, USC)..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-slate-200 focus:border-indigo-500 focus:outline-none text-sm"
                  />
               </div>
             </div>
             <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {filteredStatutes.map(statute => (
                  <button
                    key={statute.id}
                    onClick={() => setSelectedStatute(statute)}
                    className={`w-full text-left p-3 rounded-lg text-sm transition-colors flex items-center justify-between group ${selectedStatute.id === statute.id ? 'bg-indigo-600/20 border border-indigo-500/50 text-indigo-200' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
                  >
                    <div>
                      <div className="font-bold">{statute.citation}</div>
                      <div className="text-xs opacity-70 truncate max-w-[200px]">{statute.title}</div>
                    </div>
                    {selectedStatute.id === statute.id && <ChevronRight className="w-4 h-4" />}
                  </button>
                ))}
             </div>
           </div>

           {/* Detail View */}
           <div className="flex-1 bg-slate-100 text-slate-900 rounded-xl overflow-hidden flex flex-col shadow-2xl relative">
              <div className="p-6 border-b border-slate-300 bg-slate-200 flex items-start justify-between">
                 <div>
                   <h2 className="text-2xl font-serif font-bold text-slate-900 mb-1">{selectedStatute.citation}</h2>
                   <p className="text-sm text-slate-600 font-medium">{selectedStatute.title}</p>
                 </div>
                 <div className="flex gap-2">
                   <button 
                     onClick={() => addToCitationList(`[${selectedStatute.citation}] ${selectedStatute.fullText}`)}
                     className="px-3 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 rounded text-xs font-semibold flex items-center gap-2 transition-colors"
                   >
                     <ListPlus className="w-3 h-3" /> Add to List
                   </button>
                   <button 
                     onClick={() => copyToClipboard(selectedStatute.fullText, 'Full text')}
                     className="px-3 py-1.5 bg-indigo-600 text-white hover:bg-indigo-500 rounded text-xs font-semibold flex items-center gap-2 transition-colors"
                   >
                     <FileText className="w-3 h-3" /> Copy Text
                   </button>
                 </div>
              </div>

              <div className="flex-1 overflow-y-auto p-8 font-serif text-lg leading-relaxed whitespace-pre-wrap">
                 {selectedStatute.fullText}
              </div>

              {/* Risk Mapper Overlay */}
              <div className="p-6 bg-slate-50 border-t border-slate-300">
                 <div className="flex items-center gap-2 mb-4">
                   <ShieldAlert className="w-5 h-5 text-slate-700" />
                   <h3 className="font-bold text-slate-700 uppercase tracking-wide text-sm">Lawful Anchoring Protocol</h3>
                 </div>
                 
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Friction Level */}
                    <div className={`p-4 rounded border flex flex-col items-center justify-center text-center
                      ${selectedStatute.riskAnalysis.frictionLevel === 'High' ? 'bg-red-100 border-red-300 text-red-800' : 
                        selectedStatute.riskAnalysis.frictionLevel === 'Medium' ? 'bg-amber-100 border-amber-300 text-amber-800' : 
                        'bg-emerald-100 border-emerald-300 text-emerald-800'}
                    `}>
                       <span className="text-xs uppercase font-bold mb-1">Friction Level</span>
                       <span className="text-xl font-bold">{selectedStatute.riskAnalysis.frictionLevel}</span>
                    </div>

                    {/* Mainstream View */}
                    <div className="p-4 bg-white border border-slate-200 rounded text-sm text-slate-600">
                       <span className="text-xs font-bold text-slate-400 uppercase block mb-2">Institutional Stance</span>
                       {selectedStatute.riskAnalysis.mainstreamView}
                    </div>

                    {/* Sovereign View */}
                    <div className="p-4 bg-indigo-50 border border-indigo-200 rounded text-sm text-indigo-900">
                       <span className="text-xs font-bold text-indigo-400 uppercase block mb-2">Lawful Continuity</span>
                       {selectedStatute.riskAnalysis.sovereignView}
                    </div>
                 </div>
              </div>
           </div>
         </div>
       )}

       {/* --- GLOSSARY --- */}
       {activeTab === 'glossary' && (
         <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 flex flex-col overflow-hidden animate-in slide-in-from-right-4 duration-300">
            <div className="p-4 border-b border-slate-800 bg-slate-950/50">
               <div className="relative max-w-lg">
                  <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Search the Obscured Knowledge base..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-slate-200 focus:border-indigo-500 focus:outline-none"
                  />
               </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {filteredTerms.length === 0 ? (
                 <div className="text-center text-slate-500 py-12">
                    <p>No terms found matching "{searchTerm}"</p>
                 </div>
              ) : (
                filteredTerms.map((item, idx) => (
                  <div key={idx} className="p-4 bg-slate-950 rounded-lg border border-slate-800 hover:border-indigo-500/30 transition-colors group relative">
                    <div className="flex items-center justify-between mb-2">
                       <h3 className="text-lg font-bold text-indigo-400">{item.term}</h3>
                       <div className="flex gap-2">
                         <button 
                           onClick={() => addToCitationList(`${item.term}: ${item.definition}`)}
                           className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-800 rounded text-slate-500 transition-opacity"
                           title="Add to List"
                         >
                           <ListPlus className="w-3 h-3" />
                         </button>
                         <button 
                           onClick={() => copyToClipboard(item.definition, 'Definition')}
                           className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-800 rounded text-slate-500 transition-opacity"
                           title="Copy Definition"
                         >
                           <Copy className="w-3 h-3" />
                         </button>
                       </div>
                    </div>
                    <p className="text-slate-300 text-sm mb-3">
                      <span className="text-slate-500 font-bold mr-2">DEFINITION:</span>
                      {item.definition}
                    </p>
                    {item.sovereign_note && (
                       <div className="mt-2 p-2 bg-amber-500/5 border-l-2 border-amber-500 text-xs text-amber-500/80 italic">
                          <span className="font-bold not-italic mr-1">PROTOCOL:</span>
                          {item.sovereign_note}
                       </div>
                    )}
                  </div>
                ))
              )}
            </div>
         </div>
       )}

       {/* --- EXTERNAL LINKS --- */}
       {activeTab === 'library' && (
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
            <ResourceCard 
              title="Uniform Commercial Code"
              icon={<Scale className="w-6 h-6 text-amber-500" />}
              items={[
                { label: "UCC 1-308: Reservation of Rights", link: "https://www.law.cornell.edu/ucc/1/1-308" },
                { label: "UCC 3-603: Tender of Payment", link: "https://www.law.cornell.edu/ucc/3/3-603" },
                { label: "UCC 9-109: Scope of Article 9", link: "https://www.law.cornell.edu/ucc/9/9-109" }
              ]}
            />
            <ResourceCard 
              title="Consumer Protection"
              icon={<Gavel className="w-6 h-6 text-indigo-500" />}
              items={[
                { label: "FDCPA (15 USC 1692)", link: "https://www.ftc.gov/legal-library/browse/rules/fair-debt-collection-practices-act-text" },
                { label: "FCRA (15 USC 1681)", link: "https://www.ftc.gov/legal-library/browse/statutes/fair-credit-reporting-act" },
                { label: "TILA (15 USC 1601)", link: "https://www.fdic.gov/regulations/laws/rules/6500-200.html" }
              ]}
            />
             <ResourceCard 
              title="Maxims of Law"
              icon={<BookOpen className="w-6 h-6 text-emerald-500" />}
              items={[
                { label: "Commerce & Truth", link: "#" },
                { label: "Unrebutted Affidavit", link: "#" },
                { label: "Notice to Agent is Notice to Principal", link: "#" }
              ]}
            />
         </div>
       )}
    </div>
  );
};

const ResourceCard: React.FC<{title: string, icon: React.ReactNode, items: {label: string, link: string}[]}> = ({title, icon, items}) => (
  <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
     <div className="flex items-center gap-3 mb-4">
        {icon}
        <h3 className="font-bold text-slate-200">{title}</h3>
     </div>
     <ul className="space-y-3">
       {items.map((item, i) => (
         <li key={i}>
           <a href={item.link} target="_blank" rel="noreferrer" className="text-sm text-slate-400 hover:text-cyan-400 flex items-center justify-between group">
             {item.label}
             <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
           </a>
         </li>
       ))}
     </ul>
  </div>
);

export default LegalResources;
