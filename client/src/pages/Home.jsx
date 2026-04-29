import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import SectionPanel from '../components/SectionPanel'
import ContactForm from '../components/ContactForm'
import img1 from '../assets/img1.b64?raw'
import img2 from '../assets/img2.b64?raw'
import img3 from '../assets/img3.b64?raw'

const P1 = `data:image/jpeg;base64,${img1}`
const P2 = `data:image/jpeg;base64,${img2}`
const P3 = `data:image/jpeg;base64,${img3}`

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }
const FadeSection = ({ children, delay = 0 }) => (
  <motion.div variants={fadeUp} initial="hidden" whileInView="visible"
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay }}>
    {children}
  </motion.div>
)

// ── PANEL CONTENT ─────────────────────────────────────────────

const PanelBody = ({ title, meta, children }) => (
  <div>
    <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--navy)', marginBottom: 12, lineHeight: 1.25 }}>{title}</div>
    {meta && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--navy-mid)', marginBottom: 16, lineHeight: 1.6 }}>{meta}</div>}
    <div style={{ fontSize: 16, color: 'var(--text-body)', lineHeight: 1.95 }}>{children}</div>
  </div>
)

const Pills = ({ items }) => (
  <div className="pills" style={{ marginTop: 16 }}>
    {items.map(i => <span key={i} className="pill">{i}</span>)}
  </div>
)

// ── DATA ──────────────────────────────────────────────────────

const researchItems = [
  {
    id: 'r1', tag: 'Cryptography', label: 'Post-Quantum Cryptography & Quantum-Resilient Security',
    content: <PanelBody title="Post-Quantum Cryptography & Quantum-Resilient Security">
      I design cryptographic primitives — hash functions, key encapsulation mechanisms, and digital signature schemes — whose security is grounded in the hardness of lattice problems such as Learning With Errors (LWE), Ring-LWE, and the Short Integer Solution (SIS) problem. These constructions are provably resistant to quantum polynomial-time algorithms, including Shor's algorithm for integer factorisation and Grover's algorithm for symmetric key search. My goal is to contribute to the post-NIST PQC standardisation landscape with novel, efficient, and formally verified constructions that replace current RSA and ECC-based infrastructure. Particular attention is paid to worst-case to average-case hardness reductions, ensuring any break of the scheme implies a break of the underlying hard mathematical problem.
    </PanelBody>
  },
  {
    id: 'r2', tag: 'Hybrid AI', label: 'Hybrid Quantum-Classical AI for Probabilistic Models',
    content: <PanelBody title="Hybrid Quantum-Classical AI for Probabilistic Models">
      I investigate how quantum-enhanced sampling and variational quantum circuits can augment classical probabilistic inference engines. By embedding quantum subroutines into Bayesian frameworks, variational autoencoders, and probabilistic graphical models, I seek to achieve more expressive and computationally efficient inference — particularly for high-dimensional latent variable models where classical MCMC methods face fundamental mixing bottlenecks. This research explores the boundaries of quantum advantage in machine learning workloads, identifying problem classes where quantum subroutines provide provable speedup, and designing hybrid architectures practical on near-term quantum hardware with limited qubit counts and gate fidelity.
    </PanelBody>
  },
  {
    id: 'r3', tag: 'Trustworthy AI', label: 'Quantum Secure & Trustworthy AI Systems',
    content: <PanelBody title="Quantum Secure & Trustworthy AI Systems">
      Modern AI systems are deployed in adversarial environments without adequate cryptographic guarantees. I study how post-quantum primitives can be embedded into AI pipelines to provide model authentication, tamper-evident inference, watermarking of model weights, and verifiable computation of ML predictions. The objective is to produce AI systems that are not only statistically accurate but cryptographically auditable and secure against both classical and quantum adversaries — a critical requirement in defence, healthcare, financial, and critical infrastructure applications.
    </PanelBody>
  },
  {
    id: 'r4', tag: 'Learning Theory', label: 'Quantum AI for Learning & Decision Making Systems',
    content: <PanelBody title="Quantum AI for Learning & Decision Making Systems">
      I explore provable quantum speedups for learning algorithms and sequential decision-making. This includes quantum reinforcement learning — designing agents that leverage quantum superposition to explore policy spaces more efficiently — as well as quantum-accelerated optimisation for Markov Decision Processes and multi-armed bandit problems. The broader ambition is to characterise which classes of learning problems admit genuine quantum advantage and to develop algorithms that exploit this on near-term and fault-tolerant quantum hardware.
    </PanelBody>
  },
  {
    id: 'r5', tag: 'Privacy', label: 'Privacy-Preserving AI & Differential Privacy',
    content: <PanelBody title="Privacy-Preserving AI & Differential Privacy">
      I develop rigorous frameworks for training and serving machine learning models on sensitive data without disclosing any information about individual records. My approach combines the CKKS fully homomorphic encryption scheme — enabling arithmetic directly over encrypted ciphertexts — with differential privacy mechanisms, secure multi-party computation, and secret sharing, delivering end-to-end privacy guarantees with formally proven bounds. Applications include medical data analysis, financial modelling, and federated learning deployments.
    </PanelBody>
  },
  {
    id: 'r6', tag: 'Optimisation', label: 'Quantum Optimisation for AI Systems',
    content: <PanelBody title="Quantum Optimisation for AI Systems">
      I apply quantum annealing, the Quantum Approximate Optimisation Algorithm (QAOA), and Variational Quantum Eigensolvers (VQE) to combinatorial and continuous optimisation problems arising in machine learning — including neural architecture search, hyperparameter optimisation, and training of large-scale models where classical gradient-based methods plateau at suboptimal solutions. The central scientific question is whether and when quantum optimisation delivers provably superior solutions on the hardest bottlenecks in modern AI.
    </PanelBody>
  },
]

