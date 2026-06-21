import json
import os

locales_dir = '/Users/shadyhussein/Developer/delta-international-schools/src/locales'

en_extras = {
    "gallery": {
        "photos": [
            {"title": "Art Class", "category": "Arts"},
            {"title": "Soccer Practice", "category": "Sports"},
            {"title": "Science Experiment", "category": "Academics"},
            {"title": "Music Class", "category": "Arts"},
            {"title": "Library Time", "category": "Academics"},
            {"title": "Theater Performance", "category": "Arts"},
            {"title": "Computer Lab", "category": "Technology"},
            {"title": "School Garden", "category": "Activities"},
            {"title": "Swimming Lessons", "category": "Sports"},
            {"title": "Graduation Day", "category": "Events"},
            {"title": "Robotics Club", "category": "Technology"},
            {"title": "Basketball Game", "category": "Sports"},
            {"title": "Museum Field Trip", "category": "Activities"},
            {"title": "French Language Class", "category": "Academics"},
            {"title": "Arts & Crafts", "category": "Arts"},
            {"title": "Morning Assembly", "category": "Events"},
            {"title": "Lunch Time", "category": "Activities"},
            {"title": "Annual Sports Day", "category": "Sports"},
            {"title": "Cultural Day Celebration", "category": "Events"},
            {"title": "Math Activities", "category": "Academics"},
            {"title": "Classroom Learning", "category": "Academics"},
            {"title": "Sports Activities", "category": "Sports"},
            {"title": "Stage Performance", "category": "Arts"},
            {"title": "Science Lab", "category": "Academics"},
            {"title": "Community Garden", "category": "Activities"}
        ],
        "categories": {
            "All": "All",
            "Arts": "Arts",
            "Sports": "Sports",
            "Academics": "Academics",
            "Technology": "Technology",
            "Activities": "Activities",
            "Events": "Events"
        }
    },
    "alumni": {
        "students": [
            {"name": "Youssef El-Masry", "graduation": "Class of 2018", "current": "Computer Science, Cairo University", "quote": "DILS gave me the confidence to pursue my dreams. The multilingual environment opened doors I never imagined possible."},
            {"name": "Nour Abdel-Rahman", "graduation": "Class of 2017", "current": "Business Administration, AUC", "quote": "The values and discipline I learned at DILS shaped who I am today. I'm forever grateful for the exceptional teachers."},
            {"name": "Karim Mostafa", "graduation": "Class of 2019", "current": "Engineering, Ain Shams University", "quote": "Winning the national science competition was a turning point. DILS believed in me before I believed in myself."},
            {"name": "Sara El-Sayed", "graduation": "Class of 2016", "current": "Medicine, Mansoura University", "quote": "The strong academic foundation at DILS prepared me for the rigor of medical school. I owe my success to this school."},
            {"name": "Amira Soliman", "graduation": "Class of 2015", "current": "Pharmacy, Alexandria University", "quote": "The trilingual education at DILS gave me an edge in my career. I can now communicate with patients and colleagues in three languages."},
            {"name": "Hassan El-Din", "graduation": "Class of 2020", "current": "Architecture, MSA University", "quote": "The creative environment at DILS nurtured my passion for design. My teachers encouraged me to think outside the box every day."},
            {"name": "Dina Mahmoud", "graduation": "Class of 2014", "current": "Law, Cairo University", "quote": "DILS taught me the importance of communication and critical thinking. These skills have been invaluable in my legal career."},
            {"name": "Mayar Abou-Zeid", "graduation": "Class of 2019", "current": "Dentistry, Mansoura University", "quote": "The discipline and work ethic I developed at DILS carried me through the challenges of dental school with confidence."},
            {"name": "Amr Farid", "graduation": "Class of 2021", "current": "Media & Communication, GUC", "quote": "From school plays to journalism club, DILS helped me discover my passion for storytelling and media production."},
            {"name": "Rania Ashraf", "graduation": "Class of 2016", "current": "Mechanical Engineering, Ain Shams University", "quote": "The STEM clubs at DILS sparked my love for engineering. I still remember building my first robot in the school lab."},
            {"name": "Layla Hussein", "graduation": "Class of 2018", "current": "Translation Studies, Al-Alsun, Ain Shams", "quote": "Being fluent in three languages thanks to DILS made translation studies a natural choice. I now work with international organizations."},
            {"name": "Ali Mansour", "graduation": "Class of 2020", "current": "Computer Engineering, Helwan University", "quote": "The technology programs at DILS were ahead of their time. They prepared me for a career in tech before I even knew it."}
        ],
        "outstanding": [
            {"name": "Ahmed Tarek", "grade": "Preparatory 3", "achievement": "1st Place – National Mathematics Olympiad 2025", "desc": "Ahmed demonstrated exceptional problem-solving skills, competing against over 5,000 students nationwide."},
            {"name": "Malak Ibrahim", "grade": "Primary 6", "achievement": "Best Young Author Award – Delta Region 2025", "desc": "Malak's trilingual short story collection was recognized for its creativity and linguistic excellence."},
            {"name": "Omar Fathy", "grade": "Preparatory 2", "achievement": "Gold Medal – Regional Science Fair 2025", "desc": "Omar's innovative water purification project earned the top prize at the Dakahlia Science Fair."},
            {"name": "Hana Khaled", "grade": "Primary 5", "achievement": "DELF A2 Certification – Youngest Achiever", "desc": "Hana became the youngest student in the school's history to achieve the DELF A2 French language certification."},
            {"name": "Yassin Adel", "grade": "Preparatory 3", "achievement": "National Swimming Championship – Silver Medal", "desc": "Yassin represented DILS at the national level, earning silver in the 100m freestyle for his age group."},
            {"name": "Farida Nabil", "grade": "Primary 4", "achievement": "Innovation Award – Young Inventors Competition 2025", "desc": "Farida designed a solar-powered classroom fan prototype that impressed judges with its practicality and creativity."},
            {"name": "Ziad El-Sharkawy", "grade": "Preparatory 1", "achievement": "1st Place – Regional German Language Contest", "desc": "Ziad's fluency and presentation skills earned him the top spot among 300 students from across the Delta region."},
            {"name": "Salma Mostafa", "grade": "Primary 6", "achievement": "Best Young Performer – National Arts Festival", "desc": "Salma's piano recital captivated audiences and judges at the annual National Arts Festival in Cairo."},
            {"name": "Adham Samy", "grade": "Preparatory 2", "achievement": "1st Place – National Robotics Challenge 2025", "desc": "Adham led his team to victory by designing an autonomous robot that completed all challenge tasks in record time."},
            {"name": "Nada Hassan", "grade": "Primary 5", "achievement": "Top Reader – National Reading Marathon 2025", "desc": "Nada read and reviewed over 45 books in three languages during the academic year, earning the national top reader title."},
            {"name": "Kareem Wael", "grade": "Preparatory 3", "achievement": "Community Hero Award – Dakahlia Governorate", "desc": "Kareem organized a charity drive that collected over 2,000 school supplies for underprivileged students in the region."},
            {"name": "Lina Amr", "grade": "Primary 4", "achievement": "Gold Medal – National Art Competition 2025", "desc": "Lina's painting 'My Delta' was selected as the best artwork among 1,500 entries from schools across Egypt."}
        ]
    },
    "news": {
        "articles": [
            {"category": "Campus Events", "date": "October 25, 2025", "title": "Show and Tell Event", "desc": "Under the patronage of Dr. Galal El-Far, the General Director of the Schools, the Grade 1 students of the English Department presented a Show and Tell event, where students confidently shared their items and expressed their ideas in English."},
            {"category": "School News", "date": "October 15, 2025", "title": "New Community Garden for our Little Sprouts", "desc": "Our KG classes have started a new community garden project! They will be learning about plants, nature, and responsibility while growing their own vegetables."},
            {"category": "Performances", "date": "September 28, 2025", "title": 'Primary Students Shine in "The Little Polyglot"', "desc": 'Our primary school students put on a fantastic performance of their original play, "The Little Polyglot." The show was performed in three different languages!'},
            {"category": "Sports", "date": "September 10, 2025", "title": "Annual Inter-School Sports Championship", "desc": "DILS students competed in the regional inter-school sports championship, bringing home medals in soccer, basketball, and track & field events."},
            {"category": "Academics", "date": "August 30, 2025", "title": "Science Fair Winners Announced", "desc": "Students from Preparatory 2 and 3 showcased innovative science projects at the annual science fair. Three projects were selected to represent DILS at the national level."},
            {"category": "Campus Events", "date": "August 15, 2025", "title": "Welcome Back to School Celebration", "desc": "DILS welcomed students back with a fun-filled orientation day featuring games, activities, and meet-your-teacher sessions for all grade levels."},
            {"category": "Arts & Culture", "date": "July 20, 2025", "title": "Art Exhibition: Colors of Our World", "desc": "Students displayed their artwork in a stunning exhibition that celebrated cultural diversity and creative expression through painting, sculpture, and mixed media."},
            {"category": "Graduation", "date": "June 30, 2025", "title": "Class of 2025 Graduation Ceremony", "desc": "A heartfelt ceremony honoring the graduating class of 2025. Students, parents, and teachers celebrated years of hard work and achievement together."},
            {"category": "Cultural Events", "date": "June 15, 2025", "title": "International Day Celebrations", "desc": "Students representing over 10 nationalities dressed in traditional attire, performed cultural dances, and shared food from their home countries in a vibrant celebration of diversity."}
        ]
    },
    "enroll": {
        "subjects": {
            "Arabic Language": "Arabic Language",
            "English Language": "English Language",
            "French / German": "French / German",
            "Mathematics": "Mathematics",
            "Arts & Crafts": "Arts & Crafts",
            "Physical Education": "Physical Education",
            "Music & Movement": "Music & Movement",
            "Free Play / Discovery": "Free Play / Discovery",
            "Science": "Science",
            "Social Studies": "Social Studies",
            "ICT": "ICT",
            "Art & Music": "Art & Music",
            "Science (Physics, Chemistry, Biology)": "Science (Physics, Chemistry, Biology)",
            "Physics": "Physics",
            "Chemistry": "Chemistry",
            "Biology": "Biology",
            "Social Studies / Philosophy": "Social Studies / Philosophy"
        },
        "days": {
            "Sunday \u2013 Thursday": "Sunday \u2013 Thursday"
        }
    },
    "campusLife": {
        "albums": [
            "School Day", "Academic Excellence", "Creative Arts", "Sports & Athletics", "Community Events", "Campus Views", "Art & Creativity", "STEM & Innovation", "Aquatics Program"
        ]
    },
    "index": {
        "testimonialsList": [
            {"name": "Fatma El-Sayed", "grade": "KG2 Parent", "text": "My daughter's confidence in speaking English and French has grown tremendously. The teachers are incredibly nurturing and professional."},
            {"name": "Ahmed Hassan", "grade": "Primary 3 Parent", "text": "Delta Schools provided the perfect balance of academics and fun. My son looks forward to going to school every single day!"},
            {"name": "Mona Khalil", "grade": "Preparatory 1 Parent", "text": "The multilingual environment and the small class sizes make a real difference. We've seen remarkable progress in all three languages."},
            {"name": "Heba Mostafa", "grade": "KG1 Parent", "text": "From the very first day, my child felt at home. The warm and welcoming atmosphere, combined with the structured language immersion, exceeded all our expectations."},
            {"name": "Omar Farouk", "grade": "Primary 5 Parent", "text": "The dedication of the teachers is outstanding. My son has developed a genuine love for learning languages, and his German skills have impressed the whole family!"}
        ]
    }
}

