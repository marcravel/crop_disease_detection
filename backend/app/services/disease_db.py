"""
Agricultural Disease Knowledge Base for 15 PlantVillage Classes.
Provides symptoms, organic treatments, chemical treatments, and prevention protocols.

Text fields are in English (translated from the original Turkish entries).
`name_tr` keeps the original Turkish name.
"""

DISEASE_KNOWLEDGE_BASE = {
    "Pepper__bell___Bacterial_spot": {
        "disease_id": "Pepper__bell___Bacterial_spot",
        "name_tr": "Biber Bakteriyel Leke Hastalığı",
        "name_en": "Pepper Bell Bacterial Spot",
        "crop_type": "Pepper",
        "is_healthy": False,
        "severity": "Moderate to High",
        "description": "A common disease caused by Xanthomonas bacteria. It causes water-soaked dark spots on leaves and raised spots on fruit.",
        "symptoms": [
            "Small, greasy or water-soaked yellowish-green spots on leaves",
            "Spots turn brown and dry out over time",
            "Leaf drop and sunken dark spots on fruit"
        ],
        "organic_treatment": [
            "Apply copper-based organic fungicides",
            "Remove and destroy infected leaves and plant debris immediately",
            "Spray neem oil"
        ],
        "chemical_treatment": [
            "Bactericides containing copper hydroxide or copper oxychloride",
            "Copper sprays combined with mancozeb"
        ],
        "prevention": [
            "Use certified disease-free seed",
            "Use drip irrigation to keep leaves dry",
            "Leave enough space between plants for air flow"
        ]
    },
    "Pepper__bell___healthy": {
        "disease_id": "Pepper__bell___healthy",
        "name_tr": "Sağlıklı Biber Yaprağı",
        "name_en": "Pepper Bell Healthy",
        "crop_type": "Pepper",
        "is_healthy": True,
        "severity": "None",
        "description": "No sign of disease or pests was found on the plant. The tissue is bright green and growth is regular.",
        "symptoms": ["No spots, yellowing or deformation."],
        "organic_treatment": ["Routine organic fertilising and compost."],
        "chemical_treatment": ["No chemical treatment needed."],
        "prevention": [
            "Regular watering and balanced feeding",
            "Keep good soil moisture and aeration"
        ]
    },
    "Potato___Early_blight": {
        "disease_id": "Potato___Early_blight",
        "name_tr": "Patates Erken Yaprak Yanıklığı",
        "name_en": "Potato Early Blight",
        "crop_type": "Potato",
        "is_healthy": False,
        "severity": "Moderate",
        "description": "A fungal disease caused by Alternaria solani. It causes brown spots with concentric rings (target pattern) on older leaves.",
        "symptoms": [
            "Dark brown spots with concentric rings on leaves",
            "Yellow halo around the spots",
            "Leaves dry out from the bottom of the plant upwards"
        ],
        "organic_treatment": [
            "Sulphur or copper sulphate sprays",
            "Avoid too much nitrogen fertiliser"
        ],
        "chemical_treatment": [
            "Fungicides with chlorothalonil or mancozeb",
            "Azoxystrobin or pyraclostrobin"
        ],
        "prevention": [
            "Crop rotation of at least 3 years",
            "Clear plant debris after harvest"
        ]
    },
    "Potato___Late_blight": {
        "disease_id": "Potato___Late_blight",
        "name_tr": "Patates Geç Yaprak Yanıklığı (Mildiyö)",
        "name_en": "Potato Late Blight",
        "crop_type": "Potato",
        "is_healthy": False,
        "severity": "Severe",
        "description": "A destructive disease caused by the oomycete Phytophthora infestans. In humid conditions it can destroy a field within days.",
        "symptoms": [
            "Irregular, water-soaked dark spots on leaf tips and edges",
            "White mould on the underside of leaves in humid weather",
            "Brown rot and bad smell in tubers"
        ],
        "organic_treatment": [
            "Protective Bordeaux mixture at an early stage",
            "Burn and destroy diseased plant parts"
        ],
        "chemical_treatment": [
            "Metalaxyl + mancozeb combinations",
            "Systemic fungicides with dimethomorph or propamocarb"
        ],
        "prevention": [
            "Choose resistant potato varieties",
            "Prefer drip irrigation so leaves stay dry"
        ]
    },
    "Potato___healthy": {
        "disease_id": "Potato___healthy",
        "name_tr": "Sağlıklı Patates Yaprağı",
        "name_en": "Potato Healthy",
        "crop_type": "Potato",
        "is_healthy": True,
        "severity": "None",
        "description": "The potato leaves are healthy, spot-free and strong.",
        "symptoms": ["No sign of disease."],
        "organic_treatment": ["Balanced organic fertilising."],
        "chemical_treatment": ["Not needed."],
        "prevention": ["Routine crop care and checks."]
    },
    "Tomato_Bacterial_spot": {
        "disease_id": "Tomato_Bacterial_spot",
        "name_tr": "Domates Bakteriyel Leke Hastalığı",
        "name_en": "Tomato Bacterial Spot",
        "crop_type": "Tomato",
        "is_healthy": False,
        "severity": "Moderate to High",
        "description": "A bacterial infection caused by Xanthomonas vesicatoria species. It causes dark spots on leaves and fruit and reduces yield.",
        "symptoms": [
            "Small (1-3 mm) black or brown spots on leaves and stems",
            "Yellow rings around the spots, holes in leaves",
            "Rough, raised spots on fruit"
        ],
        "organic_treatment": [
            "Copper compounds and copper soap",
            "Sterilise pruning tools to limit bacterial spread"
        ],
        "chemical_treatment": [
            "Copper hydroxide + mancozeb spray mixtures",
            "Streptomycin (where permitted)"
        ],
        "prevention": [
            "Avoid sprinkler irrigation",
            "Use clean seed and seedlings"
        ]
    },
    "Tomato_Early_blight": {
        "disease_id": "Tomato_Early_blight",
        "name_tr": "Domates Erken Yaprak Yanıklığı",
        "name_en": "Tomato Early Blight",
        "crop_type": "Tomato",
        "is_healthy": False,
        "severity": "Moderate",
        "description": "A fungal disease caused by Alternaria solani, with ring-shaped spots in a target pattern.",
        "symptoms": [
            "Black-brown ring spots on older leaves",
            "Leaves turn yellow, dry out and fall",
            "Sunken lesions on the stem"
        ],
        "organic_treatment": [
            "Sulphur dust or copper spray",
            "Mulch to stop soil splashing onto leaves"
        ],
        "chemical_treatment": [
            "Chlorothalonil, mancozeb or difenoconazole fungicides"
        ],
        "prevention": [
            "Prune the lower leaves",
            "Rotate with crops outside the Solanaceae family"
        ]
    },
    "Tomato_Late_blight": {
        "disease_id": "Tomato_Late_blight",
        "name_tr": "Domates Geç Yaprak Yanıklığı (Mildiyö)",
        "name_en": "Tomato Late Blight",
        "crop_type": "Tomato",
        "is_healthy": False,
        "severity": "Severe",
        "description": "A dangerous disease caused by Phytophthora infestans. It spreads fast in cool, humid weather and can threaten the whole field.",
        "symptoms": [
            "Grey-green, water-soaked spots that grow quickly",
            "White spore layer under leaves in humid conditions",
            "Hard brown rot on stems and fruit"
        ],
        "organic_treatment": [
            "Protective Bordeaux mixture",
            "Pull out and burn all infected plant parts"
        ],
        "chemical_treatment": [
            "Fungicides with metalaxyl, cymoxanil or dimethomorph"
        ],
        "prevention": [
            "Improve greenhouse and field ventilation",
            "Follow early-warning systems"
        ]
    },
    "Tomato_Leaf_Mold": {
        "disease_id": "Tomato_Leaf_Mold",
        "name_tr": "Domates Yaprak Küfü",
        "name_en": "Tomato Leaf Mold",
        "crop_type": "Tomato",
        "is_healthy": False,
        "severity": "Moderate",
        "description": "Leaf mould caused by the fungus Passalora fulva (Cladosporium fulvum), mainly in greenhouses with high humidity.",
        "symptoms": [
            "Pale green or yellow spots on the upper leaf surface",
            "Velvety olive-green to brown mould on the underside",
            "Leaves curl and dry out"
        ],
        "organic_treatment": [
            "Bring greenhouse humidity below 85%",
            "Copper-based fungicides"
        ],
        "chemical_treatment": [
            "Difenoconazole, chlorothalonil or myclobutanil fungicides"
        ],
        "prevention": [
            "Run greenhouse ventilation fans",
            "Reduce plant density"
        ]
    },
    "Tomato_Septoria_leaf_spot": {
        "disease_id": "Tomato_Septoria_leaf_spot",
        "name_tr": "Domates Septoria Yaprak Lekesi",
        "name_en": "Tomato Septoria Leaf Spot",
        "crop_type": "Tomato",
        "is_healthy": False,
        "severity": "Moderate",
        "description": "A disease caused by the fungus Septoria lycopersici, with many small round spots that have grey centres.",
        "symptoms": [
            "Many small spots with dark edges and grey or white centres",
            "Small black dots (pycnidia) in the centre",
            "Early leaf drop"
        ],
        "organic_treatment": [
            "Copper-based fungicide solutions",
            "Mulch to stop contact with spores"
        ],
        "chemical_treatment": [
            "Mancozeb, chlorothalonil or azoxystrobin"
        ],
        "prevention": [
            "Destroy crop residues after harvest",
            "Water in the morning"
        ]
    },
    "Tomato_Spider_mites_Two_spotted_spider_mite": {
        "disease_id": "Tomato_Spider_mites_Two_spotted_spider_mite",
        "name_tr": "Domates İki Noktalı Kırmızı Örümcek Zararlısı",
        "name_en": "Tomato Two-Spotted Spider Mite",
        "crop_type": "Tomato",
        "is_healthy": False,
        "severity": "Moderate to High",
        "description": "The small mite Tetranychus urticae sucks leaf sap, causing yellowing and fine webbing.",
        "symptoms": [
            "Fine yellow or silvery dots on the upper leaf surface",
            "Fine webbing under leaves and on shoots",
            "Leaves turn bronze and dry out"
        ],
        "organic_treatment": [
            "Potassium soap (acaricidal soaps)",
            "Neem oil or release of the predatory mite Phytoseiulus persimilis"
        ],
        "chemical_treatment": [
            "Acaricides with abamectin, spiromesifen or bifenazate"
        ],
        "prevention": [
            "Keep greenhouse humidity balanced (mites like dry, hot air)",
            "Weed control"
        ]
    },
    "Tomato__Target_Spot": {
        "disease_id": "Tomato__Target_Spot",
        "name_tr": "Domates Hedef Leke Hastalığı",
        "name_en": "Tomato Target Spot",
        "crop_type": "Tomato",
        "is_healthy": False,
        "severity": "Moderate",
        "description": "A disease caused by the fungus Corynespora cassiicola, with target-like spots on leaves and fruit.",
        "symptoms": [
            "Round spots with light brown centres and clear edges on leaves",
            "Sunken rot spots on fruit",
            "Lesions on the stem"
        ],
        "organic_treatment": [
            "Copper-based organic fungicides",
            "Prune to improve air flow"
        ],
        "chemical_treatment": [
            "Boscalid, pyraclostrobin or chlorothalonil"
        ],
        "prevention": [
            "Avoid high humidity",
            "Crop rotation"
        ]
    },
    "Tomato__Tomato_YellowLeaf__Curl_Virus": {
        "disease_id": "Tomato__Tomato_YellowLeaf__Curl_Virus",
        "name_tr": "Domates Sarı Yaprak Kıvırcıklık Virüsü (TYLCV)",
        "name_en": "Tomato Yellow Leaf Curl Virus",
        "crop_type": "Tomato",
        "is_healthy": False,
        "severity": "Severe",
        "description": "A virus spread by the whitefly (Bemisia tabaci). It causes stunting, yellowing and curling of leaves.",
        "symptoms": [
            "Leaf edges curl upwards into a cup shape",
            "Strong yellowing between leaf veins",
            "Stunted plants and fruit set stops"
        ],
        "organic_treatment": [
            "Yellow sticky traps against whitefly",
            "Pull out and destroy infected plants immediately"
        ],
        "chemical_treatment": [
            "There is no direct cure for viruses; insecticides with imidacloprid, acetamiprid or spirotetramat against the whitefly vector"
        ],
        "prevention": [
            "Protect greenhouses from whitefly with insect netting",
            "Use resistant (TYLCV-tolerant) seedlings"
        ]
    },
    "Tomato__Tomato_mosaic_virus": {
        "disease_id": "Tomato__Tomato_mosaic_virus",
        "name_tr": "Domates Mozaik Virüsü (ToMV)",
        "name_en": "Tomato Mosaic Virus",
        "crop_type": "Tomato",
        "is_healthy": False,
        "severity": "High",
        "description": "A virus that spreads easily by touch and through seed. It causes a mottled green-yellow mosaic pattern on leaves.",
        "symptoms": [
            "Light and dark green mottled mosaic pattern on leaves",
            "Puckered, narrow leaves (fern-like look)",
            "Browning inside the fruit"
        ],
        "organic_treatment": [
            "Remove diseased plants",
            "Disinfect hands and tools with milk or a bleach solution during work"
        ],
        "chemical_treatment": [
            "There is no direct chemical cure for viruses. Hygiene is essential."
        ],
        "prevention": [
            "Certified virus-free seed",
            "Workers who use tobacco products must follow hygiene rules"
        ]
    },
    "Tomato_healthy": {
        "disease_id": "Tomato_healthy",
        "name_tr": "Sağlıklı Domates Yaprağı",
        "name_en": "Tomato Healthy",
        "crop_type": "Tomato",
        "is_healthy": True,
        "severity": "None",
        "description": "The tomato leaves are bright green, well formed and fully healthy.",
        "symptoms": ["No sign of infection or pests."],
        "organic_treatment": ["Regular compost tea or liquid organic fertiliser."],
        "chemical_treatment": ["No spraying needed."],
        "prevention": [
            "Regular watering and balanced fertilising",
            "Regular field or greenhouse checks"
        ]
    }
}

def get_disease_info(class_name: str) -> dict:
    """
    Retrieves agricultural disease information for a given class name.
    """
    return DISEASE_KNOWLEDGE_BASE.get(class_name, {
        "disease_id": class_name,
        "name_tr": class_name.replace("_", " "),
        "name_en": class_name.replace("_", " "),
        "crop_type": "Unknown",
        "is_healthy": "healthy" in class_name.lower(),
        "severity": "Unknown",
        "description": "No detailed information available.",
        "symptoms": [],
        "organic_treatment": [],
        "chemical_treatment": [],
        "prevention": []
    })