const experienceItems = [
  {
    id: 'e1', tag: 'Apr 2026 – Present · Gurgaon', label: 'Cryptography Engineer — V-PATROL AI Pvt. Ltd.',
    content: <PanelBody title="Cryptography Engineer" meta="V-PATROL AI Pvt. Ltd. · Gurgaon, Haryana, India · April 2026 – Present">
      At V-PATROL AI, I design, implement, and rigorously analyse the cryptographic protocols that secure an AI-driven patrol and surveillance infrastructure. My responsibilities span the full cryptographic stack: integrating post-quantum key exchange mechanisms based on lattice-based constructions, implementing authenticated encryption schemes for constrained real-time environments, and hardening the system against both classical side-channel attacks and the theoretical threat of quantum adversaries. I collaborate with software engineers and hardware architects to embed strong cryptographic guarantees into real-time AI inference pipelines — ensuring data at rest, in transit, and in computation is protected at every layer. I also conduct periodic security audits of protocol implementations to identify vulnerabilities before deployment.
    </PanelBody>
  },
  {
    id: 'e2', tag: 'Mar 2025 – Mar 2026 · Kolkata', label: 'AI & CV Engineer — Defence · Mecvitech Engineering',
    content: <PanelBody title="AI & Computer Vision Engineer — Defence Systems" meta="Mecvitech Engineering Consultant · Kolkata, India · March 2025 – March 2026">
      I designed and deployed computer vision pipelines for defence-grade perception systems, solving problems of object detection, target classification, and scene understanding under constrained computational budgets and adversarial environmental conditions. A central requirement was applying Explainable AI (XAI) methodologies — SHAP, LIME, attention visualisation — to make model decisions fully auditable for defence operations. I optimised deep learning models for inference on embedded and edge hardware using CUDA acceleration, pruning, and quantisation, and worked on adversarial robustness testing of models under perturbation attacks.
    </PanelBody>
  },
  {
    id: 'e3', tag: '2024 · IIT Guwahati', label: 'Visiting Research Student — Dr. Srinivasan Krishnaswami',
    content: <PanelBody title="Visiting Research Student" meta="Under Dr. Srinivasan Krishnaswami · Indian Institute of Technology Guwahati · 2024">
      Conducted supervised research at IIT Guwahati's Department of Computer Science and Engineering, one of India's most respected centres for cryptography and information security. Under Dr. Krishnaswami's mentorship, I engaged with advanced topics in applied cryptographic theory, participated in weekly research seminars, collaborated with doctoral and postdoctoral researchers, and contributed to ongoing project discussions on cryptographic protocol design and formal verification. This visit fundamentally shaped my approach to rigorous mathematical proof and the discipline of connecting theoretical constructions to concrete security reductions.
    </PanelBody>
  },
  {
    id: 'e4', tag: 'Nov 2024 · Kolkata', label: 'Visiting Research Student — Dr. Dipankar Sarkar (IIT KGP Retd.)',
    content: <PanelBody title="Visiting Research Student" meta="Under Dr. Dipankar Sarkar (Retd. Professor, IIT Kharagpur) · Kolkata · November 2024">
      Worked in close intellectual collaboration with Dr. Dipankar Sarkar, a distinguished retired professor from IIT Kharagpur, on foundational problems in cryptographic theory and computational complexity. Our discussions ranged across hardness assumptions in number theory and lattice problems, the philosophy of provable security and the simulation paradigm, and the evolving threat landscape posed by quantum computation. This engagement left a lasting mark on my research methodology — the discipline of never assuming security without a formal reduction to a well-established hard problem.
    </PanelBody>
  },
]

const educationItems = [
  {
    id: 'ed1', tag: 'Aug 2022 – Jul 2025 · Kolkata', label: 'B.Tech — Information Technology · B.P. Poddar Institute of Management & Technology',
    content: <PanelBody title="Bachelor of Technology — Information Technology" meta="B.P. Poddar Institute of Management and Technology · Kolkata, West Bengal · August 2022 – July 2025 · Affiliated: MAKAUT">
      Completed a four-year Bachelor of Technology programme in Information Technology. The programme provided rigorous training in computer science fundamentals, data structures and algorithms, database management, computer networks, and information security. Alongside the formal curriculum, I independently pursued advanced study in abstract algebra, number theory, mathematical cryptography, and quantum information science — building the theoretical foundation necessary for research at the intersection of post-quantum cryptography and machine learning. During this period I attended national-level workshops at IITs and completed GIAN and NPTEL courses instructed by professors from IITs, IISc, and IBM Research.
    </PanelBody>
  },
]

const projectItems = [
  {
    id: 'p1', tag: 'Active · Jan 2026 – Present', label: 'Depth-Optimized Privacy-Preserving Linear Regression via CKKS',
    content: <PanelBody title="Depth-Optimized Privacy-Preserving Linear Regression via CKKS Homomorphic Encryption" meta="January 2026 – Present · Active Research · Tools: Microsoft SEAL, TenSEAL, Python, NumPy">
      This project addresses one of the central practical bottlenecks in privacy-preserving machine learning: the multiplicative depth budget imposed by fully homomorphic encryption schemes. Performing even moderate ML computations on CKKS-encrypted data quickly exhausts the available depth budget, making practical FHE-based ML challenging. I investigate efficient Linear Regression training directly on encrypted data, focusing on minimising ciphertext multiplicative depth while preserving model accuracy. I am developing and benchmarking encrypted arithmetic pipelines, polynomial approximations of non-linear components, and systematic CKKS parameter selection strategies to maximise the depth budget available for computation.
    </PanelBody>
  },
  {
    id: 'p2', tag: 'Active · Jul 2025 – Present', label: 'Post-Quantum Hash Function Based on Ring-LWE Hardness',
    content: <PanelBody title="Designing a Post-Quantum Hash Function Based on Ring-LWE Hardness" meta="July 2025 – Present · Active Research · Foundations: Ring-LWE, R-SIS, NTRU Structures">
      I am designing a deterministic post-quantum hash function with provable collision resistance grounded in standard ring-lattice hardness assumptions. The construction employs an NTRU-structured lattice compression function, and I formally reduce hash collisions to the Ring-Short Integer Solution (R-SIS) problem. Ring-LWE hardness is leveraged to ensure the pseudorandomness of internal components while preserving fully deterministic outputs. A secure domain-extension framework with controlled noise growth prevents length-extension attacks, multicollision attacks, and second-preimage attacks under both classical and quantum adversaries.
    </PanelBody>
  },
  {
    id: 'p3', tag: 'Completed · Oct – Dec 2025', label: 'Linear & Logistic Regression on CKKS-Encrypted Data',
    content: <PanelBody title="Implementation of Linear & Logistic Regression on CKKS-Encrypted Data" meta="October 2025 – December 2025 · Completed · Tools: TenSEAL, Microsoft SEAL, Python, Scikit-learn">
      A full implementation of Linear Regression and Logistic Regression models operating directly on data encrypted under the CKKS fully homomorphic encryption scheme — enabling privacy-preserving ML inference without ever decrypting sensitive inputs. I designed complete encrypted arithmetic pipelines handling ciphertext addition, multiplication, and polynomial approximation of non-linear activation functions using Chebyshev polynomial approximation of the sigmoid function. Systematic CKKS parameter tuning — scale selection, modulus chain construction, and ciphertext depth management — was performed to balance numerical precision, cryptographic security, and computational performance.
    </PanelBody>
  },
  {
    id: 'p4', tag: 'Completed · Aug 2024 – Feb 2025', label: 'ASCON: Implementation, Optimisation & Side-Channel Mitigation',
    content: <PanelBody title="ASCON Lightweight Cipher: Implementation, Optimisation & Side-Channel Attack Mitigation" meta="August 2024 – February 2025 · Completed · Tools: C, OpenSSL, Power Analysis, Boolean Masking">
      A comprehensive software implementation of ASCON — the NIST-selected lightweight authenticated encryption standard for IoT and constrained embedded systems. Beyond a clean reference implementation, I conducted systematic experiments to identify side-channel leakage points through differential power analysis (DPA) and timing analysis techniques. I hardened the implementation through boolean masking — a provably secure countermeasure that randomises all intermediate computations — and validated effectiveness via TVLA (Test Vector Leakage Assessment) methodology. The result achieves robust side-channel resistance while retaining performance suitable for microcontroller deployment.
    </PanelBody>
  },
  {
    id: 'p5', tag: 'Completed · Mar 2022', label: 'Coefficient of Restitution Computation in C',
    content: <PanelBody title="Coefficient of Restitution Computation for a Falling Object in C" meta="March 2022 · Completed · Tools: C Programming, Computational Physics, Kinematics">
      An early computational project bridging a mechanical engineering foundation with systematic programming: a C programme that accurately computes the coefficient of restitution for a falling object under simulated collision dynamics. The programme models gravitational acceleration, velocity at impact, and post-collision rebound velocity using fundamental kinematic equations, storing iterative simulation data in structured arrays. This project represents the origin of an interest in applying precise computational methods to physical and mathematical problems — a thread that led through information technology and cryptographic algorithm design to the research programme pursued today.
    </PanelBody>
  },
]

