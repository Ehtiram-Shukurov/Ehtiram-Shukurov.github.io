const GH = 'https://github.com/Ehtiram-Shukurov';
const RAW = 'https://raw.githubusercontent.com/Ehtiram-Shukurov';

// The thesis project page lives in the virtual-evaluator-showcase repo. It stays hidden
// until that repo is public and GitHub Pages is on. Then set SHOWCASE_LIVE to true.
export const SHOWCASE_URL = 'https://ehtiram-shukurov.github.io/virtual-evaluator-showcase/';
export const SHOWCASE_LIVE = false;

// Hero photo. Leave empty for now. When ready, put the image in public/images/
// and set the path here, for example: '/images/ezra.jpg'
export const HERO_PHOTO = '';

const projectLinks = {
  dimension: { github: `${GH}/movie-ratings-scrollytelling`, live: 'https://ehtiram-shukurov.github.io/movie-ratings-scrollytelling/', cover: 'dimension', tags: ['SvelteKit', 'D3.js', 'TypeScript'] },
  resilience: { github: `${GH}/ResilienceProtocol`, demo: 'https://drive.google.com/file/d/1-g529OeXJKjoKnbQD4IJj7RUHxDDUOUf/view?usp=sharing', image: `${RAW}/ResilienceProtocol/main/media/screenshots/thumbnail.png`, tags: ['Unreal Engine 5', 'MetaHuman', 'Blueprints', 'VR', 'AI'], featured: true },
  thrombectomy: { github: `${GH}/mixed-reality-thrombectomy-simulation`, image: `${RAW}/mixed-reality-thrombectomy-simulation/main/media/screenshot_mr_view.png`, tags: ['Unity', 'C#', 'HLSL', 'Meta Quest', 'Mixed Reality'] },
  assistant: { github: `${GH}/mixed-reality-visualizations`, image: `${RAW}/mixed-reality-visualizations/main/media/a5.png`, tags: ['Unity', 'C#', 'Azure OpenAI', 'REST APIs', 'Mixed Reality'] },
  strokes: { github: `${GH}/living-strokes`, image: `${RAW}/living-strokes/main/Media/animated_strokes.png`, tags: ['Unity', 'HLSL', 'C#', 'Meta Quest', 'VR'] },
  platform: { github: `${GH}/platform-ink-npr-platformer`, image: `${RAW}/platform-ink-npr-platformer/main/media/level.png`, tags: ['C++', 'OpenGL', 'GLSL', 'SDL3'] },
};
const projects = (items) => items.map(p => ({ ...projectLinks[p.id], ...p }));

const researchTags = ['Unreal Engine 5', 'MetaHuman', 'Blueprints', 'Python', 'Meta Quest 3'];

const skillItems = {
  languages: ['Python', 'TypeScript', 'JavaScript', 'C#', 'C++', 'SQL', 'HTML / CSS'],
  web: ['Svelte / SvelteKit', 'React', 'D3.js', 'Three.js / WebGL', 'Tailwind CSS'],
  backend: ['ASP.NET', 'REST APIs', 'Azure OpenAI', 'Azure Speech', 'Function calling'],
  graphics: ['Unreal Engine 5', 'Unity', 'MetaHuman', 'OpenGL', 'HLSL / GLSL', 'Blueprints', 'Meta Quest SDK', 'Blender'],
  tools: ['Git / GitHub', 'Vercel', 'Claude Code', 'MCP'],
};
const researchSkills = {
  en: ['Experiment design', 'Study task and session software', 'Event logging and log parsing', 'Motion capture and retargeting', 'Python tools and tests'],
  az: ['Eksperiment dizaynı', 'Tədqiqat tapşırığı və sessiya proqramı', 'Hadisələrin qeydi və log təhlili', 'Hərəkətin qeydi və retargeting', 'Python alətləri və testlər'],
};