ar_extras = {
    "gallery": {
        "photos": [
            {"title": "حصة الفنون", "category": "فنون"},
            {"title": "تدريب كرة القدم", "category": "رياضة"},
            {"title": "تجربة علمية", "category": "أكاديمي"},
            {"title": "حصة الموسيقى", "category": "فنون"},
            {"title": "وقت المكتبة", "category": "أكاديمي"},
            {"title": "عرض مسرحي", "category": "فنون"},
            {"title": "معمل الحاسوب", "category": "تكنولوجيا"},
            {"title": "حديقة المدرسة", "category": "أنشطة"},
            {"title": "دروس السباحة", "category": "رياضة"},
            {"title": "يوم التخرج", "category": "فعاليات"},
            {"title": "نادي الروبوتات", "category": "تكنولوجيا"},
            {"title": "مباراة كرة السلة", "category": "رياضة"},
            {"title": "رحلة ميدانية للمتحف", "category": "أنشطة"},
            {"title": "حصة اللغة الفرنسية", "category": "أكاديمي"},
            {"title": "فنون وحرف", "category": "فنون"},
            {"title": "طابور الصباح", "category": "فعاليات"},
            {"title": "وقت الغداء", "category": "أنشطة"},
            {"title": "اليوم الرياضي السنوي", "category": "رياضة"},
            {"title": "احتفال اليوم الثقافي", "category": "فعاليات"},
            {"title": "أنشطة الرياضيات", "category": "أكاديمي"},
            {"title": "التعلم داخل الفصل", "category": "أكاديمي"},
            {"title": "الأنشطة الرياضية", "category": "رياضة"},
            {"title": "الأداء المسرحي", "category": "فنون"},
            {"title": "معمل العلوم", "category": "أكاديمي"},
            {"title": "الحديقة المجتمعية", "category": "أنشطة"}
        ],
        "categories": {
            "All": "الكل",
            "Arts": "فنون",
            "Sports": "رياضة",
            "Academics": "أكاديمي",
            "Technology": "تكنولوجيا",
            "Activities": "أنشطة",
            "Events": "فعاليات"
        }
    },
    "alumni": {
        "students": [
            {"name": "يوسف المصري", "graduation": "دفعة 2018", "current": "علوم الحاسب، جامعة القاهرة", "quote": "منحتني الدلتا الثقة لمتابعة أحلامي. البيئة متعددة اللغات فتحت لي أبوابًا لم أتخيلها أبدًا."},
            {"name": "نور عبد الرحمن", "graduation": "دفعة 2017", "current": "إدارة الأعمال، الجامعة الأمريكية", "quote": "القيم والانضباط التي تعلمتها شكلت شخصيتي اليوم. أنا ممتنة إلى الأبد لمعلمي المتميزين."},
            {"name": "كريم مصطفى", "graduation": "دفعة 2019", "current": "هندسة، جامعة عين شمس", "quote": "الفوز بالمسابقة الوطنية للعلوم كان نقطة تحول. آمنت بي المدرسة قبل أن أؤمن بنفسي."},
            {"name": "سارة السيد", "graduation": "دفعة 2016", "current": "طب، جامعة المنصورة", "quote": "الأساس الأكاديمي القوي أعدني لقوة كلية الطب. أدين بنجاحي لهذه المدرسة."},
            {"name": "أميرة سليمان", "graduation": "دفعة 2015", "current": "صيدلة، جامعة الإسكندرية", "quote": "منحني التعليم بثلاث لغات ميزة في مسيرتي. أستطيع الآن التواصل مع المرضى والزملاء بثلاث لغات."},
            {"name": "حسن الدين", "graduation": "دفعة 2020", "current": "هندسة معمارية، جامعة MSA", "quote": "البيئة الإبداعية غذت شغفي بالتصميم. شجعني المعلمون على التفكير خارج الصندوق يوميًا."},
            {"name": "دينا محمود", "graduation": "دفعة 2014", "current": "حقوق، جامعة القاهرة", "quote": "علمتني الدلتا أهمية التواصل والتفكير النقدي. هذه المهارات لا تقدر بثمن في مسيرتي القانونية."},
            {"name": "ميار أبو زيد", "graduation": "دفعة 2019", "current": "طب أسنان، جامعة المنصورة", "quote": "الانضباط وأخلاقيات العمل التي طورتها ساعدتني على تجاوز تحديات كلية طب الأسنان بثقة."},
            {"name": "عمرو فريد", "graduation": "دفعة 2021", "current": "الإعلام والاتصال، الجامعة الألمانية", "quote": "من المسرحيات المدرسية ونادي الصحافة، ساعدتني الدلتا في اكتشاف شغفي بسرد القصص والإنتاج الإعلامي."},
            {"name": "رانيا أشرف", "graduation": "دفعة 2016", "current": "هندسة ميكانيكية، جامعة عين شمس", "quote": "أشعلت نوادي العلوم والتكنولوجيا شغفي بالهندسة. ما زلت أتذكر بناء أول روبوت لي في معمل المدرسة."},
            {"name": "ليلى حسين", "graduation": "دفعة 2018", "current": "دراسات الترجمة، الألسن، جامعة عين شمس", "quote": "إجادتي لثلاث لغات جعلت دراسات الترجمة خيارًا طبيعيًا. أعمل الآن مع منظمات دولية."},
            {"name": "علي منصور", "graduation": "دفعة 2020", "current": "هندسة حاسبات، جامعة حلوان", "quote": "برامج التكنولوجيا في الدلتا كانت سابقة لعصرها. أعدتني لمهنة في التكنولوجيا قبل أن أدرك ذلك."}
        ],
        "outstanding": [
            {"name": "أحمد طارق", "grade": "الصف الثالث الإعدادي", "achievement": "المركز الأول – الأولمبياد الوطني للرياضيات 2025", "desc": "أظهر أحمد مهارات استثنائية في حل المشكلات، متنافسًا مع أكثر من 5000 طالب على مستوى الجمهورية."},
            {"name": "ملك إبراهيم", "grade": "الصف السادس الابتدائي", "achievement": "جائزة أفضل كاتب شاب – منطقة الدلتا 2025", "desc": "حصلت مجموعة القصص القصيرة بثلاث لغات لملك على تقدير لإبداعها وتميزها اللغوي."},
            {"name": "عمر فتحي", "grade": "الصف الثاني الإعدادي", "achievement": "الميدالية الذهبية – معرض العلوم الإقليمي 2025", "desc": "حصل مشروع عمر المبتكر لتنقية المياه على الجائزة الأولى في معرض علوم الدقهلية."},
            {"name": "هنا خالد", "grade": "الصف الخامس الابتدائي", "achievement": "شهادة DELF A2 – أصغر حاصلة عليها", "desc": "أصبحت هنا أصغر طالبة في تاريخ المدرسة تحصل على شهادة اللغة الفرنسية DELF A2."},
            {"name": "ياسين عادل", "grade": "الصف الثالث الإعدادي", "achievement": "بطولة السباحة الوطنية – الميدالية الفضية", "desc": "مثل ياسين الدلتا على المستوى الوطني، واحرز الفضية في سباق 100 متر حرة لفئته العمرية."},
            {"name": "فريدة نبيل", "grade": "الصف الرابع الابتدائي", "achievement": "جائزة الابتكار – مسابقة المخترع الصغير 2025", "desc": "صممت فريدة نموذجًا لمروحة فصل تعمل بالطاقة الشمسية أبهرت الحكام بعمليتها وإبداعها."},
            {"name": "زياد الشرقاوي", "grade": "الصف الأول الإعدادي", "achievement": "المركز الأول – مسابقة اللغة الألمانية الإقليمية", "desc": "حصل زياد بطلاقته ومهارة التقديم على المركز الأول بين 300 طالب من الدلتا."},
            {"name": "سلمى مصطفى", "grade": "الصف السادس الابتدائي", "achievement": "أفضل أداء شاب – المهرجان القومي للفنون", "desc": "أسر عزف سلمى على البيانو الجماهير والحكام في المهرجان القومي بالقاهرة."},
            {"name": "أدهم سامي", "grade": "الصف الثاني الإعدادي", "achievement": "المركز الأول – تحدي الروبوت الوطني 2025", "desc": "قاد أدهم فريقه للفوز بتصميم روبوت أكمل كافة التحديات في وقت قياسي."},
            {"name": "ندى حسن", "grade": "الصف الخامس الابتدائي", "achievement": "القارئ الأول – ماراثون القراءة الوطني 2025", "desc": "قرأت ندى وراجعت أكثر من 45 كتابًا بثلاث لغات خلال العام الدراسي، حاصدة لقب القارئ الأول."},
            {"name": "كريم وائل", "grade": "الصف الثالث الإعدادي", "achievement": "جائزة بطل المجتمع – محافظة الدقهلية", "desc": "نظم كريم حملة خيرية جمعت أكثر من 2000 أداة مدرسية للطلاب غير القادرين في المنطقة."},
            {"name": "لينا عمرو", "grade": "الصف الرابع الابتدائي", "achievement": "الميدالية الذهبية – المسابقة الفنية الوطنية 2025", "desc": "تم اختيار لوحة لينا كأفضل عمل فني من بين 1500 مشاركة من مدارس مصر."}
        ]
    },
    "news": {
        "articles": [
            {"category": "فعاليات الحرم", "date": "25 أكتوبر 2025", "title": "فعالية العرض والتحدث", "desc": "تحت رعاية د. جلال الفار، مدير عام المدارس، قدم طلاب الصف الأول بمسار اللغة الإنجليزية فعالية عرض، حيث شاركوا أفكارهم بثقة."},
            {"category": "أخبار المدرسة", "date": "15 أكتوبر 2025", "title": "حديقة مجتمعية جديدة للبراعم", "desc": "بدأت فصول رياض الأطفال مشروع حديقة مجتمعية! سيتعلمون عن النباتات والطبيعة أثناء زراعة خضرواتهم بأنفسهم."},
            {"category": "العروض", "date": "28 سبتمبر 2025", "title": "تألق طلاب الابتدائي في مسرحية", "desc": "قدم طلاب المرحلة الابتدائية أداءً رائعًا لمسرحيتهم الأصلية. تم تقديم العرض بثلاث لغات مختلفة!"},
            {"category": "الرياضة", "date": "10 سبتمبر 2025", "title": "البطولة الرياضية السنوية", "desc": "تنافس طلاب الدلتا في البطولة الرياضية الإقليمية، وحصلوا على ميداليات في كرة القدم وكرة السلة وألعاب القوى."},
            {"category": "أكاديمي", "date": "30 أغسطس 2025", "title": "إعلان الفائزين بمعرض العلوم", "desc": "استعرض طلاب الإعدادي مشاريع مبتكرة في معرض العلوم. تم اختيار ثلاثة مشاريع لتمثيل المدرسة على المستوى الوطني."},
            {"category": "فعاليات الحرم", "date": "15 أغسطس 2025", "title": "الاحتفال بالعودة للمدرسة", "desc": "رحبت الدلتا بعودة الطلاب بيوم توجيهي حافل بالألعاب والأنشطة واللقاءات مع المعلمين لكافة المراحل."},
            {"category": "الفنون والثقافة", "date": "20 يوليو 2025", "title": "معرض فني: ألوان عالمنا", "desc": "عرض الطلاب أعمالهم الفنية في معرض مذهل احتفى بالتنوع الثقافي والتعبير الإبداعي من خلال الرسم والنحت."},
            {"category": "التخرج", "date": "30 يونيو 2025", "title": "حفل تخرج دفعة 2025", "desc": "حفل مؤثر تكريمًا لخريجي 2025. احتفل الطلاب وأولياء الأمور والمعلمون بسنوات من العمل الجاد معًا."},
            {"category": "الفعاليات الثقافية", "date": "15 يونيو 2025", "title": "احتفالات اليوم العالمي", "desc": "شارك طلاب من أكثر من 10 جنسيات مرتدين زيهم التقليدي، وقدموا رقصات ثقافية وشاركوا المأكولات في احتفال نابض بالتنوع."}
        ]
    },
    "enroll": {
        "subjects": {
            "Arabic Language": "اللغة العربية",
            "English Language": "اللغة الإنجليزية",
            "French / German": "الفرنسية / الألمانية",
            "Mathematics": "الرياضيات",
            "Arts & Crafts": "فنون وحرف",
            "Physical Education": "التربية البدنية",
            "Music & Movement": "الموسيقى والحركة",
            "Free Play / Discovery": "اللعب الحر / الاكتشاف",
            "Science": "العلوم",
            "Social Studies": "الدراسات الاجتماعية",
            "ICT": "تكنولوجيا المعلومات",
            "Art & Music": "الفن والموسيقى",
            "Science (Physics, Chemistry, Biology)": "العلوم (الفيزياء، الكيمياء، الأحياء)",
            "Physics": "الفيزياء",
            "Chemistry": "الكيمياء",
            "Biology": "الأحياء",
            "Social Studies / Philosophy": "الدراسات الاجتماعية / الفلسفة"
        },
        "days": {
            "Sunday \u2013 Thursday": "الأحد – الخميس"
        }
    },
    "campusLife": {
        "albums": [
            "اليوم المدرسي", "التميز الأكاديمي", "الفنون الإبداعية", "الرياضة وألعاب القوى", "الفعاليات المجتمعية", "إطلالات الحرم المدرسي", "الفن والإبداع", "العلوم والابتكار", "برنامج الألعاب المائية"
        ]
    },
    "index": {
        "testimonialsList": [
            {"name": "فاطمة السيد", "grade": "ولي أمر - رياض أطفال 2", "text": "زادت ثقة ابنتي في التحدث باللغتين الإنجليزية والفرنسية بشكل كبير. المعلمون محترفون ومهتمون للغاية."},
            {"name": "أحمد حسن", "grade": "ولي أمر - الصف الثالث الابتدائي", "text": "توفر المدارس التوازن المثالي بين الأكاديميين والمرح. يتطلع ابني للذهاب إلى المدرسة كل يوم!"},
            {"name": "منى خليل", "grade": "ولي أمر - الصف الأول الإعدادي", "text": "البيئة متعددة اللغات وصغر حجم الفصول تحدث فرقًا حقيقيًا. لقد رأينا تقدمًا ملحوظًا في جميع اللغات الثلاث."},
            {"name": "هبة مصطفى", "grade": "ولي أمر - رياض أطفال 1", "text": "منذ اليوم الأول، شعرت طفلتي وكأنها في المنزل. الجو الدافئ والمرحب تجاوز كل توقعاتنا."},
            {"name": "عمر فاروق", "grade": "ولي أمر - الصف الخامس الابتدائي", "text": "تفاني المعلمين رائع. طور ابني حبًا حقيقيًا لتعلم اللغات، ومهاراته في الألمانية أبهرت العائلة كلها!"}
        ]
    }
}