const skillItems = [
  {
    id: 'sk1', tag: 'Core Expertise', label: 'Cryptography & Computer Security',
    content: <PanelBody title="Cryptography & Computer Security"><Pills items={['Symmetric Key Cryptography','Asymmetric Key Cryptography','Hash Functions','Message Authentication Codes (MACs)','Digital Signatures','Lightweight Cryptography','Key Encapsulation Mechanisms','Statistical Frequency Attacks on Ciphertext','Authenticated Encryption','Side-Channel Analysis','Boolean Masking','Protocol Design']} /></PanelBody>
  },
  {
    id: 'sk2', tag: 'Specialisation', label: 'Post-Quantum Cryptography',
    content: <PanelBody title="Post-Quantum Cryptography"><Pills items={['Lattice-Based Cryptography','Ring-LWE','Learning With Errors (LWE)','Ring-SIS','NTRU Structures','CKKS Homomorphic Encryption','Multivariate Polynomial Cryptography','Fully Homomorphic Encryption (FHE)','CRYSTALS-Kyber','CRYSTALS-Dilithium']} /></PanelBody>
  },
  {
    id: 'sk3', tag: 'Languages', label: 'Programming Languages',
    content: <PanelBody title="Programming Languages"><Pills items={['Python','C','C++','SQL']} /></PanelBody>
  },
  {
    id: 'sk4', tag: 'AI & ML', label: 'Frameworks & Libraries',
    content: <PanelBody title="AI, ML & Quantum Frameworks"><Pills items={['TensorFlow','PyTorch','Scikit-learn','NumPy','SciPy','OpenCV','Explainable AI (XAI)','Quantum Algorithm Simulation','Qiskit','CUDA']} /></PanelBody>
  },
  {
    id: 'sk5', tag: 'Security Tools', label: 'Cryptographic & Security Tooling',
    content: <PanelBody title="Cryptographic & Security Tools"><Pills items={['Microsoft SEAL','TenSEAL','OpenSSL','Wireshark','Pyshark']} /></PanelBody>
  },
]