export const CONTENT = {
  en: {
    role: 'XR Researcher & Software Engineer',
    affiliation: 'University of Minnesota · XR & Perception Lab',
    heroThesis: 'See my thesis',
    compare: { left: 'MetaHuman', right: 'Rocketbox', hint: 'Drag to compare', aria: 'Compare the MetaHuman and Rocketbox evaluators' },
    honorsTitle: 'Honors and Funding',
    honors: [
      ['Azerbaijan State Scholarship Program', 'Full funding for the MS at the University of Minnesota'],
      ['SABAH Groups honors program', 'Azerbaijan Technical University, admitted by exam'],
      ['Huawei Seeds for the Future, 2022', 'One of 4 students selected from Azerbaijan Technical University'],
      ['Code Academy honor diploma', 'Final project, an NFT marketplace, chosen for the closing ceremony presentation'],
    ],
    footer: 'Built with React and Three.js.',
    updatesTitle: 'Recent Updates',
    updates: [
      ['Nov 2026', 'Built the evaluator animation for both thesis groups, the MetaHuman and the Rocketbox, from one recorded performance.'],
      ['Oct 2026', 'Submitted the thesis study protocol for IRB review.'],
      ['Sep 2026', 'Started as a software engineering intern at IPMD.'],
      ['Jan 2026', 'Joined the XR & Perception Lab as a graduate researcher.'],
    ],
    interestsTitle: 'Research Interests',
    interests: [
      ['Virtual humans and stress', 'How the look and behavior of a virtual person change how stressed people feel, starting with my thesis on virtual evaluators.'],
      ['Interaction and creative tools in VR', 'Drawing and animating in 3D, like Living Strokes, where recorded motion makes strokes move through a custom shader.'],
      ['Mixed reality for training', 'Simulations that teach hard physical skills, like steering a catheter through vessels in the thrombectomy prototype, and VR that induces stress on purpose in Resilience Protocol.'],
      ['Study software and measurement', 'The task engines, logging, motion capture pipelines and sensor setups that make human studies in VR repeatable.'],
    ],
    tagline: "I build VR systems and research whether a virtual evaluator's realism changes stress.",
    status: 'Open to research and engineering opportunities',
    navLabels: ['About', 'Research', 'Projects', 'Experience', 'Education', 'Skills'],
    about: [
      [{ t: "I'm a " }, { t: 'computer science MS student at the University of Minnesota', s: 'b' }, { t: ', in the XR & Perception Lab, advised by Prof. Victoria Interrante. My thesis asks whether the realism of a virtual evaluator changes how stressed people feel in VR, and I built the Unreal Engine study system to test it.' }],
      [{ t: 'Before the thesis I built a ' }, { t: 'mixed reality thrombectomy training prototype and a VR escape game with a MetaHuman enemy', s: 'h' }, { t: ', mostly in graduate courses. I also work as a software engineering intern at IPMD. What I like most is the point where a prototype breaks in a real build and I have to find out why.' }],
      [{ t: "I'm interested in how virtual humans and VR environments change the way people feel and behave, and in building the software and measurement setups that make those questions testable." }],
    ],
    research: {
      sub: 'MS Thesis · XR & Perception Lab',
      title: 'Does a more realistic virtual evaluator cause more stress in VR?',
      badge: 'In progress',
      image: '/images/thesis-evaluators.jpg',
      imageAlt: 'The MetaHuman evaluator on the left and the Rocketbox evaluator on the right, seated across the same desk in the same virtual meeting room',
      caption: 'The same moment of the same recorded performance, on both avatars. The room, desk and clipboard are identical, only the evaluator changes.',
      desc: 'Participants do mental arithmetic in a virtual meeting room on a Meta Quest 3. One group is watched by a MetaHuman evaluator, one by a Rocketbox evaluator, and one by nobody. By design, both evaluators play the same recorded movements and voice, which I performed myself, so the comparison is about how the evaluator looks and not what he does.',
      facts: [
        ['Groups', 'MetaHuman, Rocketbox, no evaluator'],
        ['Task', '8 minute timed arithmetic, MIST style'],
        ['Platform', 'Meta Quest 3, Unreal Engine 5.8'],
        ['Planned measures', 'STAI-6, skin conductance, heart rate'],
      ],
      designLabel: 'Study design',
      builtLabel: 'What I built in Unreal Engine 5',
      builtItems: [
        'The room and the session flow',
        'An adaptive arithmetic task with touch input',
        'In headset questionnaires and event logging',
        'A staff console for running sessions',
        'The pipeline that puts one recorded performance on both avatars',
      ],
      statusLabel: 'Status',
      status: 'The study system is built. Headset testing and data collection are still ahead, so there are no results yet.',
      link: 'Project page',
      tags: researchTags,
    },
    experience: [
      { period: 'Sep 2026 to Present', role: 'Software Engineering Intern', org: 'IPMD, Inc. · Remote', logo: 'ipmd', desc: "Built EchoSphere Music, a browser tool that reads the mood of a robot's sphere from video and plays a matching song from a labelled library, and handed it over. Now improving the speed and accessibility of XR Gallery, a WebXR gallery, through merged pull requests." },
      { period: 'Jan 2026 to Present', role: 'Graduate Researcher', org: 'XR & Perception Lab, University of Minnesota', logo: 'umn', desc: 'Advised by Prof. Victoria Interrante. I built the Unreal Engine 5 study system for my thesis, and fixed the GPU shadow map crashes, texture baking problems, facial capture integration and frame jitter that came up along the way.' },
      { period: 'Oct 2024 to Present', role: 'Lead Student Worker', org: 'UMN Dining Services', logo: 'umn', desc: 'Trained student workers, coordinated shift coverage, and communicated operational issues to supervisors.' },
      { period: 'Apr to Jul 2024', role: 'Customer Service Associate', org: 'International Bank of Azerbaijan (ABB)', logo: 'abb', desc: 'Resolved customer application, account, and payment issues through daily direct support.' },
      { period: 'Jul to Oct 2022', role: 'Unity Developer Intern', org: 'Azerbaijan Technical University', logo: 'unity', desc: 'Developed gameplay mechanics and interactive 3D prototypes in Unity and C#, taking the Sharky demo from concept to a playable build.' },
    ],
    education: [
      { period: '2024 to Spring 2027', role: 'MS in Computer Science', org: 'University of Minnesota', logo: 'umn', desc: 'Thesis track. GPA 3.8/4.0. Graduate courses in computer graphics, VR and 3D interaction, visualization, intelligent mixed reality systems, 3D drawing in XR, and robotics. Funded by the Azerbaijan State Scholarship Program.' },
      { period: '2020 to 2024', role: 'BS in Information Technology', org: 'Azerbaijan Technical University · SABAH Groups', logo: 'aztu', desc: 'Graduated with honors · GPA 97/100.' },
    ],
    badges: { progress: 'In Progress' },
    linkLabels: { code: 'View Code', demo: 'Watch Demo', live: 'Live Demo' },
    contribution: 'My contribution',
    details: { show: 'Details', hide: 'Hide details' },
    projectIntro: 'Course and personal projects across VR, graphics, AI integration, and the web. Most are on GitHub.',
    coverLabels: ['ratings', 'users', 'movies'],
    projects: projects([
      { id: 'resilience', short: 'A VR escape game where a MetaHuman enemy hunts you by sight and sound. It is where my thesis question started.', title: 'Resilience Protocol', sub: 'VR Game · Unreal Engine 5.6 · CSCI 5619', desc: "A first-person VR escape game built around stress induction. A MetaHuman enemy hunts the player by sight and sound through physics puzzles and three escalating stages, and the music changes with the enemy's state. It is also where my thesis question started. Tested informally only, with no user study." },
      { id: 'thrombectomy', short: 'Mixed reality training for steering a guidewire and catheter through vessels built from CT-A scans, made with Alex Berg.', title: 'Mixed Reality Thrombectomy Simulator', sub: 'Simulation · Algorithms · Meta Quest 3 · CSCI 5629', desc: 'A mixed reality training prototype for steering a guidewire and catheter through vessel geometry built from CT-A scans. I made it with Alex Berg.', points: ['Vessel graph navigation: 917 nodes from 3,226 centerline points, 7 bifurcations', 'Guidewire and catheter motion with exact path retracing', 'Fluoroscopy mode, clot interaction, haptics and the interface', 'Built by Alex Berg: volume rendering, DICOM loading and segmentation display'] },
      { id: 'strokes', short: 'A VR drawing tool where recorded controller motion makes each stroke move on its own, through a custom shader.', title: 'Living Strokes', sub: 'VR Drawing · GPU Animation · CSCI 8605', desc: 'A VR drawing tool where a recorded controller motion makes each stroke move on its own. The motion is baked into GPU textures and replayed by a custom HLSL vertex shader. It reproduces the controller path, not the full arm gesture.' },
      { id: 'assistant', short: 'A spatial AI assistant on Meta Quest 3 that you talk to, with live camera context.', title: 'Mixed Reality AI Assistant', sub: 'AI Integration · Voice & Vision · CSCI 5629', desc: 'A spatial AI assistant for Meta Quest 3, combining voice interaction, live camera context, and scene-aware navigation.', points: ['Speech-to-speech pipeline with Azure OpenAI and Azure Speech REST APIs', 'Function calling and live camera context'] },
      { id: 'platform', short: 'A 3D platformer built from scratch in C++ and OpenGL, with its own toon rendering pipeline.', title: 'Platform Ink: NPR Platformer', sub: 'Graphics Programming · C++ / OpenGL', desc: 'A third-person 3D platformer built from scratch, with a custom rendering, collision, and level system. The stylized pipeline combines toon shading, rim lighting, and inverted-hull outlines.' },
      { id: 'dimension', short: 'A team scrollytelling site on how demographics shape movie ratings, built on MovieLens 100K.', title: 'Dimension', sub: 'Interactive Web · Data Visualization', desc: 'A team-built scrollytelling application exploring how demographics shape movie ratings, using the MovieLens 100K dataset.', points: ['Integrated five visualizations into one frontend', 'Built the age and genre line chart, with genre toggles, tooltips, sample-size indicators and scroll-driven transitions'] },
    ]),
    skillGroups: [['Graphics & XR', skillItems.graphics], ['Research & Study Systems', researchSkills.en], ['Languages', skillItems.languages], ['Web Development', skillItems.web], ['Backend & AI', skillItems.backend], ['Tools', skillItems.tools]],
    resume: 'View Résumé',
    socialLabels: { github: 'GitHub profile', linkedin: 'LinkedIn profile', email: 'Email me' },
    contact: { title: 'Get in touch', sub: "I'm happy to talk about the thesis, research collaborations, or engineering work in XR and interactive systems.", btn: 'Send an email →' },
  },
  az: {
    role: 'XR Tədqiqatçısı və Proqram Mühəndisi',
    affiliation: 'Minnesota Universiteti · XR və Qavrayış Laboratoriyası',
    heroThesis: 'Dissertasiyama bax',
    compare: { left: 'MetaHuman', right: 'Rocketbox', hint: 'Müqayisə üçün sürüşdürün', aria: 'MetaHuman və Rocketbox qiymətləndiricilərini müqayisə edin' },
    honorsTitle: 'Mükafatlar və Maliyyələşmə',
    honors: [
      ['Azərbaycan Dövlət Təqaüd Proqramı', 'Minnesota Universitetində magistr təhsili üçün tam maliyyələşmə'],
      ['SABAH Qrupları fərqlənmə proqramı', 'Azərbaycan Texniki Universiteti, imtahanla qəbul'],
      ['Huawei Seeds for the Future, 2022', 'Azərbaycan Texniki Universitetindən seçilən 4 tələbədən biri'],
      ['Code Academy fərqlənmə diplomu', 'Buraxılış layihəsi, NFT marketplace, bağlanış mərasimində təqdimat üçün seçildi'],
    ],
    footer: 'React və Three.js ilə hazırlanıb.',
    updatesTitle: 'Son Yeniliklər',
    updates: [
      ['Noy 2026', 'Dissertasiyanın hər iki qrupu, MetaHuman və Rocketbox üçün, bir qeydə alınmış ifadan qiymətləndirici animasiyasını hazırladım.'],
      ['Okt 2026', 'Dissertasiya tədqiqat protokolunu IRB baxışına təqdim etdim.'],
      ['Sen 2026', 'IPMD-də proqram mühəndisliyi üzrə təcrübəçi kimi işə başladım.'],
      ['Yan 2026', 'XR və Qavrayış Laboratoriyasına magistr tədqiqatçısı kimi qoşuldum.'],
    ],
    interestsTitle: 'Tədqiqat Maraqları',
    interests: [
      ['Virtual insanlar və stress', 'Virtual insanın görünüşü və davranışının insanların hiss etdiyi stressi necə dəyişdiyi, virtual qiymətləndiricilər haqqında dissertasiyamdan başlayaraq.'],
      ['VR-də qarşılıqlı əlaqə və yaradıcı alətlər', '3D-də rəsm və animasiya, məsələn Living Strokes, burada qeydə alınmış hərəkət fırça izlərini xüsusi shader vasitəsilə hərəkət etdirir.'],
      ['Təlim üçün qarışıq reallıq', 'Çətin fiziki bacarıqları öyrədən simulyasiyalar, məsələn trombektomiya prototipində kateteri damarlarda irəlilətmək, və Resilience Protocol-da qəsdən stress yaradan VR.'],
      ['Tədqiqat proqramı və ölçmə', 'VR-də insan tədqiqatlarını təkrarlana bilən edən tapşırıq mühərrikləri, qeyd sistemləri, hərəkət qeydi xətləri və sensor qurğuları.'],
    ],
    tagline: 'VR sistemləri qururam və virtual qiymətləndiricinin realizminin stressi dəyişib-dəyişmədiyini araşdırıram.',
    status: 'Tədqiqat və mühəndislik imkanlarına açığam',
    navLabels: ['Haqqımda', 'Tədqiqat', 'Layihələr', 'Təcrübə', 'Təhsil', 'Bacarıqlar'],
    about: [
      [{ t: 'Mən ' }, { t: 'Minnesota Universitetində Kompüter Elmləri üzrə magistr tələbəsiyəm', s: 'b' }, { t: ', XR və Qavrayış Laboratoriyasında Prof. Victoria Interrante-nin rəhbərliyi ilə işləyirəm. Dissertasiyam virtual qiymətləndiricinin realizminin insanların VR-də hiss etdiyi stressi dəyişib-dəyişmədiyini soruşur, mən də bunu yoxlamaq üçün Unreal Engine tədqiqat sistemini qurmuşam.' }],
      [{ t: 'Dissertasiyadan əvvəl, əsasən magistr kurslarında, ' }, { t: 'qarışıq reallıqda trombektomiya təlim prototipi və MetaHuman düşməni olan VR qaçış oyunu', s: 'h' }, { t: ' hazırlamışam. Eyni zamanda IPMD-də proqram mühəndisliyi üzrə təcrübəçiyəm. Ən çox xoşuma gələn an prototipin real build-də sınıb səbəbini tapmalı olduğum andır.' }],
      [{ t: 'Virtual insanların və VR mühitlərinin insanların hiss və davranışını necə dəyişdiyi ilə, həmçinin bu sualları yoxlanıla bilən edən proqram və ölçmə sistemləri qurmaqla maraqlanıram.' }],
    ],
    research: {
      sub: 'Magistr Dissertasiyası · XR və Qavrayış Laboratoriyası',
      title: 'Daha realist virtual qiymətləndirici VR-də daha çox stress yaradırmı?',
      badge: 'Davam edir',
      image: '/images/thesis-evaluators.jpg',
      imageAlt: 'Solda MetaHuman, sağda Rocketbox qiymətləndiricisi, eyni virtual iclas otağında eyni masanın arxasında oturub',
      caption: 'Eyni qeydə alınmış ifanın eyni anı, hər iki avatarda. Otaq, masa və qovluq eynidir, yalnız qiymətləndirici dəyişir.',
      desc: 'İştirakçılar Meta Quest 3 ilə virtual iclas otağında zehni hesablama aparırlar. Bir qrupa MetaHuman qiymətləndirici, digərinə Rocketbox qiymətləndirici baxır, üçüncü qrupa isə heç kim baxmır. Dizayna görə hər iki qiymətləndirici eyni qeydə alınmış hərəkətləri və səsi (özüm ifa etmişəm) oynayır, buna görə müqayisə onun nə etdiyinə yox, necə göründüyünə aiddir.',
      facts: [
        ['Qruplar', 'MetaHuman, Rocketbox, qiymətləndiricisiz'],
        ['Tapşırıq', '8 dəqiqəlik vaxt məhdudiyyətli hesablama, MIST üslubu'],
        ['Platforma', 'Meta Quest 3, Unreal Engine 5.8'],
        ['Planlaşdırılan ölçmələr', 'STAI-6, dərinin keçiriciliyi, ürək döyüntüsü'],
      ],
      designLabel: 'Tədqiqat dizaynı',
      builtLabel: 'Unreal Engine 5-də nəyi qurmuşam',
      builtItems: [
        'Otaq və sessiya axını',
        'Toxunma ilə işləyən adaptiv hesablama tapşırığı',
        'Başlıq daxilində anketlər və hadisə qeydi',
        'Sessiyaları idarə etmək üçün işçi konsolu',
        'Bir qeydə alınmış ifanı hər iki avatara köçürən xətt',
      ],
      statusLabel: 'Vəziyyət',
      status: 'Tədqiqat sistemi qurulub. Başlıqda test və məlumat toplama hələ qarşıdadır, buna görə nəticə yoxdur.',
      link: 'Layihə səhifəsi',
      tags: researchTags,
    },
    experience: [
      { period: 'Sen 2026-dan indiyədək', role: 'Proqram Mühəndisliyi üzrə Təcrübəçi', org: 'IPMD, Inc. · Məsafədən', logo: 'ipmd', desc: 'Robotun kürəsinin rəngindən videoda əhval-ruhiyyəni oxuyan və etiketlənmiş kitabxanadan uyğun mahnı çalan brauzer aləti EchoSphere Music-i hazırlayıb təhvil vermişəm. İndi birləşdirilmiş pull request-lərlə WebXR qalereyası XR Gallery-nin sürətini və əlçatanlığını yaxşılaşdırıram.' },
      { period: 'Yan 2026-dan indiyədək', role: 'Magistr Tədqiqatçısı', org: 'XR və Qavrayış Laboratoriyası, Minnesota Universiteti', logo: 'umn', desc: 'Prof. Victoria Interrante-nin rəhbərliyi ilə. Dissertasiyam üçün Unreal Engine 5 tədqiqat sistemini qurmuş, yol boyu rast gəldiyim GPU kölgə xəritəsi çökmələrini, tekstur bişirmə problemlərini, üz hərəkətlərinin inteqrasiyasını və kadr titrəməsini həll etmişəm.' },
      { period: 'Okt 2024-dən indiyədək', role: 'Aparıcı Tələbə İşçi', org: 'Minnesota Universitetinin Qidalanma Xidməti', logo: 'umn', desc: 'Tələbə işçilərə təlim keçmiş, növbələrdə işçi təminatını əlaqələndirmiş və əməliyyat problemlərini rəhbərlərə çatdırmışam.' },
      { period: 'Apr və İyl 2024 arası', role: 'Müştəri Xidmətləri üzrə Əməkdaş', org: 'Azərbaycan Beynəlxalq Bankı (ABB)', logo: 'abb', desc: 'Gündəlik birbaşa dəstək vasitəsilə müştərilərin müraciət, hesab və ödəniş problemlərini həll etmişəm.' },
      { period: 'İyl və Okt 2022 arası', role: 'Unity Tərtibatçısı, Təcrübəçi', org: 'Azərbaycan Texniki Universiteti', logo: 'unity', desc: 'Unity və C# ilə oyun mexanikaları və interaktiv 3D prototiplər hazırlamış, Sharky demosunu ideyadan oynanıla bilən versiyaya çatdırmışam.' },
    ],
    education: [
      { period: '2024-dən 2027 yazınadək', role: 'Kompüter Elmləri üzrə Magistr', org: 'Minnesota Universiteti', logo: 'umn', desc: 'Dissertasiya istiqaməti. GPA 3.8/4.0. Kompüter qrafikası, VR və 3D qarşılıqlı əlaqə, vizuallaşdırma, ağıllı qarışıq reallıq sistemləri, XR-də 3D rəsm və robototexnika üzrə magistr kursları. Azərbaycan Dövlət Təqaüd Proqramı ilə maliyyələşir.' },
      { period: '2020-dən 2024-ə qədər', role: 'İnformasiya Texnologiyaları üzrə Bakalavr', org: 'Azərbaycan Texniki Universiteti · SABAH Qrupları', logo: 'aztu', desc: 'Fərqlənmə ilə məzun olmuşam · Orta bal: 97/100.' },
    ],
    badges: { progress: 'Davam edir' },
    linkLabels: { code: 'Koda bax', demo: 'Videoya bax', live: 'Canlı demo' },
    contribution: 'Mənim töhfəm',
    details: { show: 'Ətraflı', hide: 'Gizlət' },
    projectIntro: 'VR, qrafika, süni intellekt inteqrasiyası və veb üzrə kurs və şəxsi layihələr. Çoxu GitHub-dadır.',
    coverLabels: ['qiymətləndirmə', 'istifadəçi', 'film'],
    projects: projects([
      { id: 'resilience', short: 'MetaHuman düşmənin sizi görmə və eşitmə ilə təqib etdiyi VR qaçış oyunu. Dissertasiya sualım buradan başladı.', title: 'Resilience Protocol', sub: 'VR Oyunu · Unreal Engine 5.6 · CSCI 5619', desc: 'Stress yaratmaq məqsədi ilə hazırlanmış birinci şəxsdən VR qaçış oyunu. MetaHuman düşmən oyunçunu görmə və eşitmə ilə təqib edir, fizika tapmacalarından və üç gərginləşən mərhələdən keçir, musiqi isə düşmənin vəziyyətinə görə dəyişir. Dissertasiya sualım da buradan başladı. Yalnız qeyri-rəsmi sınaqdan keçib, istifadəçi tədqiqatı yoxdur.' },
      { id: 'thrombectomy', short: 'CT-A skanlarından qurulmuş damarlarda tel və kateteri idarə etmək üçün qarışıq reallıq təlimi, Alex Berg ilə birlikdə.', title: 'Qarışıq Reallıq Trombektomiya Simulyatoru', sub: 'Simulyasiya · Alqoritmlər · Meta Quest 3 · CSCI 5629', desc: 'CT-A skanlarından qurulmuş damar həndəsəsində bələdçi teli və kateteri idarə etmək üçün qarışıq reallıq təlim prototipi. Alex Berg ilə birlikdə hazırlamışam.', points: ['Damar qrafı üzrə naviqasiya: 3226 mərkəz xətti nöqtəsindən 917 düyün, 7 şaxələnmə', 'Dəqiq geri çəkilmə ilə tel və kateter hərəkəti', 'Flüoroskopiya rejimi, laxtalanma ilə qarşılıqlı əlaqə, haptika və interfeys', 'Alex Berg hazırlayıb: həcm renderi, DICOM yüklənməsi və seqmentasiya göstərilməsi'] },
      { id: 'strokes', short: 'Qeydə alınmış nəzarətçi hərəkətinin xüsusi shader ilə hər fırça izini hərəkət etdirdiyi VR rəsm aləti.', title: 'Living Strokes', sub: 'VR Rəsm Aləti · GPU Animasiyası · CSCI 8605', desc: 'Qeydə alınmış nəzarətçi hərəkətinin hər fırça izini özbaşına hərəkət etdirdiyi VR rəsm aləti. Hərəkət GPU teksturalarına yazılır və xüsusi HLSL vertex shader ilə təkrarlanır. Nəzarətçinin yolunu təkrarlayır, qolun tam jestini yox.' },
      { id: 'assistant', short: 'Meta Quest 3 üçün danışa biləcəyiniz, canlı kamera görüntüsündən istifadə edən məkan AI köməkçisi.', title: 'Qarışıq Reallıq AI Köməkçisi', sub: 'AI İnteqrasiyası · Səs və Görüntü · CSCI 5629', desc: 'Meta Quest 3 üçün səsli qarşılıqlı əlaqəni, canlı kamera görüntüsünü və məkan məlumatlarına əsaslanan naviqasiyanı birləşdirən süni intellekt köməkçisi.', points: ['Azure OpenAI və Azure Speech REST API-ləri ilə səsdən səsə emal sistemi', 'Funksiya çağırışları və canlı kamera məlumatları'] },
      { id: 'platform', short: 'C++ və OpenGL ilə sıfırdan qurulmuş, öz toon render xətti olan 3D platformer.', title: 'Platform Ink: NPR Platformer', sub: 'Qrafika Proqramlaşdırması · C++ / OpenGL', desc: 'Xüsusi render, kolliziya və səviyyə sistemi ilə sıfırdan hazırlanmış üçüncü şəxsdən 3D platformer. Stilizə edilmiş render xətti toon kölgələndirməsini, kənar işıqlandırmasını və tərs səth konturlarını birləşdirir.' },
      { id: 'dimension', short: 'Demoqrafiyanın film reytinqlərinə təsiri haqqında MovieLens 100K əsasında komanda scrollytelling saytı.', title: 'Dimension', sub: 'İnteraktiv Veb · Verilənlərin Vizuallaşdırılması', desc: 'MovieLens 100K verilənlər dəsti əsasında demoqrafik xüsusiyyətlərin film qiymətləndirmələrinə təsirini araşdıran, səhifə sürüşdürüldükcə hekayəni açan komanda layihəsi.', points: ['Beş vizuallaşdırmanı vahid interfeysdə birləşdirmişəm', 'Janr seçimləri, ipucları, nümunə sayı göstəriciləri və sürüşdürmə ilə keçidləri olan yaş və janr xətt qrafikini hazırlamışam'] },
    ]),
    skillGroups: [['Qrafika və XR', skillItems.graphics], ['Tədqiqat və Sistemlər', researchSkills.az], ['Proqramlaşdırma Dilləri', skillItems.languages], ['Veb Proqramlaşdırma', skillItems.web], ['Backend və Süni İntellekt', skillItems.backend], ['Alətlər', skillItems.tools]],
    resume: 'CV-yə bax',
    socialLabels: { github: 'GitHub profilim', linkedin: 'LinkedIn profilim', email: 'E-poçt göndər' },
    contact: { title: 'Əlaqə saxlayın', sub: 'Dissertasiya, tədqiqat əməkdaşlığı və XR ilə interaktiv sistemlər üzrə mühəndislik işi barədə söhbət etməyə şadam.', btn: 'E-poçt göndər →' },
  },
};