fr_extras = {
    "gallery": {
        "photos": [
            {"title": "Cours d'art", "category": "Arts"},
            {"title": "Entraînement de football", "category": "Sports"},
            {"title": "Expérience scientifique", "category": "Académique"},
            {"title": "Cours de musique", "category": "Arts"},
            {"title": "Heure de la bibliothèque", "category": "Académique"},
            {"title": "Représentation théâtrale", "category": "Arts"},
            {"title": "Laboratoire informatique", "category": "Technologie"},
            {"title": "Jardin de l'école", "category": "Activités"},
            {"title": "Leçons de natation", "category": "Sports"},
            {"title": "Journée de remise des diplômes", "category": "Événements"},
            {"title": "Club de robotique", "category": "Technologie"},
            {"title": "Match de basket", "category": "Sports"},
            {"title": "Voyage au musée", "category": "Activités"},
            {"title": "Cours de français", "category": "Académique"},
            {"title": "Arts & Métiers", "category": "Arts"},
            {"title": "Assemblée matinale", "category": "Événements"},
            {"title": "Heure du déjeuner", "category": "Activités"},
            {"title": "Journée sportive annuelle", "category": "Sports"},
            {"title": "Célébration de la journée culturelle", "category": "Événements"},
            {"title": "Activités mathématiques", "category": "Académique"},
            {"title": "Apprentissage en classe", "category": "Académique"},
            {"title": "Activités sportives", "category": "Sports"},
            {"title": "Représentation sur scène", "category": "Arts"},
            {"title": "Laboratoire de sciences", "category": "Académique"},
            {"title": "Jardin communautaire", "category": "Activités"}
        ],
        "categories": {
            "All": "Tout",
            "Arts": "Arts",
            "Sports": "Sports",
            "Academics": "Académique",
            "Technology": "Technologie",
            "Activities": "Activités",
            "Events": "Événements"
        }
    },
    "alumni": {
        "students": [
            {"name": "Youssef El-Masry", "graduation": "Promotion de 2018", "current": "Informatique, Université du Caire", "quote": "L'école m'a donné la confiance nécessaire pour poursuivre mes rêves. L'environnement multilingue m'a ouvert des portes."},
            {"name": "Nour Abdel-Rahman", "graduation": "Promotion de 2017", "current": "Administration des affaires, AUC", "quote": "Les valeurs et la discipline que j'y ai acquises ont fait de moi ce que je suis aujourd'hui."},
            {"name": "Karim Mostafa", "graduation": "Promotion de 2019", "current": "Ingénierie, Université Ain Shams", "quote": "Gagner ce concours scientifique a été un tournant. Ils ont cru en moi avant que j'y croie moi-même."},
            {"name": "Sara El-Sayed", "graduation": "Promotion de 2016", "current": "Médecine, Université de Mansoura", "quote": "La solide base académique m'a préparé à la rigueur des études de médecine. Je dois mon succès à cette école."},
            {"name": "Amira Soliman", "graduation": "Promotion de 2015", "current": "Pharmacie, Université d'Alexandrie", "quote": "L'éducation trilingue m'a donné un avantage professionnel. Je peux communiquer en trois langues."},
            {"name": "Hassan El-Din", "graduation": "Promotion de 2020", "current": "Architecture, Université MSA", "quote": "L'environnement créatif a nourri ma passion pour le design. Les professeurs nous encourageaient constamment."},
            {"name": "Dina Mahmoud", "graduation": "Promotion de 2014", "current": "Droit, Université du Caire", "quote": "J'ai appris l'importance de la communication et de la pensée critique, des atouts en droit."},
            {"name": "Mayar Abou-Zeid", "graduation": "Promotion de 2019", "current": "Dentisterie, Université de Mansoura", "quote": "La discipline et l'éthique de travail acquises m'ont permis de surmonter les défis avec confiance."},
            {"name": "Amr Farid", "graduation": "Promotion de 2021", "current": "Médias et Communication, GUC", "quote": "Des pièces de théâtre au club de journalisme, j'ai découvert ma passion pour la production médiatique."},
            {"name": "Rania Ashraf", "graduation": "Promotion de 2016", "current": "Génie Mécanique, Université Ain Shams", "quote": "Les clubs STEM ont éveillé ma passion pour l'ingénierie. Je me souviens avoir construit mon premier robot ici."},
            {"name": "Layla Hussein", "graduation": "Promotion de 2018", "current": "Traduction, Al-Alsun, Ain Shams", "quote": "Parler couramment trois langues m'a dirigé vers la traduction. Je travaille aujourd'hui à l'international."},
            {"name": "Ali Mansour", "graduation": "Promotion de 2020", "current": "Génie Informatique, Université de Helwan", "quote": "Les programmes technologiques m'ont préparé à une carrière dans la tech avant même de m'en rendre compte."}
        ],
        "outstanding": [
            {"name": "Ahmed Tarek", "grade": "Préparatoire 3", "achievement": "1ère place – Olympiade de mathématiques 2025", "desc": "Compétences exceptionnelles en résolution de problèmes face à 5 000 élèves au niveau national."},
            {"name": "Malak Ibrahim", "grade": "Primaire 6", "achievement": "Prix du jeune auteur – Région du Delta 2025", "desc": "Reconnue pour la créativité et l'excellence de son recueil de nouvelles trilingues."},
            {"name": "Omar Fathy", "grade": "Préparatoire 2", "achievement": "Médaille d'or – Foire scientifique 2025", "desc": "Son projet de purification d'eau innovant a remporté le premier prix de la foire scientifique de Dakahlia."},
            {"name": "Hana Khaled", "grade": "Primaire 5", "achievement": "Certification DELF A2", "desc": "La plus jeune élève de l'histoire de l'école à obtenir la certification DELF A2."},
            {"name": "Yassin Adel", "grade": "Préparatoire 3", "achievement": "Médaille d'argent – Natation", "desc": "Médaille d'argent au 100m nage libre lors du championnat national."},
            {"name": "Farida Nabil", "grade": "Primaire 4", "achievement": "Prix de l'innovation 2025", "desc": "Elle a conçu un ventilateur solaire de salle de classe pratique et créatif."},
            {"name": "Ziad El-Sharkawy", "grade": "Préparatoire 1", "achievement": "1ère place – Concours de langue allemande", "desc": "Sa maîtrise et ses talents l'ont propulsé au premier rang parmi 300 étudiants régionaux."},
            {"name": "Salma Mostafa", "grade": "Primaire 6", "achievement": "Meilleure jeune interprète", "desc": "Son récital de piano a captivé le public au Festival national des arts du Caire."},
            {"name": "Adham Samy", "grade": "Préparatoire 2", "achievement": "1ère place – Défi robotique 2025", "desc": "Il a mené son équipe à la victoire avec un robot autonome en un temps record."},
            {"name": "Nada Hassan", "grade": "Primaire 5", "achievement": "Meilleure lectrice 2025", "desc": "A lu plus de 45 livres en trois langues dans l'année."},
            {"name": "Kareem Wael", "grade": "Préparatoire 3", "achievement": "Héros de la communauté", "desc": "A organisé une collecte de plus de 2 000 fournitures scolaires pour des élèves défavorisés."},
            {"name": "Lina Amr", "grade": "Primaire 4", "achievement": "Médaille d'or – Peinture", "desc": "Son œuvre a été élue meilleure création parmi 1 500 participations nationales."}
        ]
    },
    "news": {
        "articles": [
            {"category": "Événements du Campus", "date": "25 Octobre 2025", "title": "Événement de Présentation", "desc": "Les élèves de première année d'anglais ont présenté avec confiance leurs objets personnels en anglais."},
            {"category": "Nouvelles de l'École", "date": "15 Octobre 2025", "title": "Nouveau Jardin Communautaire", "desc": "Classes de maternelle cultivent leurs propres légumes tout en étudiant la nature."},
            {"category": "Spectacles", "date": "28 Septembre 2025", "title": "Les primaires brillent !", "desc": "Une pièce originale multilingue jouée brillamment en trois langues."},
            {"category": "Sports", "date": "10 Septembre 2025", "title": "Championnat Sportif Annuel", "desc": "Des médailles en basket, football et athlétisme rapportées par nos élèves."},
            {"category": "Académique", "date": "30 Août 2025", "title": "Gagnants de la Foire Scientifique", "desc": "De brillants projets en lice pour la représentation nationale."},
            {"category": "Événements du Campus", "date": "15 Août 2025", "title": "Célébration de la Rentrée", "desc": "Activités, rencontres et jeux, l'école célèbre le retour des élèves."},
            {"category": "Arts et Culture", "date": "20 Juillet 2025", "title": "Exposition d'Art", "desc": "Diversité culturelle célébrée dans une somptueuse exposition étudiante."},
            {"category": "Remise des Diplômes", "date": "30 Juin 2025", "title": "Cérémonie de Promotion 2025", "desc": "Fête de fin d'études commémorant les efforts exceptionnels des lauréats."},
            {"category": "Événements Culturels", "date": "15 Juin 2025", "title": "Journée Internationale", "desc": "Couleurs, costumes et gastronomie mondiale pour une magnifique célébration."}
        ]
    },
    "enroll": {
        "subjects": {
            "Arabic Language": "Langue Arabe",
            "English Language": "Langue Anglaise",
            "French / German": "Français / Allemand",
            "Mathematics": "Mathématiques",
            "Arts & Crafts": "Arts Plastiques",
            "Physical Education": "Éducation Physique",
            "Music & Movement": "Musique et Mouvement",
            "Free Play / Discovery": "Jeu Libre / Découverte",
            "Science": "Sciences",
            "Social Studies": "Études Sociales",
            "ICT": "Informatique",
            "Art & Music": "Art et Musique",
            "Science (Physics, Chemistry, Biology)": "Sciences (Physique, Chimie, SVT)",
            "Physics": "Physique",
            "Chemistry": "Chimie",
            "Biology": "Biologie",
            "Social Studies / Philosophy": "Études Sociales / Philosophie"
        },
        "days": {
            "Sunday \u2013 Thursday": "Dimanche \u2013 Jeudi"
        }
    },
    "campusLife": {
        "albums": [
            "Journée d'École", "Excellence Académique", "Arts Créatifs", "Sports et Athlétisme", "Événements Communautaires", "Vues du Campus", "Art et Créativité", "STEM et Innovation", "Programme Aquatique"
        ]
    },
    "index": {
        "testimonialsList": [
            {"name": "Fatma El-Sayed", "grade": "Parent de KG2", "text": "La confiance de ma fille s'est considérablement améliorée grâce aux enseignants exceptionnels."},
            {"name": "Ahmed Hassan", "grade": "Parent de Primaire 3", "text": "Ma fille attend l'école avec impatience chaque jour ! C'est le mélange parfait de fun et d'apprentissage."},
            {"name": "Mona Khalil", "grade": "Parent de Préparatoire 1", "text": "L'environnement multilingue est incroyable. Nous avons vu de grands progrès dans les 3 langues."},
            {"name": "Heba Mostafa", "grade": "Parent de KG1", "text": "Atmosphère accueillante et immersion parfaite dès le premier jour."},
            {"name": "Omar Farouk", "grade": "Parent de Primaire 5", "text": "Un dévouement fantastique de la part des professeurs ! L'allemand de mon fils impressionne tout le monde."}
        ]
    }
}

