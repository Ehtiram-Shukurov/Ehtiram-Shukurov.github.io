const GH = 'https://github.com/Ehtiram-Shukurov';
const RAW = 'https://raw.githubusercontent.com/Ehtiram-Shukurov';

// The thesis project page lives in the virtual-evaluator-showcase repo.
// Set SHOWCASE_LIVE to false if that page is taken offline.
export const SHOWCASE_URL = 'https://ehtiram-shukurov.github.io/virtual-evaluator-showcase/';
export const SHOWCASE_LIVE = true;
const THESIS_VIDEO = 'https://youtu.be/DKo86tqqKJU';

// Hero photo. Leave empty for now. When ready, put the image in public/images/
// and set the path here, for example: '/images/ezra.jpg'
export const HERO_PHOTO = '';

const projectLinks = {
  dimension: { github: `${GH}/movie-ratings-scrollytelling`, live: 'https://ehtiram-shukurov.github.io/movie-ratings-scrollytelling/', cover: 'dimension', tags: ['SvelteKit', 'D3.js', 'TypeScript'] },
  resilience: { github: `${GH}/ResilienceProtocol`, demo: 'https://youtu.be/MzoG5nX5VU8', image: '/images/projects/resilience.webp', still: '/images/projects/resilience.jpg', tags: ['Unreal Engine 5', 'MetaHuman', 'Blueprints', 'PC VR'], featured: true },
  thrombectomy: { github: `${GH}/mixed-reality-thrombectomy-simulation`, demo: 'https://youtu.be/WMqLV6-o-No', image: '/images/projects/thrombectomy.webp', still: '/images/projects/thrombectomy.jpg', tags: ['Unity', 'C#', 'HLSL', 'Meta Quest 3', 'Mixed Reality'] },
  assistant: { github: `${GH}/mixed-reality-visualizations`, image: `${RAW}/mixed-reality-visualizations/main/media/a5.png`, tags: ['Unity', 'C#', 'Azure OpenAI', 'REST APIs', 'Mixed Reality'] },
  strokes: { github: `${GH}/living-strokes`, demo: 'https://youtu.be/s8mK_PeMQ7c', image: '/images/projects/strokes.webp', still: '/images/projects/strokes.jpg', tags: ['Unity', 'HLSL', 'C#', 'Meta Quest 3', 'Mixed Reality'] },
  platform: { github: `${GH}/platform-ink-npr-platformer`, image: `${RAW}/platform-ink-npr-platformer/main/media/level.png`, tags: ['C++', 'OpenGL', 'GLSL', 'SDL3'] },
};
const projects = (items) => items.map(p => ({ ...projectLinks[p.id], ...p }));

const researchTags = ['Unreal Engine 5', 'MetaHuman', 'Meta Quest 3', 'Python'];

const skillItems = {
  xr: ['Unreal Engine 5', 'Unity', 'MetaHuman', 'Meta Quest 3'],
  graphics: ['HLSL / GLSL', 'OpenGL', 'Three.js / WebXR', 'Blender'],
  programming: ['C++', 'C#', 'Python', 'TypeScript', 'JavaScript', 'SQL'],
  web: ['Svelte / SvelteKit', 'React', 'D3.js', 'Azure OpenAI', 'Azure Speech'],
};