const courseItems = [
  {
    id: 'c1', tag: 'Mar 2025 · IIT Guwahati · GIAN', label: 'Explainable AI (XAI) for Cyber Security',
    content: <PanelBody title="Explainable AI (XAI) for Cyber Security" meta="GIAN Programme · March 2025 · IIT Guwahati, Assam · Instructors: Dr. Prabhat Mishra (University of Florida, USA) & Dr. Chandan Karfa (IIT Guwahati)">
      An intensive short course on the intersection of explainable artificial intelligence and cybersecurity, covering theoretical foundations of XAI methods (SHAP, LIME, integrated gradients, attention mechanisms) and their application to threat detection, intrusion detection systems, and adversarial robustness analysis. The course examined why interpretability is a critical security requirement in high-stakes deployments, and introduced formal methods for evaluating the faithfulness and completeness of explanations.
      <br /><br /><a href="https://www.iitg.ac.in/gian" target="_blank" rel="noreferrer" className="course-link">Visit Course Page ↗</a>
    </PanelBody>
  },
  {
    id: 'c2', tag: 'Sep – Oct 2025 · IIT Delhi · GIAN', label: 'Hands-On Quantum Computing & Quantum Information',
    content: <PanelBody title="Hands-On Quantum Computing and Quantum Information" meta="GIAN Programme · September – October 2025 · IIT Delhi · Instructors: Dr. Ramakrishna Podila (Clemson University, USA) & Dr. Gargee Sharma (IIT Delhi)">
      A practical and theoretical course on quantum computing foundations and quantum information theory, covering quantum gates, circuits, entanglement, quantum algorithms (Shor, Grover, variational algorithms), quantum error correction, and current quantum hardware platforms. Laboratory sessions used IBM Quantum systems and Qiskit for hands-on circuit design and algorithm implementation.
      <br /><br /><a href="https://www.iitd.ac.in/gian" target="_blank" rel="noreferrer" className="course-link">Visit Course Page ↗</a>
    </PanelBody>
  },
  {
    id: 'c3', tag: 'Jan – Feb 2026 · NPTEL', label: 'Introduction to Quantum Computing: Algorithms & Qiskit',
    content: <PanelBody title="Introduction to Quantum Computing: Quantum Algorithms & Qiskit" meta="NPTEL · January – February 2026 · Instructors: Prof. Prabha Mandayam (IIT Madras), Prof. Anupama Ray (IBM Research), Prof. Shreyashayee Raghunathan (IBM Systems)">
      A comprehensive NPTEL course on quantum algorithms and their implementation in Qiskit. Covered foundational algorithms including Deutsch-Jozsa, Bernstein-Vazirani, Grover's search, Quantum Fourier Transform, and Shor's factoring algorithm, alongside practical Qiskit implementations. Instructed by Prof. Prabha Mandayam (IIT Madras) and researchers from IBM Research and IBM Systems.
      <br /><br /><a href="https://nptel.ac.in" target="_blank" rel="noreferrer" className="course-link">Visit NPTEL ↗</a>
    </PanelBody>
  },
  {
    id: 'c4', tag: 'Jan – Apr 2026 · NPTEL', label: 'Cryptography and Network Security',
    content: <PanelBody title="Cryptography and Network Security" meta="NPTEL · January – April 2026 · Instructor: Prof. Sourav Mukhopadhyay (IIT Kharagpur)">
      A rigorous four-month NPTEL course on classical and modern cryptography and network security, covering symmetric and asymmetric encryption, hash functions, digital signatures, PKI, TLS/SSL protocols, network attacks, and defences. Instructed by Prof. Sourav Mukhopadhyay of IIT Kharagpur, a leading researcher in lightweight cryptography whose group has made foundational contributions to ASCON analysis.
      <br /><br /><a href="https://nptel.ac.in" target="_blank" rel="noreferrer" className="course-link">Visit NPTEL ↗</a>
    </PanelBody>
  },
  {
    id: 'c5', tag: 'Jan – Apr 2026 · NPTEL', label: 'Mathematical Foundations of Machine Learning',
    content: <PanelBody title="Mathematical Foundations of Machine Learning" meta="NPTEL · January – April 2026 · Instructor: Prof. Prathosh AP (IISc Bangalore)">
      A mathematically rigorous NPTEL course on the linear algebra, probability theory, information theory, and optimisation methods underpinning modern machine learning. Topics included matrix decompositions, probabilistic graphical models, information-theoretic bounds on learning, convex optimisation, and stochastic gradient methods. Instructed by Prof. Prathosh AP of IISc Bangalore.
      <br /><br /><a href="https://nptel.ac.in" target="_blank" rel="noreferrer" className="course-link">Visit NPTEL ↗</a>
    </PanelBody>
  },
  {
    id: 'c6', tag: 'Jan – Apr 2026 · NPTEL', label: 'Advanced Financial Analytics',
    content: <PanelBody title="Advanced Financial Analytics" meta="NPTEL · January – April 2026 · Instructor: Prof. Abhinava Tripathi (IIT Kanpur)">
      An advanced NPTEL course on quantitative financial analysis, financial econometrics, time series modelling, risk assessment, and portfolio theory. Instructed by Prof. Abhinava Tripathi of IIT Kanpur. Reflects a broader intellectual interest in economic systems and their quantitative modelling — directly complementing analytical commentary written on macroeconomic conditions and financial markets.
      <br /><br /><a href="https://nptel.ac.in" target="_blank" rel="noreferrer" className="course-link">Visit NPTEL ↗</a>
    </PanelBody>
  },
]

const workshopItems = [
  {
    id: 'w1', tag: 'Jun 2025 · TCG CREST, Kolkata', label: 'Crest Crypto Summer School',
    content: <PanelBody title="Crest Crypto Summer School — Cryptography & Post-Quantum Cryptography" meta={<>June 2025 · TCG CREST, Kolkata, India · <a href="https://www.tcgcrest.org" target="_blank" rel="noreferrer" style={{color:'var(--navy)'}}>tcgcrest.org</a></>}>
      An intensive residential summer school at TCG CREST covering the theoretical and applied dimensions of modern and post-quantum cryptography. Sessions addressed lattice-based constructions (CRYSTALS-Kyber, CRYSTALS-Dilithium, NTRU, FALCON), zero-knowledge proof systems, hash-based signature schemes (SPHINCS+), code-based cryptography, and systematic cryptanalysis of current and historical standards. Interactions with leading academic cryptographers provided insight into the state of the field and open research problems defining the next decade of cryptographic engineering.
    </PanelBody>
  },
  {
    id: 'w2', tag: 'Oct – Nov 2025 · TCG CREST, Kolkata', label: 'Quantum Industry Conclave',
    content: <PanelBody title="Quantum Industry Conclave — Quantum Computing, Algorithms & Quantum ML" meta={<>October – November 2025 · TCG CREST, Kolkata, India · <a href="https://www.tcgcrest.org" target="_blank" rel="noreferrer" style={{color:'var(--navy)'}}>tcgcrest.org</a></>}>
      A multi-day industry and academia conclave focused on the practical and theoretical frontiers of quantum computing. Topics covered superconducting and photonic quantum hardware architectures, variational quantum algorithms (VQE, QAOA) for near-term quantum advantage, quantum machine learning models for large-scale training acceleration, and the engineering path to fault-tolerant quantum computation. The event brought together quantum scientists, engineers, and technology leaders from India's growing quantum ecosystem.
    </PanelBody>
  },
  {
    id: 'w3', tag: 'Jan 2026 · TCG CREST, Kolkata', label: 'Kolkata Crypto Day',
    content: <PanelBody title="Kolkata Crypto Day — Quantum Cryptography & Quantum-Resilient Systems" meta={<>January 2026 · TCG CREST, Kolkata, India · <a href="https://www.tcgcrest.org" target="_blank" rel="noreferrer" style={{color:'var(--navy)'}}>tcgcrest.org</a></>}>
      A focused academic symposium on quantum cryptography, quantum key distribution (QKD), and the design of quantum-resilient cryptographic standards. Researchers presented work on formal security proofs of quantum protocols, practical engineering challenges of metropolitan and satellite QKD networks, and migration strategies from classical infrastructure to quantum-safe alternatives. Discussions on the Y2Q horizon were particularly valuable for contextualising the urgency of post-quantum research.
    </PanelBody>
  },
  {
    id: 'w4', tag: 'Mar 2026 · IIIT Hyderabad', label: 'NWPQSec 2026',
    content: <PanelBody title="NWPQSec 2026 — National Workshop on Post-Quantum Security" meta={<>March 2026 · IIIT Hyderabad, Andhra Pradesh, India · <a href="https://www.iiit.ac.in" target="_blank" rel="noreferrer" style={{color:'var(--navy)'}}>iiit.ac.in</a></>}>
      A national-level workshop covering the latest research and standardisation developments in post-quantum security. Sessions included expert discussions of NIST PQC final standards (CRYSTALS-Kyber, CRYSTALS-Dilithium, FALCON, SPHINCS+) and their implementation properties, side-channel considerations for PQC hardware, lattice cryptography theory and recent cryptanalytic advances, and India's national strategy for the post-quantum transition.
    </PanelBody>
  },
]

