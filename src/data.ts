export type Pair = [string,string];
export const config = { whatsapp: '', phone: '', email: '', address: '', facebook: 'https://www.facebook.com/share/1HthLSaD6s/', bookPrice: null, officialLogo: '', bookCover: '/assets/book-reference.webp' };
export const nav: Pair[] = [['الرئيسية','Accueil'],['عن التعاونية','À propos'],['خدماتنا','Services'],['السلالات','Races'],['الملقحون','Annuaire'],['دليل الملقح','Le guide'],['نصائح','Conseils']];
export const navIds=['home','about','services','breeds','directory','book','articles'];
export const services: {name:Pair; description:Pair;icon:string}[] = [
{name:['التلقيح الاصطناعي','Insémination artificielle'],description:['خدمة ميدانية تراعي احتياجات قطيعك، بتنسيق مع الملقح في منطقتك.','Une intervention de terrain adaptée à votre élevage, coordonnée avec un inséminateur de votre région.'],icon:'syringe'},
{name:['تحسين السلالات','Amélioration génétique'],description:['مواكبة اختيار السلالة بما يناسب أهداف التربية والإنتاج.','Un accompagnement dans le choix des races selon vos objectifs d’élevage.'],icon:'dna'},
{name:['توفير الجرعات','Distribution de semences'],description:['استفسر عن الجرعات والسلالات المتاحة لدى التعاونية.','Renseignez-vous sur les doses et les races disponibles auprès de la coopérative.'],icon:'flask'},
{name:['متابعة التكاثر','Suivi de reproduction'],description:['تنظيم المتابعة والتدخلات مع مهني مؤهل.','Organisez le suivi et les interventions avec un professionnel qualifié.'],icon:'calendar'},
{name:['الاستشارة والتأطير','Conseil et accompagnement'],description:['مواكبة تقنية قريبة من المربين، وفق احتياجات كل ضيعة.','Un accompagnement technique de proximité, selon les besoins de chaque exploitation.'],icon:'headset'},
{name:['الدعم والتكوين','Appui et formation'],description:['تطوير المعارف والممارسات المهنية في مجال تربية الماشية.','Développer les connaissances et les pratiques professionnelles en élevage.'],icon:'school'}];
export const breeds: {name:Pair;type:Pair;description:Pair}[]=[
{name:['هولشتاين','Holstein'],type:['سلالة حليبية','Race laitière'],description:['سلالة معروفة بتوجهها الحليبي. يناقش اختيارها مع المختص حسب التغذية وظروف الضيعة.','Une race à orientation laitière. Son choix se discute avec un spécialiste selon l’alimentation et les conditions d’élevage.']},
{name:['مونبيليار','Montbéliarde'],type:['سلالة مزدوجة الغرض','Race mixte'],description:['سلالة مزدوجة الغرض. الملاءمة مع قطيعك تحتاج تقييماً مهنياً.','Une race mixte dont l’adaptation à votre troupeau nécessite une évaluation professionnelle.']},
{name:['ليموزين','Limousine'],type:['سلالة لحمية','Race à viande'],description:['سلالة ذات توجه لحمي. استفسر عن خيارات التزاوج المتاحة.','Une race à orientation bouchère. Renseignez-vous sur les options de croisement disponibles.']},
{name:['شارولي','Charolaise'],type:['سلالة لحمية','Race à viande'],description:['سلالة لحمية ذات لون فاتح. يحدد المختص مدى مناسبتها لقطيعك.','Une race bouchère à robe claire. Un spécialiste évalue sa pertinence pour votre troupeau.']},
{name:['بيمونتيز','Piémontaise'],type:['سلالة لحمية','Race à viande'],description:['سلالة ذات توجه لحمي. اختيار الجرعة يعتمد على خصائص الأنثى وأهداف المربي.','Une race à viande. Le choix des doses dépend de la femelle et des objectifs de l’éleveur.']},
{name:['أنغوس','Angus'],type:['سلالة لحمية','Race à viande'],description:['سلالة لحمية. اطلب استشارة لتقييم شروط التربية والتزاوج.','Une race bouchère. Demandez conseil pour évaluer les conditions d’élevage et de croisement.']},
{name:['بلوند داكيتان','Blonde d’Aquitaine'],type:['سلالة لحمية','Race à viande'],description:['سلالة لحمية بلون قمحي. تواصل معنا لمناقشة ملاءمتها وأهدافك.','Une race bouchère à robe blonde. Contactez-nous pour discuter de son adaptation à vos objectifs.']},
{name:['فليكفي','Fleckvieh'],type:['سلالة مزدوجة الغرض','Race mixte'],description:['سلالة مزدوجة الغرض. التوفر وخصائص الجرعات يؤكدان عند الطلب.','Une race mixte. La disponibilité et les caractéristiques des doses sont à confirmer sur demande.']},
{name:['الأبيض الأزرق البلجيكي','Blanc Bleu Belge'],type:['سلالة لحمية','Race à viande'],description:['اختيار هذه السلالة يحتاج استشارة مهنية وتقييماً لظروف القطيع.','Le choix de cette race nécessite un conseil professionnel et une évaluation du troupeau.']}];
// HCP, RGPH 2024 administrative geography: https://www.hcp.ma/downloads/RGPH-2024_t22752.html
export const regions: {name:Pair;provinces:string[]}[]=[
{name:['طنجة تطوان الحسيمة','Tanger-Tétouan-Al Hoceïma'],provinces:['Tanger-Assilah','M’diq-Fnideq','Tétouan','Fahs-Anjra','Larache','Al Hoceïma','Chefchaouen','Ouezzane']},
{name:['الشرق','Oriental'],provinces:['Oujda-Angad','Nador','Driouch','Jerada','Berkane','Taourirt','Guercif','Figuig']},
{name:['فاس مكناس','Fès-Meknès'],provinces:['Fès','Meknès','El Hajeb','Ifrane','Moulay Yacoub','Sefrou','Boulemane','Taounate','Taza']},
{name:['الرباط سلا القنيطرة','Rabat-Salé-Kénitra'],provinces:['Rabat','Salé','Skhirate-Témara','Kénitra','Khémisset','Sidi Kacem','Sidi Slimane']},
{name:['بني ملال خنيفرة','Béni Mellal-Khénifra'],provinces:['Béni Mellal','Azilal','Fquih Ben Salah','Khénifra','Khouribga']},
{name:['الدار البيضاء سطات','Casablanca-Settat'],provinces:['Casablanca','Mohammedia','El Jadida','Nouaceur','Médiouna','Benslimane','Berrechid','Settat','Sidi Bennour']},
{name:['مراكش آسفي','Marrakech-Safi'],provinces:['Marrakech','Chichaoua','Al Haouz','El Kelâa des Sraghna','Essaouira','Rehamna','Safi','Youssoufia']},
{name:['درعة تافيلالت','Drâa-Tafilalet'],provinces:['Errachidia','Ouarzazate','Midelt','Tinghir','Zagora']},
{name:['سوس ماسة','Souss-Massa'],provinces:['Agadir Ida-Outanane','Inezgane-Aït Melloul','Chtouka-Aït Baha','Taroudant','Tiznit','Tata']},
{name:['كلميم واد نون','Guelmim-Oued Noun'],provinces:['Guelmim','Assa-Zag','Tan-Tan','Sidi Ifni']},
{name:['العيون الساقية الحمراء','Laâyoune-Sakia El Hamra'],provinces:['Laâyoune','Boujdour','Tarfaya','Es-Semara']},
{name:['الداخلة وادي الذهب','Dakhla-Oued Ed-Dahab'],provinces:['Oued Ed-Dahab','Aousserd']}];
export const members: {name:Pair;region:number;province:string;areas:Pair}[]=[{name:['ملقح تجريبي — فاس','Profil démo — Fès'],region:2,province:'Fès',areas:['فاس ومحيطها','Fès et alentours'] as Pair},{name:['ملقح تجريبي — القنيطرة','Profil démo — Kénitra'],region:3,province:'Kénitra',areas:['القنيطرة ومحيطها','Kénitra et alentours'] as Pair},{name:['ملقح تجريبي — بني ملال','Profil démo — Béni Mellal'],region:4,province:'Béni Mellal',areas:['بني ملال ومحيطها','Béni Mellal et alentours'] as Pair}];
export const articles:{title:Pair;category:Pair;image:string}[]=[{title:['كيف تختار السلالة المناسبة لقطيعك؟','Comment choisir la race adaptée à votre troupeau ?'],category:['تحسين السلالات','Génétique'],image:'breed-0'},{title:['حفظ ونقل جرعات التلقيح','Conservation et transport des doses'],category:['ممارسات مهنية','Pratiques professionnelles'],image:'nitrogen'},{title:['العناية بالأبقار بعد التلقيح','Accompagner les vaches après l’insémination'],category:['صحة القطيع','Bien-être du troupeau'],image:'breed-1'},{title:['التعرف على علامات الشبق','Reconnaître les signes de chaleurs'],category:['متابعة التكاثر','Reproduction'],image:'breed-3'},{title:['تغذية القطيع وأهمية التلقيح','Alimentation et intérêt de l’insémination'],category:['مواكبة المربين','Accompagnement'],image:'hero'}];


