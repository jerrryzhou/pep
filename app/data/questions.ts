export type PeptideResult = {
  name: string
  tagline: string
  dosage: string
  description: string
  affiliateLink: string
  comparison: Record<string, string>
}

export type ComparisonRow = { label: string; key: string }

export type ResultPage =
  | { category: string; placeholder: true }
  | { category: string; placeholder?: false; comparisonRows: ComparisonRow[]; results: PeptideResult[] }

export type Option = {
  label: string
  description?: string
  nextStepId?: string
  resultPage?: ResultPage
}

export type Step = {
  id: string
  question: string
  options: Option[]
}

export const steps: Step[] = [
  {
    id: 'start',
    question: "What's your situation?",
    options: [
      {
        label: "I'm Fat",
        description: 'Body composition & weight loss',
        resultPage: {
          category: 'Fat Loss',
          comparisonRows: [
            { label: 'Weight Loss', key: 'weightLoss' },
            { label: 'Mechanism', key: 'mechanism' },
            { label: 'FDA Status', key: 'fda' },
            { label: 'Dosing', key: 'dosing' },
            { label: 'Best For', key: 'bestFor' },
          ],
          results: [
            {
              name: 'Retatrutide',
              tagline: 'The most aggressive fat loss compound in development',
              dosage: '2–12mg weekly subcutaneous',
              description:
                'Retatrutide simultaneously activates three receptors (GLP-1, GIP, and glucagon), making it the most potent fat loss compound currently known. Phase 3 trials have recorded body weight reductions of up to 24%, exceeding every approved alternative. It is not yet FDA-approved but is available through research chemical suppliers.',
              affiliateLink: 'https://puritypeptides.is/?sld=jerryzhou15',
              comparison: {
                weightLoss: 'Up to 24%',
                mechanism: 'Triple (GLP-1 + GIP + Glucagon)',
                fda: 'Phase 3 trials',
                dosing: 'Weekly injection',
                bestFor: 'Maximum fat loss',
              },
            },
            {
              name: 'Semaglutide',
              tagline: 'Well-studied, FDA-approved, widely used',
              dosage: '0.25–2.4mg weekly subcutaneous',
              description:
                'Semaglutide is a GLP-1 receptor agonist first developed for type 2 diabetes and later approved for weight management under the brand name Wegovy. It works by slowing gastric emptying and reducing appetite. Clinical trials showed an average reduction of around 15% of body weight, and its long safety record makes it the most trusted option in this category.',
              affiliateLink: 'https://puritypeptides.is/?sld=jerryzhou15',
              comparison: {
                weightLoss: '~15%',
                mechanism: 'GLP-1 agonist',
                fda: 'Approved (Wegovy)',
                dosing: 'Weekly injection',
                bestFor: 'Proven, reliable results',
              },
            },
            {
              name: 'Tirzepatide',
              tagline: 'Dual GLP-1/GIP agonist - outperforms semaglutide in head-to-head trials',
              dosage: '2.5–15mg weekly subcutaneous',
              description:
                'Tirzepatide targets both the GLP-1 and GIP receptors, giving it a dual mechanism that consistently outperforms semaglutide in clinical comparisons. Approved as Mounjaro for diabetes and Zepbound for weight loss, it has shown reductions of up to 22% of body weight. It is currently the strongest FDA-approved option available for fat loss.',
              affiliateLink: 'https://puritypeptides.is/?sld=jerryzhou15',
              comparison: {
                weightLoss: 'Up to 22%',
                mechanism: 'Dual (GLP-1 + GIP)',
                fda: 'Approved (Zepbound)',
                dosing: 'Weekly injection',
                bestFor: 'Best FDA-approved option',
              },
            },
          ],
        },
      },
      {
        label: "I'm Retarded",
        description: 'Focus, memory & cognition',
        resultPage: {
          category: 'Cognitive Performance',
          comparisonRows: [
            { label: 'Primary Benefit', key: 'primaryBenefit' },
            { label: 'Mechanism', key: 'mechanism' },
            { label: 'FDA Status', key: 'fda' },
            { label: 'Dosing', key: 'dosing' },
            { label: 'Best For', key: 'bestFor' },
          ],
          results: [
            {
              name: 'Semax',
              tagline: 'Russian nootropic for focus, memory, and neuroprotection',
              dosage: '100–600mcg intranasal, 1–2x daily',
              description:
                'Semax is a synthetic peptide derived from ACTH, originally developed in Russia as a cognitive enhancer and neuroprotective drug. It works primarily by upregulating brain-derived neurotrophic factor (BDNF) and other neurotrophins, which strengthens synaptic connections and supports memory consolidation. Effects are typically felt within 20–30 minutes of intranasal use and include sharper focus, improved recall, and a clear-headed mental state.',
              affiliateLink: 'https://puritypeptides.is/?sld=jerryzhou15',
              comparison: {
                primaryBenefit: 'Focus, memory, neuroprotection',
                mechanism: 'BDNF upregulation, ACTH analog',
                fda: 'Not approved (research only)',
                dosing: 'Intranasal, 1–2x daily',
                bestFor: 'Cognitive sharpness & brain health',
              },
            },
            {
              name: 'Selank',
              tagline: 'Anxiolytic peptide for stress reduction and mental clarity',
              dosage: '250–500mcg intranasal, 1–2x daily',
              description:
                'Selank is a synthetic heptapeptide developed in Russia with both anxiolytic and nootropic properties. It modulates GABA-A receptors and increases BDNF expression, producing a calming effect without sedation or any risk of dependency. It is commonly used to reduce anxiety, improve focus under stress, and enhance working memory. Unlike benzodiazepines, it carries no withdrawal risk and does not blunt cognitive performance.',
              affiliateLink: 'https://puritypeptides.is/?sld=jerryzhou15',
              comparison: {
                primaryBenefit: 'Anxiety relief, mental clarity',
                mechanism: 'GABA modulation, BDNF upregulation',
                fda: 'Not approved (research only)',
                dosing: 'Intranasal, 1–2x daily',
                bestFor: 'Anxiety & stress-driven brain fog',
              },
            },
          ],
        },
      },
      {
        label: "I'm Injured",
        description: 'Tissue repair & recovery',
        resultPage: {
          category: 'Injury Recovery',
          comparisonRows: [
            { label: 'Primary Benefit', key: 'primaryBenefit' },
            { label: 'Mechanism', key: 'mechanism' },
            { label: 'FDA Status', key: 'fda' },
            { label: 'Dosing', key: 'dosing' },
            { label: 'Best For', key: 'bestFor' },
          ],
          results: [
            {
              name: 'BPC-157',
              tagline: 'Body protection compound for accelerated tissue repair',
              dosage: '250–500mcg subcutaneous or oral, 2x daily',
              description:
                'BPC-157 is a pentadecapeptide derived from a protein found in gastric juice. It has shown a strong ability to accelerate healing across a wide range of tissue types, including tendons, ligaments, muscle, and nerves, by upregulating growth factor receptors and promoting angiogenesis at the injury site. It is one of the most researched healing peptides available and is commonly used both near the injury site via injection and systemically via oral administration.',
              affiliateLink: 'https://puritypeptides.is/?sld=jerryzhou15',
              comparison: {
                primaryBenefit: 'Tendon, muscle & nerve repair',
                mechanism: 'Growth factor upregulation, angiogenesis',
                fda: 'Not approved (research only)',
                dosing: 'Subcutaneous or oral, 2x daily',
                bestFor: 'Targeted injury healing',
              },
            },
            {
              name: 'TB-500',
              tagline: 'Systemic tissue repair and flexibility recovery',
              dosage: '2–2.5mg subcutaneous, 2x weekly',
              description:
                'TB-500 is a synthetic version of Thymosin Beta-4, a naturally occurring peptide found throughout the body. It works by promoting actin regulation and cell migration to sites of damage, enabling faster repair of muscle, connective tissue, and blood vessels. Unlike BPC-157, which works best near the injury site, TB-500 acts systemically, making it well suited for widespread inflammation, slow-healing injuries, or use alongside BPC-157 as a stack.',
              affiliateLink: 'https://puritypeptides.is/?sld=jerryzhou15',
              comparison: {
                primaryBenefit: 'Systemic repair & inflammation',
                mechanism: 'Actin regulation, cell migration',
                fda: 'Not approved (research only)',
                dosing: 'Subcutaneous, 2x weekly',
                bestFor: 'Widespread or chronic injuries',
              },
            },
          ],
        },
      },
      {
        label: "I'm Chopped",
        description: 'Appearance & vitality',
        nextStepId: 'chop_1',
      },
    ],
  },
  {
    id: 'chop_1',
    question: "What's your main concern?",
    options: [
      {
        label: 'Bad hair / skin',
        description: 'Hair growth, skin quality & texture',
        resultPage: {
          category: 'Hair & Skin',
          comparisonRows: [
            { label: 'Primary Benefit', key: 'primaryBenefit' },
            { label: 'Mechanism', key: 'mechanism' },
            { label: 'Administration', key: 'administration' },
            { label: 'FDA Status', key: 'fda' },
            { label: 'Best For', key: 'bestFor' },
          ],
          results: [
            {
              name: 'GHK-Cu',
              tagline: 'Copper peptide for skin rejuvenation and hair restoration',
              dosage: '1–2mg subcutaneous or topical, daily',
              description:
                'GHK-Cu is a naturally occurring copper peptide found in human plasma that declines sharply with age. It stimulates collagen and elastin synthesis, promotes hair follicle growth, and acts as a potent antioxidant and anti-inflammatory agent. It can be administered subcutaneously for systemic effect or applied topically for localized skin improvement, and is one of the best-studied peptides for visible signs of aging.',
              affiliateLink: 'https://puritypeptides.is/?sld=jerryzhou15',
              comparison: {
                primaryBenefit: 'Skin rejuvenation, hair growth',
                mechanism: 'Collagen synthesis, antioxidant',
                administration: 'Subcutaneous or topical',
                fda: 'Not approved (research only)',
                bestFor: 'Aging skin & hair thinning',
              },
            },
            {
              name: 'KPV',
              tagline: 'Anti-inflammatory tripeptide for skin healing',
              dosage: '200–500mcg subcutaneous or oral, 1–2x daily',
              description:
                'KPV is a tripeptide derived from the C-terminal end of alpha-MSH with potent anti-inflammatory properties. It works by directly inhibiting inflammatory signaling pathways in skin cells, making it effective for conditions such as acne, eczema, and psoriasis. It also accelerates wound healing and barrier repair. It is well tolerated, non-hormonal, and can be combined with GHK-Cu for a more comprehensive skin protocol.',
              affiliateLink: 'https://puritypeptides.is/?sld=jerryzhou15',
              comparison: {
                primaryBenefit: 'Skin inflammation & healing',
                mechanism: 'Alpha-MSH derivative, anti-inflammatory',
                administration: 'Subcutaneous or oral',
                fda: 'Not approved (research only)',
                bestFor: 'Acne, eczema & skin repair',
              },
            },
          ],
        },
      },
      {
        label: 'Too pale',
        description: 'Complexion & melanin production',
        resultPage: {
          category: 'Complexion & Tanning',
          comparisonRows: [
            { label: 'Primary Benefit', key: 'primaryBenefit' },
            { label: 'Mechanism', key: 'mechanism' },
            { label: 'FDA Status', key: 'fda' },
            { label: 'Dosing', key: 'dosing' },
            { label: 'Best For', key: 'bestFor' },
          ],
          results: [
            {
              name: 'MT-2',
              tagline: 'Synthetic melanocortin agonist for tanning and pigmentation',
              dosage: '0.5–1mg subcutaneous, daily until desired tan',
              description:
                'Melanotan II is a synthetic analog of alpha-MSH that stimulates melanogenesis, the natural production of melanin in the skin. It produces a deep, even tan without prolonged UV exposure, and significantly boosts the skin\'s response to sunlight, reducing the amount needed to maintain color. Side effects include appetite suppression, increased libido, and temporary facial flushing. A loading phase is typically run over 1–2 weeks followed by a maintenance dose.',
              affiliateLink: 'https://puritypeptides.is/?sld=jerryzhou15',
              comparison: {
                primaryBenefit: 'Skin tanning & pigmentation',
                mechanism: 'Melanocortin receptor agonist',
                fda: 'Not approved (research only)',
                dosing: 'Subcutaneous, daily loading phase',
                bestFor: 'Fast, even tan without UV',
              },
            },
          ],
        },
      },
      {
        label: 'Bloated',
        description: 'Gut health & inflammation',
        resultPage: {
          category: 'Bloating & Gut Health',
          comparisonRows: [
            { label: 'Primary Benefit', key: 'primaryBenefit' },
            { label: 'Mechanism', key: 'mechanism' },
            { label: 'Administration', key: 'administration' },
            { label: 'FDA Status', key: 'fda' },
            { label: 'Best For', key: 'bestFor' },
          ],
          results: [
            {
              name: 'Aqualyx',
              tagline: 'Injectable fat-dissolving solution for localized reduction',
              dosage: 'Administered by a medical professional per session',
              description:
                'Aqualyx is an injectable compound containing deoxycholic acid that dissolves fat cells when injected directly into localized deposits. It is commonly used for areas such as the chin, abdomen, and flanks where bloating or fat accumulation is cosmetically visible. Results are permanent for treated fat cells, though multiple sessions spaced several weeks apart are typically required. It is a clinical procedure and should only be performed by a qualified practitioner.',
              affiliateLink: 'https://puritypeptides.is/?sld=jerryzhou15',
              comparison: {
                primaryBenefit: 'Localized fat dissolution',
                mechanism: 'Deoxycholic acid, lipid membrane disruption',
                administration: 'In-clinic injection only',
                fda: 'Not FDA-approved (CE-marked in Europe)',
                bestFor: 'Stubborn localized fat deposits',
              },
            },
          ],
        },
      },
      {
        label: 'Too skinny',
        description: 'Muscle mass & body composition',
        resultPage: {
          category: 'Muscle & Body Composition',
          comparisonRows: [
            { label: 'Anabolic Rating', key: 'anabolicRating' },
            { label: 'Mechanism', key: 'mechanism' },
            { label: 'FDA Status', key: 'fda' },
            { label: 'Dosing', key: 'dosing' },
            { label: 'Best For', key: 'bestFor' },
          ],
          results: [
            {
              name: 'Testosterone',
              tagline: 'The foundational anabolic hormone for muscle growth',
              dosage: '200–500mg weekly (various esters)',
              description:
                'Testosterone is the primary male sex hormone and the baseline compound for any serious muscle-building protocol. It increases protein synthesis, nitrogen retention, and red blood cell production, producing substantial gains in both muscle mass and strength. It is the most well-understood anabolic compound available and forms the base of virtually every cycle. Side effects are manageable with standard ancillaries such as an aromatase inhibitor.',
              affiliateLink: 'https://puritypeptides.is/?sld=jerryzhou15',
              comparison: {
                anabolicRating: '100 (baseline)',
                mechanism: 'Androgen receptor agonist',
                fda: 'Approved (prescription)',
                dosing: 'Weekly injection',
                bestFor: 'Foundation of any bulk',
              },
            },
            {
              name: 'Trenbolone',
              tagline: 'The most potent anabolic compound available. Not for beginners.',
              dosage: '200–400mg weekly (acetate or enanthate)',
              description:
                'Trenbolone is a veterinary-derived anabolic steroid with an anabolic-to-androgenic ratio roughly five times that of testosterone. It does not aromatize, so it produces no estrogen-related water retention, resulting in lean, dense muscle gains. It dramatically increases nitrogen retention and nutrient efficiency while simultaneously reducing body fat. It carries significant side effects including sleep disruption, cardiovascular strain, and androgenic effects, and is not recommended for first-time users.',
              affiliateLink: 'https://puritypeptides.is/?sld=jerryzhou15',
              comparison: {
                anabolicRating: '500',
                mechanism: 'Androgen receptor agonist, no aromatization',
                fda: 'Not approved for human use',
                dosing: 'Weekly injection',
                bestFor: 'Lean mass & simultaneous fat loss',
              },
            },
            {
              name: 'Anavar',
              tagline: 'Mild oral anabolic for lean gains and strength',
              dosage: '20–80mg daily (oral)',
              description:
                'Oxandrolone, sold under the brand name Anavar, is a mild oral anabolic steroid well known for producing lean, dry muscle gains with relatively low androgenic side effects. It is commonly used during cutting phases to preserve muscle mass in a caloric deficit, and produces noticeable strength increases without significant water retention. It is FDA-approved for muscle wasting conditions, making it one of the better-studied oral anabolic compounds and a reasonable starting point for those new to anabolics.',
              affiliateLink: 'https://puritypeptides.is/?sld=jerryzhou15',
              comparison: {
                anabolicRating: '322–630',
                mechanism: 'Oral androgen receptor agonist',
                fda: 'Approved (prescription, limited)',
                dosing: 'Daily oral',
                bestFor: 'Lean gains with low side effects',
              },
            },
          ],
        },
      },
    ],
  },
]

export const stepsMap: Record<string, Step> = Object.fromEntries(
  steps.map((s) => [s.id, s])
)