const awardItems = [
  {
    id: 'aw1', tag: 'Dec 2025 · IIT Guwahati · SPACE 2025', label: 'SPACE 2025 Student Fellowship',
    content: (
      <div style={{ background: 'var(--gold-light)', border: '2px solid var(--gold)', borderRadius: 4, padding: 36 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: 'var(--gold)', marginBottom: 8 }}>SPACE 2025 Student Fellowship</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-sec)', marginBottom: 20, letterSpacing: '0.05em', textTransform: 'uppercase' }}>IIT Guwahati · 15th International Conference on Security, Privacy & Applied Cryptographic Engineering · December 16–19, 2025 · Guwahati, Assam, India</div>
        <p style={{ fontSize: 16, color: 'var(--text-body)', lineHeight: 1.95 }}>I was awarded a competitive student fellowship by the organising committee of SPACE 2025 — one of the most prestigious venues for applied cryptographic research in Asia, held at IIT Guwahati. The fellowship provided complete coverage of conference registration fees, travel reimbursement from Kolkata to Guwahati, and hostel accommodation throughout the four-day event.<br /><br />At SPACE 2025, I engaged with expert-led sessions on cryptographic primitive design and formal analysis, hardware and software implementations of cryptographic algorithms, and theoretical foundations of provably secure protocols. I attended specialist talks on hardware-level security topics — fault injection analysis and countermeasures, tamper detection, and hardware Trojan identification — as well as system-level discussions on secure communication protocols, trusted execution environments, and privacy-preserving distributed architectures.</p>
      </div>
    )
  },
]

const personalItems = [
  {
    id: 'pr1', tag: 'Biography', label: 'Who I Am Beyond the Research',
    content: <PanelBody title="Who I Am Beyond the Research">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
        <div style={{ borderRadius: 4, overflow: 'hidden', border: '1.5px solid var(--border)' }}>
          <img src={P1} alt="Portrait" style={{ width: '100%', height: 240, objectFit: 'cover', objectPosition: 'center 15%', display: 'block' }} />
          <div style={{ padding: '8px 12px', background: 'var(--navy-pale)', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-sec)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Portrait — Kolkata</div>
        </div>
        <div style={{ borderRadius: 4, overflow: 'hidden', border: '1.5px solid var(--border)' }}>
          <img src={P2} alt="Wandering" style={{ width: '100%', height: 240, objectFit: 'cover', display: 'block' }} />
          <div style={{ padding: '8px 12px', background: 'var(--navy-pale)', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-sec)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>On the Road — Northeast India</div>
        </div>
      </div>
      I live as a deliberate wanderer. I hitchhike across India — solo, with a backpack, a notebook, and an open willingness to trust the road and the people on it. I have crossed mountain passes in Arunachal Pradesh, sat in the hills of Mizoram where the silence is so complete you can hear yourself think for the first time, ridden freight trucks through the Brahmaputra valley of Assam, and watched the sun rise over the forests of Nagaland. Each journey is not tourism — it is fieldwork in the science of being human.
      <div className="pullquote" style={{ borderLeft: '4px solid var(--navy)', paddingLeft: 22, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 17, color: 'var(--navy)', lineHeight: 1.8, margin: '20px 0' }}>
        I travel not to escape life, but to prevent life from escaping me. Every stranger is a library. Every road is an argument about the nature of freedom.
      </div>
      The same intellectual hunger that drives me to break cryptographic problems drives me across borders and into unfamiliar places. I am drawn to edges — the edge of what is known in mathematics, and the edge of what is familiar in geography and culture. I carry a physical notebook everywhere, filled with observations, half-formed arguments about political economy, fragments of poems, and sketches of the faces of people I will never see again.
    </PanelBody>
  },
  {
    id: 'pr2', tag: '9 States · 3 Countries', label: 'Travels & Wanderings',
    content: (
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--navy)', marginBottom: 8 }}>States Traversed</div>
        <p style={{ fontSize: 15, fontStyle: 'italic', color: 'var(--text-sec)', marginBottom: 20 }}>Nine Indian states — each a distinct civilisation, language, and way of being in the world.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(155px, 1fr))', gap: 12, marginBottom: 32 }}>
          {[['🏙️','West Bengal','Home State','Kolkata · Bardhaman · Katwa'],['🏢','Haryana','State','Gurgaon — work base'],['🏔️','Assam','State','Guwahati · IIT Campus'],['🌿','Manipur','State','Land of Jewels'],['🌄','Mizoram','State','Land of the Hill People'],['☁️','Meghalaya','State','Abode of Clouds'],['🏔️','Arunachal Pradesh','State','Land of Dawn-lit Mountains'],['🌺','Tripura','State','Northeast heartland'],['🦅','Nagaland','State','The Hornbill Land']].map(([flag,name,type,note]) => (
            <div key={name} className="travel-card">
              <div style={{ fontSize: 26, marginBottom: 6 }}>{flag}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, color: 'var(--navy)' }}>{name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--navy-mid)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 3 }}>{type}</div>
              <div style={{ fontSize: 12, color: 'var(--text-sec)', marginTop: 4, fontStyle: 'italic' }}>{note}</div>
            </div>
          ))}
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--navy)', marginBottom: 8 }}>Countries Visited</div>
        <p style={{ fontSize: 15, fontStyle: 'italic', color: 'var(--text-sec)', marginBottom: 20 }}>Three nations within the Himalayan and Subcontinental civilisational sphere.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(155px, 1fr))', gap: 12 }}>
          {[['🇮🇳','India','Home Country','The endless subcontinent'],['🇳🇵','Nepal','Country','Where the Himalayas meet the sky'],['🇧🇹','Bhutan','Country','Land of the Thunder Dragon']].map(([flag,name,type,note]) => (
            <div key={name} className="travel-card country">
              <div style={{ fontSize: 26, marginBottom: 6 }}>{flag}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, color: 'var(--navy)' }}>{name}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#1a4a30', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 3 }}>{type}</div>
              <div style={{ fontSize: 12, color: 'var(--text-sec)', marginTop: 4, fontStyle: 'italic' }}>{note}</div>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    id: 'pr3', tag: 'Philosophy', label: 'Why I Walk Into the Unknown',
    content: <PanelBody title="Why I Walk Into the Unknown">
      I travel with the conviction that the most important forms of knowledge cannot be acquired from books or laboratories alone. They require presence — physical, attentive, uncomfortable presence in places that do not belong to you. When I hitchhike into a new state, I carry no fixed itinerary. I follow the logic of the road: trust the next driver, sleep where shelter is offered, eat what is cooked. What I am doing is not tourism or adventure-seeking in the conventional sense. It is closer to fieldwork — an empirical investigation of the diversity of human experience, conducted with the same methodological rigour I apply to a cryptographic proof.
      <div className="pullquote" style={{ borderLeft: '4px solid var(--navy)', paddingLeft: 22, fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 17, color: 'var(--navy)', lineHeight: 1.8, margin: '20px 0' }}>
        I have learned that poverty and generosity are not opposites. I have learned that language is less important than attention. I have learned that the places least visited are often the most alive.
      </div>
      I return from every journey with a different understanding of what security means — not in the cryptographic sense, but in the human one: what it means for a person to feel safe, to belong, to trust. That understanding, in the end, informs the cryptography too. The systems I design are ultimately for people. Understanding people — really understanding them, through sustained, unscripted encounter — is not separate from the technical work. It is the reason for it.
    </PanelBody>
  },
  {
    id: 'pr4', tag: 'Coming Soon', label: 'Poetry & Short Stories',
    content: <PanelBody title="Poetry & Short Stories">
      I write. Not for recognition — for necessity. My poems are composed on trains, on hillsides, in the quiet hour before dawn in rooms that do not belong to me. They deal in motion, solitude, the strangeness of consciousness, and the odd consolation of knowing that mathematics is true even in the dark. Language as a different kind of proof — one where beauty is evidence.
      <br /><br />
      I also write short stories — compressed, honest narratives drawn from the road: conversations with strangers in truck cabs, festivals attended alone, moments of unexpected kindness in unfamiliar places. The stories do not resolve neatly. Neither does the road.
      <div style={{ marginTop: 24, padding: 22, background: 'var(--navy-pale)', border: '1.5px solid var(--navy-light)', borderRadius: 4 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-sec)', marginBottom: 6, letterSpacing: '0.1em', textTransform: 'uppercase' }}>Status</div>
        <div style={{ fontSize: 16, color: 'var(--navy)', fontWeight: 700 }}>Works uploading soon — check back.</div>
      </div>
    </PanelBody>
  },
  {
    id: 'pr5', tag: 'Passions', label: 'Hobbies & Interests',
    content: <PanelBody title="Hobbies & Interests">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px,1fr))', gap: 16, marginTop: 16 }}>
        {[
          { icon: '📰', name: 'Reading the World\'s Press', desc: 'A devoted daily reader of the New York Times, Washington Post, Wall Street Journal, and Financial Times. I study not just events but the argumentative structures and ideological frameworks through which power narrates itself — quality journalism as applied epistemology.' },
          { icon: '✍️', name: 'Economic & Political Commentary', desc: 'I write analytical commentary on macroeconomic conditions, monetary policy, and geopolitical dynamics — treating the world economy with the same rigour applied to mathematical proof.' },
          { icon: '📝', name: 'Writing Poetry', desc: 'Poetry is how I process experiences too large or too subtle for prose — about motion, solitude, and the strangeness of consciousness. Language as a different kind of proof.' },
          { icon: '♟️', name: 'Chess', desc: 'A life-long chess player appreciating the game\'s dual nature: the combinatorial explosion of the position tree and the psychological duel across sixty-four squares — directly applicable to cryptographic protocol design.' },
          { icon: '🎒', name: 'Hitchhiking & Solo Travel', desc: 'Solo hitchhiker across nine Indian states and three countries. I travel without a fixed itinerary, trusting strangers and roads, seeking the unmediated encounter with the world that scheduled tourism prevents.' },
        ].map(h => (
          <div key={h.name} style={{ background: '#fff', border: '1.5px solid var(--border)', borderRadius: 4, padding: 22 }}>
            <div style={{ fontSize: 26, marginBottom: 10 }}>{h.icon}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>{h.name}</div>
            <div style={{ fontSize: 15, color: 'var(--text-body)', lineHeight: 1.8 }}>{h.desc}</div>
          </div>
        ))}
      </div>
    </PanelBody>
  },
]