export const CONTENT = {
  en: {
    firstName: 'Ehtiram',
    lastName: 'Shukurov',
    role: 'XR Researcher & Software Engineer',
    affiliation: 'MS Computer Science, University of Minnesota',
    navLabels: ['About', 'Research', 'Projects', 'Experience', 'Education', 'Skills'],
    about: [
      [{ t: "I'm a computer science MS student at the University of Minnesota, advised by Prof. Victoria Interrante. " }, { t: 'I study how virtual humans and virtual environments affect the people inside them, and I build the systems to test it.', s: 'b' }],
      [{ t: 'My thesis asks whether a virtual evaluator has to look real to make you stressed. I built the study in Unreal Engine 5 for Meta Quest 3, from the task engine to the animated evaluators. I have also built a mixed reality thrombectomy training prototype and a VR escape game designed to induce stress.' }],
    ],
    interestsTitle: 'Research interests',
    interests: [
      'Virtual humans: how their appearance and behavior affect stress, presence and performance',
      'Simulation and interaction in virtual and mixed reality',
      'AI-driven characters',
    ],
    heroThesis: 'Visit my thesis project page',
    heroThesisSub: 'Virtual evaluator realism and stress in VR',
    resume: 'View CV',
    status: 'Open to research and engineering opportunities',
    research: {
      sub: 'MS thesis, advised by Prof. Victoria Interrante',
      title: 'Does a more realistic virtual evaluator cause more stress in VR?',
      badge: 'In progress',
      demo: THESIS_VIDEO,
      image: '/images/thesis.webp',
      still: '/images/thesis.jpg',
      thumb: '/images/thesis-thumb.jpg',
      imageAlt: 'The faces of the MetaHuman evaluator and the Rocketbox evaluator, each shown first as a wireframe and then finished',
      desc: 'Participants solve timed arithmetic on a Meta Quest 3 while a MetaHuman evaluator, a Rocketbox evaluator or nobody sits across the table. Both evaluators play the same voice and movements, so the intended difference is only how they look.',
      statusLabel: 'Status',
      status: 'The protocol is under IRB review, with data collection planned for Spring 2027.',
      link: 'Project page',
      tags: researchTags,
    },
    experience: [
      { period: 'Sep to Dec 2026', role: 'Software Engineering Intern', org: 'IPMD, Inc. · Remote', logo: 'ipmd', points: [
        'Improved performance and interaction in a WebXR art gallery (58 works, 10 rooms) used on phones, desktops and VR.',
        'Raised frame rate from 97 to 142 fps on integrated laptop graphics and from 9 to 40 fps on a mid-range phone, and about halved artwork memory.',
        "Built a browser tool that reads a mood from a robot's light color in video and plays a matching song.",
      ] },
      { period: 'Spring 2026 to Present', role: 'Graduate Researcher', org: 'University of Minnesota', logo: 'umn', points: [
        'Designed a three group study with my advisor on virtual evaluator realism and stress.',
        'Built the study system in Unreal Engine 5 for Meta Quest 3: task engine, facial capture and animation, hand input, staff console and logging.',
        'Drafted the IRB protocol, submitted in October 2026 and pending approval.',
      ] },
      { period: 'Oct 2024 to Dec 2026', role: 'Lead Student Worker', org: 'UMN Dining Services', logo: 'umn', points: [
        'Trained student workers and coordinated shift coverage.',
        'Brought operational problems to supervisors.',
      ] },
      { period: 'Apr to Jul 2024', role: 'Customer Service Associate', org: 'International Bank of Azerbaijan (ABB)', logo: 'abb', desc: 'Resolved customer application, account and payment issues through daily direct support.' },
      { period: 'Jul to Oct 2022', role: 'Unity Developer Intern', org: 'Azerbaijan Technical University', logo: 'unity', points: [
        'Built the demo game Sharky alone in Unity and C#: mechanics, UI and level design.',
        'Learned the basics of Blender along the way.',
      ] },
    ],
    education: [
      { period: '2024 to Spring 2027', role: 'MS in Computer Science', org: 'University of Minnesota', logo: 'umn', desc: 'GPA 3.8/4.0. Coursework (all A): Computer Graphics, VR and 3D Interaction, Visualization, Intelligent Mixed Reality Systems, 3D Drawing in XR, Robotics. Funded by the Azerbaijan State Scholarship Program.' },
      { period: '2020 to 2024', role: 'BS in Information Technology', org: 'Azerbaijan Technical University', logo: 'aztu', desc: 'SABAH Groups honors program. Graduated with honors, 97/100.' },
    ],
    badges: { progress: 'In Progress' },
    linkLabels: { code: 'View Code', demo: 'Watch video', live: 'Live Demo' },
    contribution: 'My contribution',
    details: { show: 'Details', hide: 'Hide details' },
    projectIntro: 'Course and personal projects across VR, graphics, AI integration, and the web. Most are on GitHub.',
    coverLabels: ['ratings', 'users', 'movies'],
    projects: projects([
      { id: 'resilience', short: 'A PC VR escape room where a MetaHuman enemy hunts you by sight. It is where my thesis question started.', title: 'Resilience Protocol', sub: 'VR Game · Unreal Engine 5.6 · CSCI 5619', desc: 'A first-person escape room built around stress. You restore the power, collect a door code and match paintings while a MetaHuman enemy patrols and chases what it sees, and the music changes when it spots you. Only I and a few friends have tried it, with no user study.' },
      { id: 'thrombectomy', short: 'Practice removing the clot that causes a stroke, on a hologram made from a real CT scan. Made with Alex Berg.', title: 'Mixed Reality Thrombectomy Simulator', sub: 'Simulation · Algorithms · Meta Quest 3 · CSCI 5629', desc: 'You find the clot with dye, steer the wire through the vessels, follow with the catheter and pull the clot out with a stent. It is a prototype that shows the workflow, not a medical device, and the scan covers the body rather than the brain.', points: ['Vessel graph from the same scan: 917 nodes, 7 forks', 'Wire and catheter simulation, dye, X-ray monitor, haptics and the interface', 'Tutorial, three cases and a result card', 'Built by Alex Berg: DICOM loading, volume rendering and segmentation views'] },
      { id: 'strokes', short: 'Draw a line in the air, show it how to move, and it keeps moving that way.', title: 'Living Strokes', sub: 'Mixed Reality Drawing · GPU Animation · CSCI 8605', desc: 'A drawing app for Meta Quest 3. You draw a stroke, perform a movement, and the stroke repeats it in one of four styles. The motion is computed once per recording and played by a custom HLSL vertex shader, which held 72 fps with 100 moving strokes in a single test.' },
      { id: 'assistant', short: 'A spatial AI assistant on Meta Quest 3 that you talk to, with live camera context.', title: 'Mixed Reality AI Assistant', sub: 'AI Integration · Voice & Vision · CSCI 5629', desc: 'A spatial AI assistant for Meta Quest 3, combining voice interaction, live camera context, and scene-aware navigation.', points: ['Speech-to-speech pipeline with Azure OpenAI and Azure Speech REST APIs', 'Function calling and live camera context'] },
      { id: 'platform', short: 'A 3D platformer built from scratch in C++ and OpenGL, with its own toon rendering pipeline.', title: 'Platform Ink: NPR Platformer', sub: 'Graphics Programming · C++ / OpenGL', desc: 'A third-person 3D platformer built from scratch, with a custom rendering, collision, and level system. The stylized pipeline combines toon shading, rim lighting, and inverted-hull outlines.' },
      { id: 'dimension', short: 'A team scrollytelling site on how demographics shape movie ratings, built on MovieLens 100K.', title: 'Dimension', sub: 'Interactive Web · Data Visualization', desc: 'A team-built scrollytelling application exploring how demographics shape movie ratings, using the MovieLens 100K dataset.', points: ['Integrated five visualizations into one frontend', 'Built the age and genre line chart, with genre toggles, tooltips, sample-size indicators and scroll-driven transitions'] },
    ]),
    skillGroups: [['XR', skillItems.xr], ['Graphics', skillItems.graphics], ['Programming', skillItems.programming], ['Web & AI', skillItems.web], ['Spoken languages', ['Azerbaijani (native)', 'English (fluent)', 'Turkish (proficient)']]],
    socialLabels: { github: 'GitHub profile', linkedin: 'LinkedIn profile', email: 'Email me' },
    contact: { title: 'Get in touch', sub: "I'm happy to talk about the thesis, research collaborations, or engineering work in XR and interactive systems.", btn: 'Send an email →' },
    footer: 'Built with React.',
  },
  az: {
    firstName: 'Ehtiram',
    lastName: 'Şükürov',
    role: 'XR tədqiqatçısı və proqram mühəndisi',
    affiliation: 'Minnesota Universiteti, kompüter elmləri üzrə magistratura',
    navLabels: ['Haqqımda', 'Tədqiqat', 'Layihələr', 'Təcrübə', 'Təhsil', 'Bacarıqlar'],
    about: [
      [{ t: 'Minnesota Universitetində kompüter elmləri üzrə magistr tələbəsiyəm, elmi rəhbərim Prof. Victoria Interrante-dir. ' }, { t: 'Virtual insanların və virtual mühitlərin onların içində olan adamlara necə təsir etdiyini araşdırıram və bunu yoxlamaq üçün sistemlər qururam.', s: 'b' }],
      [{ t: 'Dissertasiyam belə bir sual verir: insanı stresə salmaq üçün virtual qiymətləndirici real görünməlidirmi? Tədqiqatı Meta Quest 3 üçün Unreal Engine 5-də qurmuşam, tapşırıq mühərrikindən animasiyalı qiymətləndiricilərə qədər. Bundan əlavə, qarışıq reallıqda trombektomiya təlim prototipi və stress yaratmaq üçün hazırlanmış VR qaçış oyunu qurmuşam.' }],
    ],
    interestsTitle: 'Tədqiqat maraqları',
    interests: [
      'Virtual insanlar: onların görünüşü və davranışı stressə, iştirak hissinə və nəticəyə necə təsir edir',
      'Virtual və qarışıq reallıqda simulyasiya və qarşılıqlı əlaqə',
      'Süni intellektlə idarə olunan personajlar',
    ],
    heroThesis: 'Dissertasiya layihəmin səhifəsinə keçin',
    heroThesisSub: 'VR-də virtual qiymətləndiricinin realizmi və stress',
    resume: 'CV-yə baxın',
    status: 'Tədqiqat və mühəndislik imkanlarına açığam',
    research: {
      sub: 'Magistr dissertasiyası, elmi rəhbər Prof. Victoria Interrante',
      title: 'Daha realist virtual qiymətləndirici VR-də daha çox stress yaradırmı?',
      badge: 'Davam edir',
      demo: THESIS_VIDEO,
      image: '/images/thesis.webp',
      still: '/images/thesis.jpg',
      thumb: '/images/thesis-thumb.jpg',
      imageAlt: 'MetaHuman və Rocketbox qiymətləndiricilərinin üzləri, əvvəlcə tor model, sonra hazır görünüş',
      desc: 'İştirakçılar Meta Quest 3 ilə vaxt məhdudiyyəti olan hesablamaları həll edirlər. Masanın qarşı tərəfində MetaHuman qiymətləndirici, Rocketbox qiymətləndirici oturur, ya da heç kim oturmur. Hər iki qiymətləndirici eyni səsi və eyni hərəkətləri oynadır, buna görə nəzərdə tutulan yeganə fərq onların görünüşüdür.',
      statusLabel: 'Vəziyyət',
      status: 'Protokol etika komissiyasının (IRB) baxışındadır, məlumat toplanması 2027-ci ilin yazında planlaşdırılır.',
      link: 'Layihə səhifəsi',
      tags: researchTags,
    },
    experience: [
      { period: '2026, sentyabr və dekabr arası', role: 'Proqram mühəndisliyi üzrə təcrübəçi', org: 'IPMD, Inc. · Distant', logo: 'ipmd', points: [
        'Telefonda, kompüterdə və VR-da açılan WebXR sənət qalereyasının (58 əsər, 10 otaq) sürətini və istifadəsini yaxşılaşdırdım.',
        'Noutbukun inteqrasiya olunmuş qrafikasında kadr sayını 97-dən 142-yə, orta səviyyəli telefonda 9-dan 40-a qaldırdım və əsərlərin yaddaş istifadəsini təxminən iki dəfə azaltdım.',
        'Videoda robotun işıq rəngindən əhval-ruhiyyəni oxuyan və uyğun mahnı çalan brauzer aləti hazırladım.',
      ] },
      { period: '2026, yaz, davam edir', role: 'Magistr tədqiqatçısı', org: 'Minnesota Universiteti', logo: 'umn', points: [
        'Elmi rəhbərimlə virtual qiymətləndiricinin realizmi və stress barədə üç qruplu tədqiqat dizayn etdim.',
        'Meta Quest 3 üçün Unreal Engine 5-də tədqiqat sistemini qurdum: tapşırıq mühərriki, üz hərəkətlərinin qeydi və animasiya, əl ilə idarəetmə, işçi konsolu və qeyd sistemi.',
        'IRB protokolunun layihəsini hazırladım, 2026-cı ilin oktyabrında təqdim olundu və təsdiq gözlənilir.',
      ] },
      { period: '2024-cü ilin oktyabrından 2026-cı ilin dekabrına qədər', role: 'Baş tələbə işçi', org: 'Minnesota Universitetinin qidalanma xidməti', logo: 'umn', points: [
        'Tələbə işçiləri öyrətmişəm və növbələrdə kimin işləyəcəyini əlaqələndirmişəm.',
        'İş zamanı yaranan problemləri rəhbərlərə çatdırmışam.',
      ] },
      { period: '2024, aprel və iyul arası', role: 'Müştəri xidməti əməkdaşı', org: 'Azərbaycan Beynəlxalq Bankı (ABB)', logo: 'abb', desc: 'Müştərilərin müraciət, hesab və ödəniş problemlərini gündəlik birbaşa dəstək ilə həll etmişəm.' },
      { period: '2022, iyul və oktyabr arası', role: 'Unity tərtibatçısı (təcrübəçi)', org: 'Azərbaycan Texniki Universiteti', logo: 'unity', points: [
        'Sharky demo oyununu Unity və C# ilə tək hazırlamışam: oyun mexanikaları, interfeys və səviyyə dizaynı.',
        'Bu müddətdə Blender-in əsaslarını öyrənmişəm.',
      ] },
    ],
    education: [
      { period: '2024-cü ildən, 2027-ci ilin yazına qədər', role: 'Kompüter elmləri üzrə magistr', org: 'Minnesota Universiteti', logo: 'umn', desc: 'GPA 3.8/4.0. Kurslar (hamısı A): kompüter qrafikası, VR və 3D qarşılıqlı əlaqə, vizuallaşdırma, intellektual qarışıq reallıq sistemləri, XR-də 3D rəsm, robototexnika. Azərbaycan Dövlət Təqaüd Proqramı ilə maliyyələşdirilir.' },
      { period: '2020 və 2024-cü illər', role: 'İnformasiya texnologiyaları üzrə bakalavr', org: 'Azərbaycan Texniki Universiteti', logo: 'aztu', desc: 'SABAH Qrupları fərqlənmə proqramı. Fərqlənmə ilə məzun oldum, 97/100.' },
    ],
    badges: { progress: 'Davam edir' },
    linkLabels: { code: 'Koda baxın', demo: 'Videoya baxın', live: 'Canlı demo' },
    contribution: 'Mənim töhfəm',
    details: { show: 'Ətraflı', hide: 'Gizlət' },
    projectIntro: 'VR, qrafika, süni intellekt inteqrasiyası və veb üzrə kurs və şəxsi layihələr. Çoxu GitHub-dadır.',
    coverLabels: ['qiymət', 'istifadəçi', 'film'],
    projects: projects([
      { id: 'resilience', short: 'MetaHuman düşmənin sizi görərək təqib etdiyi PC VR qaçış otağı. Dissertasiya sualım buradan yaranıb.', title: 'Resilience Protocol', sub: 'VR oyunu · Unreal Engine 5.6 · CSCI 5619', desc: 'Stress üzərində qurulmuş birinci şəxsdən qaçış otağı. Siz işığı bərpa edir, qapı kodunu toplayır və rəsmləri uyğunlaşdırırsınız, MetaHuman düşmən isə gəzir və gördüyünü qovur, sizi görəndə musiqi dəyişir. Onu yalnız mən və bir neçə dostum sınamışıq, istifadəçi tədqiqatı aparılmayıb.' },
      { id: 'thrombectomy', short: 'Real CT skanından yaradılmış holoqramda insult törədən laxtanı çıxarmağın addımlarını məşq edin. Alex Berg ilə birlikdə.', title: 'Qarışıq reallıqda trombektomiya simulyatoru', sub: 'Simulyasiya · Alqoritmlər · Meta Quest 3 · CSCI 5629', desc: 'Siz boya ilə laxtanı tapır, teli damarlar boyu yönəldir, kateterlə onu izləyir və laxtanı stentlə çıxarırsınız. Bu, iş ardıcıllığını göstərən prototipdir, tibbi cihaz deyil, skan isə beyni yox, bədəni əhatə edir.', points: ['Eyni skandan damar qrafı: 917 düyün, 7 şaxələnmə', 'Tel və kateter simulyasiyası, boya, rentgen monitoru, haptika və interfeys', 'Təlimat, üç hal və nəticə kartı', 'Alex Berg hazırlayıb: DICOM yükləmə, həcm renderi və seqmentasiya görünüşləri'] },
      { id: 'strokes', short: 'Havada xətt çəkin, necə hərəkət etməli olduğunu göstərin, o da elə hərəkət etməyə davam edəcək.', title: 'Living Strokes', sub: 'Qarışıq reallıqda rəsm · GPU animasiyası · CSCI 8605', desc: 'Meta Quest 3 üçün rəsm tətbiqi. Xətt çəkirsiniz, hərəkət göstərirsiniz və xətt onu dörd üslubdan birində təkrarlayır. Hərəkət hər qeyd üçün bir dəfə hesablanır və xüsusi HLSL vertex shader ilə oynadılır, bir sınaqda 100 hərəkətli xəttlə 72 kadr/saniyə saxlayıb.' },
      { id: 'assistant', short: 'Meta Quest 3-də danışa biləcəyiniz, canlı kamera görüntüsündən istifadə edən süni intellekt köməkçisi.', title: 'Qarışıq reallıq AI köməkçisi', sub: 'AI inteqrasiyası · Səs və görüntü · CSCI 5629', desc: 'Meta Quest 3 üçün səsli qarşılıqlı əlaqəni, canlı kamera görüntüsünü və səhnəyə uyğun naviqasiyanı birləşdirən məkan köməkçisi.', points: ['Azure OpenAI və Azure Speech REST API-ləri ilə nitqdən nitqə emal sistemi', 'Funksiya çağırışları və canlı kamera görüntüsü'] },
      { id: 'platform', short: 'C++ və OpenGL ilə sıfırdan yazılmış, öz toon render sistemi olan 3D platformer.', title: 'Platform Ink: NPR platformer', sub: 'Qrafika proqramlaşdırması · C++ / OpenGL', desc: 'Render, toqquşma və səviyyə sistemi sıfırdan yazılmış üçüncü şəxsdən 3D platformer. Stilizə edilmiş render toon kölgələndirmə, kənar işığı və konturları birləşdirir.' },
      { id: 'dimension', short: 'Demoqrafik göstəricilərin film reytinqlərinə təsirini araşdıran, MovieLens 100K əsasında komanda saytı.', title: 'Dimension', sub: 'İnteraktiv veb · Məlumatların vizuallaşdırılması', desc: 'MovieLens 100K məlumat toplusu əsasında demoqrafik göstəricilərin film reytinqlərinə təsirini araşdıran, səhifə sürüşdürüldükcə hekayə açılan komanda layihəsi.', points: ['Beş vizuallaşdırmanı vahid interfeysdə birləşdirmişəm', 'Janr seçimləri, ipucları, nümunə sayı göstəriciləri və sürüşdürmə keçidləri olan yaş və janr xətt qrafikini hazırlamışam'] },
    ]),
    skillGroups: [['XR', skillItems.xr], ['Qrafika', skillItems.graphics], ['Proqramlaşdırma', skillItems.programming], ['Veb və süni intellekt', skillItems.web], ['Danışıq dilləri', ['Azərbaycan dili (ana dili)', 'İngilis dili (sərbəst)', 'Türk dili (yaxşı)']]],
    socialLabels: { github: 'GitHub profilim', linkedin: 'LinkedIn profilim', email: 'E-poçt göndərin' },
    contact: { title: 'Əlaqə saxlayın', sub: 'Dissertasiyam, tədqiqat əməkdaşlığı və ya XR və interaktiv sistemlər üzrə mühəndislik işi barədə danışmağa şadam.', btn: 'E-poçt göndərin →' },
    footer: 'React ilə hazırlanıb.',
  },
};