de_extras = {
    "gallery": {
        "photos": [
            {"title": "Kunstunterricht", "category": "Kunst"},
            {"title": "Fußballtraining", "category": "Sport"},
            {"title": "Wissenschaftliches Experiment", "category": "Akademisch"},
            {"title": "Musikunterricht", "category": "Kunst"},
            {"title": "Bibliothekszeit", "category": "Akademisch"},
            {"title": "Theateraufführung", "category": "Kunst"},
            {"title": "Computerraum", "category": "Technologie"},
            {"title": "Schulgarten", "category": "Aktivitäten"},
            {"title": "Schwimmunterricht", "category": "Sport"},
            {"title": "Abschlusstag", "category": "Veranstaltungen"},
            {"title": "Robotik-Club", "category": "Technologie"},
            {"title": "Basketballspiel", "category": "Sport"},
            {"title": "Museumsausflug", "category": "Aktivitäten"},
            {"title": "Französischunterricht", "category": "Akademisch"},
            {"title": "Kunst und Handwerk", "category": "Kunst"},
            {"title": "Morgenversammlung", "category": "Veranstaltungen"},
            {"title": "Mittagszeit", "category": "Aktivitäten"},
            {"title": "Jährlicher Sporttag", "category": "Sport"},
            {"title": "Feier zum Kulturtag", "category": "Veranstaltungen"},
            {"title": "Mathematik-Aktivitäten", "category": "Akademisch"},
            {"title": "Lernen im Klassenzimmer", "category": "Akademisch"},
            {"title": "Sportliche Aktivitäten", "category": "Sport"},
            {"title": "Bühnenauftritt", "category": "Kunst"},
            {"title": "Wissenschaftslabor", "category": "Akademisch"},
            {"title": "Gemeinschaftsgarten", "category": "Aktivitäten"}
        ],
        "categories": {
            "All": "Alle",
            "Arts": "Kunst",
            "Sports": "Sport",
            "Academics": "Akademisch",
            "Technology": "Technologie",
            "Activities": "Aktivitäten",
            "Events": "Veranstaltungen"
        }
    },
    "alumni": {
        "students": [
            {"name": "Youssef El-Masry", "graduation": "Abschlussjahrgang 2018", "current": "Informatik, Universität Kairo", "quote": "Die Schule hat mir das Selbstvertrauen gegeben, meine Träume zu verfolgen."},
            {"name": "Nour Abdel-Rahman", "graduation": "Abschlussjahrgang 2017", "current": "Betriebswirtschaftslehre, AUC", "quote": "Die Werte und die Disziplin haben mich zu dem gemacht, was ich heute bin."},
            {"name": "Karim Mostafa", "graduation": "Abschlussjahrgang 2019", "current": "Ingenieurwesen, Ain Shams Universität", "quote": "Der Gewinn beim Wissenschaftswettbewerb war ein Wendepunkt."},
            {"name": "Sara El-Sayed", "graduation": "Abschlussjahrgang 2016", "current": "Medizin, Universität Mansoura", "quote": "Das starke akademische Fundament hat mich vorbereitet."},
            {"name": "Amira Soliman", "graduation": "Abschlussjahrgang 2015", "current": "Pharmazie, Universität Alexandria", "quote": "Die dreisprachige Ausbildung hat mir neue Karrieremöglichkeiten eröffnet."},
            {"name": "Hassan El-Din", "graduation": "Abschlussjahrgang 2020", "current": "Architektur, MSA Universität", "quote": "Das kreative Umfeld hat meine Leidenschaft fürs Design geweckt."},
            {"name": "Dina Mahmoud", "graduation": "Abschlussjahrgang 2014", "current": "Rechtswissenschaften, Universität Kairo", "quote": "Ich lernte kritisches Denken, was in meiner Karriere unbezahlbar ist."},
            {"name": "Mayar Abou-Zeid", "graduation": "Abschlussjahrgang 2019", "current": "Zahnmedizin, Universität Mansoura", "quote": "Disziplin und Arbeitsethik halfen mir, mein Medizinstudium zu meistern."},
            {"name": "Amr Farid", "graduation": "Abschlussjahrgang 2021", "current": "Medien und Kommunikation, GUC", "quote": "Dank Schulstücken entdeckte ich meine Leidenschaft für Medienproduktion."},
            {"name": "Rania Ashraf", "graduation": "Abschlussjahrgang 2016", "current": "Maschinenbau, Ain Shams Universität", "quote": "Die MINT-Clubs weckten meine Liebe für die Technik."},
            {"name": "Layla Hussein", "graduation": "Abschlussjahrgang 2018", "current": "Übersetzungswissenschaften, Al-Alsun", "quote": "Drei Sprachen flüssig zu sprechen, machte die Übersetzung zur natürlichen Wahl."},
            {"name": "Ali Mansour", "graduation": "Abschlussjahrgang 2020", "current": "Technische Informatik, Helwan Universität", "quote": "Die Technologieprogramme bereiteten mich perfekt vor."}
        ],
        "outstanding": [
            {"name": "Ahmed Tarek", "grade": "Vorbereitungsschule 3", "achievement": "1. Platz - Mathematik", "desc": "Er demonstrierte bemerkenswerte Problemlösungskompetenzen gegen 5000 Schüler."},
            {"name": "Malak Ibrahim", "grade": "Grundschule 6", "achievement": "Preis für junge Autoren", "desc": "Ihre Kurzgeschichte in drei Sprachen zeichnete sich durch Kreativität aus."},
            {"name": "Omar Fathy", "grade": "Vorbereitungsschule 2", "achievement": "Goldmedaille - Wissenschaftsmesse", "desc": "Sein innovatives Wasserreinigungsprojekt gewann den ersten Platz."},
            {"name": "Hana Khaled", "grade": "Grundschule 5", "achievement": "DELF A2 Zertifikat", "desc": "Jüngste Schülerin der Schulgeschichte, die das DELF A2 Zertifikat erhielt."},
            {"name": "Yassin Adel", "grade": "Vorbereitungsschule 3", "achievement": "Schwimmmeisterschaft", "desc": "Er vertrat die Schule auf nationaler Ebene und gewann Silber."},
            {"name": "Farida Nabil", "grade": "Grundschule 4", "achievement": "Innovationspreis", "desc": "Sie entwarf einen solarbetriebenen Ventilator für das Klassenzimmer."},
            {"name": "Ziad El-Sharkawy", "grade": "Vorbereitungsschule 1", "achievement": "1. Platz - Deutscher Sprachwettbewerb", "desc": "Seine fließenden Sprachkenntnisse brachten ihm den 1. Platz ein."},
            {"name": "Salma Mostafa", "grade": "Grundschule 6", "achievement": "Beste junge Darstellerin", "desc": "Ihr Klaviervortrag fesselte Publikum und Jury im nationalen Kunstfestival."},
            {"name": "Adham Samy", "grade": "Vorbereitungsschule 2", "achievement": "1. Platz - Robotik", "desc": "Er führte sein Team in Rekordzeit zum Sieg beim Robotikwettbewerb."},
            {"name": "Nada Hassan", "grade": "Grundschule 5", "achievement": "Top Leserin 2025", "desc": "Las über 45 Bücher in drei Sprachen innerhalb eines Schuljahres."},
            {"name": "Kareem Wael", "grade": "Vorbereitungsschule 3", "achievement": "Community Hero", "desc": "Organisierte mehr als 2000 Schulmaterialien für bedürftige Kinder."},
            {"name": "Lina Amr", "grade": "Grundschule 4", "achievement": "Goldmedaille - Kunst", "desc": "Ihr Bild wurde als bestes Kunstwerk von 1500 Einsendungen ausgewählt."}
        ]
    },
    "news": {
        "articles": [
            {"category": "Campus-Veranstaltungen", "date": "25. Oktober 2025", "title": "Show-and-Tell Event", "desc": "Schüler der ersten Klasse präsentierten Gegenstände in englischer Sprache."},
            {"category": "Schulnachrichten", "date": "15. Oktober 2025", "title": "Neuer Schulgarten", "desc": "Die Kindergartenklassen haben ein neues Gartenprojekt gestartet."},
            {"category": "Aufführungen", "date": "28. September 2025", "title": "Grundschüler brillieren im Theaterstück", "desc": "Das originelle mehrsprachige Theaterstück wurde erfolgreich aufgeführt!"},
            {"category": "Sport", "date": "10. September 2025", "title": "Jährliche Sportmeisterschaft", "desc": "Unsere Schüler gewannen Medaillen in Basketball, Fußball und Leichtathletik."},
            {"category": "Akademisch", "date": "30. August 2025", "title": "Gewinner der Wissenschaftsmesse", "desc": "Innovative Projekte wurden von der Jury ausgezeichnet."},
            {"category": "Campus-Veranstaltungen", "date": "15. August 2025", "title": "Willkommensfeier", "desc": "Ein Tag voller Spiele und Aktivitäten für alle Klassen."},
            {"category": "Kunst & Kultur", "date": "20. Juli 2025", "title": "Kunstausstellung", "desc": "Ein Fest der kulturellen Vielfalt und des kreativen Ausdrucks."},
            {"category": "Abschluss", "date": "30. Juni 2025", "title": "Abschlusszeremonie 2025", "desc": "Feierliche Übergabe der Zeugnisse an die Absolventen."},
            {"category": "Kulturveranstaltungen", "date": "15. Juni 2025", "title": "Feier zum Internationalen Tag", "desc": "Schüler in traditioneller Kleidung feierten im Namen der Vielfalt."}
        ]
    },
    "enroll": {
        "subjects": {
            "Arabic Language": "Arabische Sprache",
            "English Language": "Englische Sprache",
            "French / German": "Französisch / Deutsch",
            "Mathematics": "Mathematik",
            "Arts & Crafts": "Kunst & Handwerk",
            "Physical Education": "Sportunterricht",
            "Music & Movement": "Musik & Bewegung",
            "Free Play / Discovery": "Freies Spielen / Entdeckung",
            "Science": "Naturwissenschaften",
            "Social Studies": "Gesellschaftslehre",
            "ICT": "Informatik",
            "Art & Music": "Kunst & Musik",
            "Science (Physics, Chemistry, Biology)": "Naturwissenschaften (Physik, Chemie, Biologie)",
            "Physics": "Physik",
            "Chemistry": "Chemie",
            "Biology": "Biologie",
            "Social Studies / Philosophy": "Gesellschaftslehre / Philosophie"
        },
        "days": {
            "Sunday \u2013 Thursday": "Sonntag \u2013 Donnerstag"
        }
    },
    "campusLife": {
        "albums": [
            "Schultag", "Akademische Exzellenz", "Kreative Künste", "Sport und Leichtathletik", "Gemeinschaftsveranstaltungen", "Campus Ansichten", "Kunst und Kreativität", "MINT und Innovation", "Wassersportprogramm"
        ]
    },
    "index": {
        "testimonialsList": [
            {"name": "Fatma El-Sayed", "grade": "KG2 Elternteil", "text": "Mein Kind hat ein beträchtliches Selbstbewusstsein in der englischen Sprechweise aufgebaut. Sehr empfehlenswert."},
            {"name": "Ahmed Hassan", "grade": "Grundschule 3 Elternteil", "text": "Mein Kind freut sich jeden Morgen sehr auf die Schule. Eine perfekte Kombination aus Spaß und Lernen."},
            {"name": "Mona Khalil", "grade": "Vorbereitungsschule 1 Elternteil", "text": "Wir konnten riesige Fortschritte im Erlernen aller drei Sprachen erkennen. Das Setting in der Schule ist hervorragend."},
            {"name": "Heba Mostafa", "grade": "KG1 Elternteil", "text": "Wir haben uns von Tag 1 an willkommen gefühlt. Die Schulgemeinschaft überschreitet unsere Erwartungen vollends."},
            {"name": "Omar Farouk", "grade": "Grundschule 5 Elternteil", "text": "Die fantastischen Deutschkenntnisse meines Sohnes verblüfft unsere ganze Familie. Super!"}
        ]
    }
}

locales = {
    'en': en_extras,
    'ar': ar_extras,
    'fr': fr_extras,
    'de': de_extras
}

for lang, extras in locales.items():
    file_path = os.path.join(locales_dir, f"{lang}.json")
    if os.path.exists(file_path):
        with open(file_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
            
        for key, value in extras.items():
            if key not in data:
                data[key] = {}
            if isinstance(value, dict):
                data[key].update(value)
            elif isinstance(value, list):
                data[key] = value
                
        with open(file_path, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
    else:
        print(f"File {file_path} not found.")

print("Updated all JSON locales.")