const sportItems = [
  {
    id: 'sp1', tag: 'Racquet Sport', label: 'Lawn Tennis',
    content: (
      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 28, alignItems: 'start' }}>
        <div style={{ borderRadius: 4, overflow: 'hidden', border: '1.5px solid var(--border)' }}>
          <img src={P3} alt="Lawn Tennis" style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }} />
          <div style={{ padding: '8px 12px', background: 'var(--navy-pale)', fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-sec)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Lawn Tennis</div>
        </div>
        <div>
          <PanelBody title="Lawn Tennis">
            Lawn tennis demands a rare combination of explosive athleticism, pattern recognition under time pressure, and psychological composure in high-stakes moments. I am drawn to the game's geometry — the angles, trajectories, and force vectors that determine every exchange — and to the strategic depth of reading an opponent's tendencies and methodically disrupting their rhythm. Playing since early college, tennis has been both a physical discipline and a form of competitive meditation. The game rewards precision over power, patience over aggression, and consistency over brilliance — qualities I carry into research and engineering work as well.
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-sec)', marginTop: 12 }}>📸 Upload match photos to personalise this section</div>
          </PanelBody>
        </div>
      </div>
    )
  },
  {
    id: 'sp2', tag: 'Racquet Sport', label: 'Table Tennis',
    content: <PanelBody title="Table Tennis">
      Table tennis is among the most demanding racquet sports in terms of reaction speed and hand-eye coordination — a game of millisecond responses, extreme spin variation, and lightning-quick positional adjustment. I appreciate the sport for its intellectual component alongside the physical: reading spin on a fast-moving ball, disguising placement, varying pace and rhythm to wrong-foot the opponent. Playing table tennis has trained an ability to process and respond to rapidly incoming information under pressure — a faculty that transfers directly into real-time security engineering and rapid pattern recognition in cryptanalysis.
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-sec)', marginTop: 16 }}>📸 Upload photos to personalise this section</div>
    </PanelBody>
  },
  {
    id: 'sp3', tag: 'Precision Sport', label: 'Golf',
    content: <PanelBody title="Golf">
      Golf is philosophically the most interesting sport I play: a contest not against an opponent but against the course, against conditions, and above all against oneself. The game rewards patience before all else, followed by technical precision, strategic course management, and the mental capacity to recover equanimity after error without losing concentration for the next shot. These virtues are indistinguishable from those required for long-form research: the ability to sustain effort across a long arc without immediate reward, to remain methodical under frustration, and to learn from failure without being defeated by it.
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-sec)', marginTop: 16 }}>📸 Upload photos to personalise this section</div>
    </PanelBody>
  },
  {
    id: 'sp4', tag: 'Team Sport', label: 'Cricket',
    content: <PanelBody title="Cricket">
      Cricket is woven into the fabric of Bengal and of India — for most of us, the first sport we loved before we could articulate why. I play and follow cricket with the same analytical intensity I bring to everything else: studying the biomechanics of bowling actions, the decision-making of captains under pressure, and the statistical patterns that reveal truths invisible to casual observation. Test cricket demands a variety of patience and sustained concentration with genuine parallels to extended research endeavours. Cricket also teaches team dynamics, the distribution of roles, and the management of collective effort toward a single goal.
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-sec)', marginTop: 16 }}>📸 Upload photos to personalise this section</div>
    </PanelBody>
  },
]

// ── HOME PAGE ─────────────────────────────────────────────────

export default function Home() {
  return (
    <main style={{ marginTop: 60 }}>

      {/* HERO */}
      <section id="about" style={{ display: 'grid', gridTemplateColumns: '1fr 400px', minHeight: 'calc(100vh - 60px)', borderBottom: '2.5px solid var(--navy)' }}>
        <div style={{ padding: '64px 56px', borderRight: '2px solid var(--navy)', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: '#fff' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 500, color: 'var(--navy)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ width: 36, height: 2, background: 'var(--navy)', display: 'block' }} />
              Cryptography Engineer &amp; Researcher
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(48px, 7vw, 72px)', fontWeight: 800, lineHeight: 1.0, color: 'var(--navy)', letterSpacing: '-0.01em', marginBottom: 8 }}>
              Taraknath<br />Pal
            </h1>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 17, fontStyle: 'italic', color: 'var(--gold)', marginBottom: 24, lineHeight: 1.5 }}>
              Post-Quantum Cryptography · Privacy-Preserving ML · Quantum AI Security
            </div>
            <div style={{ width: 56, height: 3, background: 'var(--navy)', marginBottom: 24 }} />
            <p style={{ fontSize: 16, lineHeight: 1.9, color: 'var(--text-body)', maxWidth: 580, marginBottom: 32 }}>
              I am a <strong style={{ color: 'var(--navy)', fontWeight: 600 }}>Cryptography Engineer at V-PATROL AI Pvt. Ltd.</strong>, Gurgaon, and an independent researcher at the frontier of post-quantum security, homomorphic encryption, and quantum-resilient AI systems. I design cryptographic primitives whose hardness assumptions survive quantum adversaries — building the mathematical foundation of tomorrow's secure infrastructure. I hold a <strong style={{ color: 'var(--navy)', fontWeight: 600 }}>B.Tech in Information Technology</strong> from B.P. Poddar Institute of Management and Technology, Kolkata, and have conducted research at <strong style={{ color: 'var(--navy)', fontWeight: 600 }}>IIT Guwahati</strong> and under a retired professor from <strong style={{ color: 'var(--navy)', fontWeight: 600 }}>IIT Kharagpur</strong>. I am a recipient of the <strong style={{ color: 'var(--navy)', fontWeight: 600 }}>SPACE 2025 Student Fellowship</strong>.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 28 }}>
              <a href="#projects" className="btn btn-navy">View Projects</a>
              <a href="#research" className="btn btn-outline">Research Interests</a>
              <a href="/resume.pdf" download className="btn btn-gold">↓ Download CV</a>
              <a href="tel:+917478694863" className="btn btn-outline">📞 Call</a>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-sec)' }}>
              <span>Kolkata / Gurgaon, India</span>
              <span>Born 13 Nov 2001</span>
              <a href="https://www.linkedin.com/in/taraknath-pal" target="_blank" rel="noreferrer" style={{ color: 'var(--navy)', borderBottom: '1px solid var(--navy)', paddingBottom: 1 }}>LinkedIn ↗</a>
              <a href="https://www.instagram.com/hitchhiker.chris" target="_blank" rel="noreferrer" style={{ color: 'var(--navy)', borderBottom: '1px solid var(--navy)', paddingBottom: 1 }}>@hitchhiker.chris ↗</a>
            </div>
          </motion.div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', background: 'var(--navy-pale)' }}>
          <img src={P1} alt="Taraknath Pal" style={{ flex: '1.6', width: '100%', objectFit: 'cover', objectPosition: 'center 10%', display: 'block' }} />
          <img src={P2} alt="Wandering" style={{ flex: 1, width: '100%', objectFit: 'cover', objectPosition: 'center 30%', display: 'block', borderTop: '2px solid var(--navy)' }} />
        </div>
      </section>

      {/* PHOTO STRIP */}
      <div className="photo-strip">
        {[[P1,'Portrait'],[P2,'The Wanderer'],[P3,'On Court']].map(([src,cap]) => (
          <div key={cap} className="strip-item">
            <img src={src} alt={cap} />
            <div className="strip-cap">{cap}</div>
          </div>
        ))}
      </div>

      {/* RESEARCH */}
      <section id="research" className="section fi">
        <FadeSection>
          <div className="section-tag">01 · Research Interests</div>
          <h2 className="section-title">What I Investigate</h2>
          <p className="section-desc"><em>Six focused lines of inquiry spanning post-quantum cryptography, privacy-preserving computation, and quantum AI. Click any area to open the full description.</em></p>
          <SectionPanel items={researchItems} />
        </FadeSection>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section alt">
        <FadeSection>
          <div className="section-tag">02 · Professional Experience</div>
          <h2 className="section-title">Where I Have Worked</h2>
          <p className="section-desc"><em>A career built at the intersection of applied cryptography, defence-grade artificial intelligence, and academic research. Click any role to read the full description.</em></p>
          <SectionPanel items={experienceItems} />
        </FadeSection>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section">
        <FadeSection>
          <div className="section-tag">03 · Education</div>
          <h2 className="section-title">Academic Formation</h2>
          <p className="section-desc"><em>A foundation in Information Technology that provided the mathematical and computational bedrock for an independent research trajectory in cryptography.</em></p>
          <SectionPanel items={educationItems} />
        </FadeSection>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section alt">
        <FadeSection>
          <div className="section-tag">04 · Research & Engineering Projects</div>
          <h2 className="section-title">What I Build & Study</h2>
          <p className="section-desc"><em>Original research and engineering projects spanning homomorphic encryption, post-quantum constructions, and side-channel security. Click any project to open the full detail.</em></p>
          <SectionPanel items={projectItems} />
        </FadeSection>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <FadeSection>
          <div className="section-tag">05 · Technical Skills & Tools</div>
          <h2 className="section-title">The Technical Arsenal</h2>
          <p className="section-desc"><em>A broad and deep set of skills spanning cryptographic theory, programming languages, machine learning, and security tooling.</em></p>
          <SectionPanel items={skillItems} />
        </FadeSection>
      </section>

      {/* COURSES */}
      <section id="courses" className="section alt">
        <FadeSection>
          <div className="section-tag">06 · External Coursework & Certifications</div>
          <h2 className="section-title">Formal Training</h2>
          <p className="section-desc"><em>Rigorous formal training through GIAN and NPTEL programmes, instructed by leading experts from IITs, IISc, IBM Research, and international universities.</em></p>
          <SectionPanel items={courseItems} />
        </FadeSection>
      </section>

      {/* WORKSHOPS */}
      <section id="workshops" className="section">
        <FadeSection>
          <div className="section-tag">07 · Workshops & Conferences</div>
          <h2 className="section-title">Academic Community</h2>
          <p className="section-desc"><em>Active participation in India's most prestigious cryptography, quantum computing, and security research gatherings.</em></p>
          <SectionPanel items={workshopItems} />
        </FadeSection>
      </section>

      {/* AWARDS */}
      <section id="awards" className="section alt">
        <FadeSection>
          <div className="section-tag">08 · Awards & Fellowships</div>
          <h2 className="section-title">Recognition & Honours</h2>
          <p className="section-desc"><em>Competitive fellowships acknowledging research quality and contribution to the international cryptography community.</em></p>
          <SectionPanel items={awardItems} />
        </FadeSection>
      </section>

      {/* PERSONAL */}
      <section id="personal" className="section">
        <FadeSection>
          <div className="section-tag">09 · Personal Life</div>
          <h2 className="section-title">The Other Side of the Map</h2>
          <p className="section-desc"><em>Beyond cryptography: a solo wanderer, a writer, a chess player, and a perpetually curious reader of the world.</em></p>
          <SectionPanel items={personalItems} />
        </FadeSection>
      </section>

      {/* SPORTS */}
      <section id="sports" className="section alt">
        <FadeSection>
          <div className="section-tag">10 · Sports</div>
          <h2 className="section-title">On the Court & Field</h2>
          <p className="section-desc"><em>Sport as discipline, precision, and the physical counterpart of analytical thinking. Click any sport to read and upload photos.</em></p>
          <SectionPanel items={sportItems} />
        </FadeSection>
      </section>

      {/* LANGUAGES */}
      <section id="languages" className="section">
        <FadeSection>
          <div className="section-tag">11 · Languages</div>
          <h2 className="section-title">Tongues I Speak</h2>
          <p className="section-desc"><em>Languages gathered across classrooms, roads, and borders — each a distinct way of thinking about the world.</em></p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {[['Bengali','Native'],['English','Proficient'],['Assamese','Conversational'],['Manipuri','Basic'],['German','Learning'],['Spanish','Learning']].map(([lang, level]) => (
              <div key={lang} className="lang-card">
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--navy)' }}>{lang}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-sec)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 4 }}>{level}</div>
              </div>
            ))}
          </div>
        </FadeSection>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section alt">
        <FadeSection>
          <div className="section-tag">12 · Contact</div>
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-desc"><em>For research collaborations, professional enquiries, or a conversation about cryptography, quantum systems, or the road not yet taken.</em></p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(255px, 1fr))', gap: 12, marginBottom: 22 }}>
            {[
              ['📞', 'Phone', '+91 70033 53629', 'tel:+917003353629'],
              ['📞', 'Phone', '+91 89277 16889', 'tel:+918927716889'],
              ['📞', 'Phone', '+91 74786 94863', 'tel:+917478694863'],
              ['✉️', 'Primary Email', 'tpal0080@gmail.com', 'mailto:tpal0080@gmail.com'],
              ['✉️', 'Email', 'tpal4104@gmail.com', 'mailto:tpal4104@gmail.com'],
              ['✉️', 'Outlook', 'taraknath0105@outlook.com', 'mailto:taraknath0105@outlook.com'],
              ['✉️', 'Security Email', 'ethicalhackertarak@gmail.com', 'mailto:ethicalhackertarak@gmail.com'],
              ['🔗', 'LinkedIn', 'Taraknath Pal ↗', 'https://www.linkedin.com/in/taraknath-pal'],
            ].map(([icon, label, val, href]) => (
              <a key={val} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="contact-item">
                <div className="contact-icon">{icon}</div>
                <div>
                  <div className="contact-label">{label}</div>
                  <div className="contact-val">{val}</div>
                </div>
              </a>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 48 }}>
            <a href="/resume.pdf" download className="btn btn-gold">↓ Download Résumé</a>
            <a href="tel:+917478694863" className="btn btn-navy">📞 Call Now</a>
            <a href="mailto:tpal0080@gmail.com" className="btn btn-outline">✉️ Send Email</a>
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 800, color: 'var(--navy)', marginBottom: 20 }}>Addresses</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(215px,1fr))', gap: 12, marginBottom: 56 }}>
            {[
              ['West Bengal — Bardhaman', 'House No. 22/1\nAkhra, Katwa\nPurba Bardhaman\nWest Bengal — 713502'],
              ['West Bengal — Kolkata', 'White House\nChinar Park\nKolkata\nWest Bengal — 700157'],
              ['Delhi', '12 No. Gali, 32/05\nJagjeet Nagar, 3rd Pushta\nNew Delhi — 110053'],
              ['Assam — IIT Guwahati', 'Room No. 305, Manas Hostel\nIIT Guwahati Campus\nAmingaon, Guwahati\nAssam — 781039'],
            ].map(([city, addr]) => (
              <div key={city} className="addr-card">
                <div className="addr-city">{city}</div>
                <div className="addr-text" style={{ whiteSpace: 'pre-line' }}>{addr}</div>
              </div>
            ))}
          </div>
          <ContactForm />
        </FadeSection>
      </section>

    </main>
  )
}
