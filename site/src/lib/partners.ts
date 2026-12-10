// Wesmarc partner showrooms, from wesmarcdoors.com/partners/ (Dec 2026). Names and addresses as Wesmarc lists them.
// The live page also lists Sri Shantinath Granite World under "Adilabad" with a Nagole (Hyderabad) address; kept once, under Hyderabad.
export type Partner = { name: string; addr: string; map?: string };
export type City = { slug: string; city: string; state: string; stateSlug: string; partners: Partner[] };

export const CITIES: City[] = [
  { slug: "bengaluru", city: "Bengaluru", state: "Karnataka", stateSlug: "karnataka", partners: [
    { name: "Alampata", addr: "32A, KV Jairam Road, Opposite Indian Oil Petrol Bunk, Arakavathi Layout, 8th block, Jakkur, Bengaluru, Karnataka 560064", map: "https://maps.app.goo.gl/wWb4xTDYENpR6dmR6" },
    { name: "Banashankari Glass And Plywoods", addr: "# 91, Bhimajyothinagar, LIC Colony, 2nd Stage, WOC Road,Near Shankaramutt, Circle, Bengaluru, Karnataka 560079", map: "https://maps.app.goo.gl/3siFRa9hPMaYjPF96" },
    { name: "Cuirass Decofame", addr: "51, No 124, Mittaganahalli Cross Near Reva University Main Road, Yelahanka, Kogilu, Bengaluru, Karnataka 560064", map: "https://maps.app.goo.gl/7Y3zDANHZvYLVtd56" },
    { name: "Decoressa", addr: "No: 86/2, Dr Rajkumar Rd, next to I.D.B.I. Bank, 2nd Block, Rajajinagar, Bengaluru, Karnataka 560010", map: "https://maps.app.goo.gl/RWuqWczZF9HGDmam7" },
    { name: "GnD Bath World", addr: "No 2 and 3, Kodipalya Main Road, Kengeri, Bengaluru, Karnataka 560060", map: "https://maps.app.goo.gl/aiB4LpnsLmyBcYJ1A" },
    { name: "Jash Ceramic", addr: "No 183/133/149/12 P Doddaballapur Road Honnenahalli, opp. to Stone Factor, Bengaluru, Karnataka 560064", map: "https://maps.app.goo.gl/Ur4X5Cp6Sj6U1Ao3A" },
    { name: "Katta Ceramics", addr: "Minerva Circle, 31, Lalbagh Fort Rd, Journalist Colony, Sudhama Nagar, Bengaluru, Karnataka 560004", map: "https://maps.app.goo.gl/pQtwif64pLJYmfbz5" },
    { name: "Meenakshi build world", addr: "Site no 1,2, Byrathi Cross, Hennur Bagalur Main Road, next to CSI Church, Bengaluru, Karnataka 560077", map: "https://maps.app.goo.gl/Jbwaw7RR4vWaTLR89" },
    { name: "M P Patel & Co", addr: "3rd phase, 28A-1, Bannerghatta Main Rd, next to Jayadeva Metro Station, 3rd Phase, J. P. Nagar, Bengaluru, Karnataka 560076", map: "https://maps.app.goo.gl/Duo1qh6fchVqv1nQ9" },
    { name: "Neeladhri Ceramics", addr: "Skanda Mansion, NO 748/41, Jss Circle, Kanakapura road, 7th block Jayanagar, Bangalore, 560070", map: "https://maps.app.goo.gl/mGxJPzdpRZM15nJB8" },
    { name: "Shankara Build Pro", addr: "15,TC Palya Main Road, Block 1, Akshaya Nagar, Ramamurthi Nagar, Bengaluru, Karnataka, 560016" },
    { name: "Shub Faucets", addr: "132/2, A C Garden, 4th Cross, Lalbagh Road, Bengaluru, Karnataka, 560027" },
    { name: "Siva Trading Company", addr: "#17/1, 1st Cross, Behind State Bank Of India, J.C.Road, Bengaluru, Karnataka, 560002" },
    { name: "Sri Mahesh Ceramics", addr: "No 205, Bommanahalli, Hosur Road, Bengaluru, Karnataka, 560068", map: "https://maps.app.goo.gl/xBF9gCNbEjmCX2HGA" },
    { name: "Starwood", addr: "No: 338, CQAL layout, Outpost Police station road, off, Kodigehalli Main Rd, Sahakar Nagar, Bengaluru, Karnataka 560092", map: "https://maps.app.goo.gl/cdk6CSjegysTuXJR8" },
    { name: "Vayuputra Collective", addr: "Koti Tower #14/A, 100 feet road, 6th Block, Sri M. Vishweshwaraiah Layout, Landmark Opposite KLE Law College,, Ullal, Karnataka 560091", map: "https://maps.app.goo.gl/P7Z2vXKpNzeC5viP7" },
    { name: "V-Tech Building Systems Private Limited", addr: "1st floor, Dr. Rajajinagar, V-tech showroom, MNS ARCADE, 6th Block, Rajajinagar, Bengaluru, Karnataka 560010", map: "https://maps.app.goo.gl/c8gR4XPxZ5cus9ws7" },
  ] },
  { slug: "hyderabad", city: "Hyderabad", state: "Telangana", stateSlug: "telangana", partners: [
    { name: "Ashirvad Agencies", addr: "K K Plaza, Plot NO 450 & 475, Ayyappa Society Road, 100 Feet Rd, Madhapur, Telangana 500081", map: "https://maps.app.goo.gl/oMQQEhtiwESVqBU56" },
    { name: "ENSYS Building Solutions", addr: "6-2-81,1st floor, Laxmi Enclave,Ganchibowli Circle, Hyderabad, 500032" },
    { name: "Jaya Build Mart", addr: "1, Gachibowli, Miyapur Road, New Hafeezpet, Bikshapathi Nagar, Hafeezpet, Kondapur, Telangana 500049", map: "https://maps.app.goo.gl/m31YjNtKS1aZjWc39" },
    { name: "Patny Sanitary", addr: "160 Patny Nagar, Patny Plaza, Near Anand Theater Sardar Patel Road, Telangana, 500016", map: "https://maps.app.goo.gl/YwKoEHxeM5bUMHJH7" },
    { name: "R R Building Products", addr: "Pent House, Survey No 349, 350, Subash Nagar, Dhoddi Village, Thrimulgherry, Medchal, Malkajgiri, Telangana, 500015", map: "https://maps.app.goo.gl/dyHDh3im6QiaDB5T6" },
    { name: "SNS Tile Bazar", addr: "236/1 & 236/2, Kamalapuri Colony Rd, Sri Nagar Colony, Hyderabad, Telangana 500073", map: "https://maps.app.goo.gl/AbMebXbNJTvPcDuF7" },
    { name: "Sree Enterprises", addr: "Sarswathi nagar, SMR Vinay Sky City, Rajnagar Colony, Saraswathi Colony, Uppal, Hyderabad, Telangana 500039" },
    { name: "Sri Shantinath Granite World", addr: "3rd Floor, Plot no. 23, Inner Ring Rd, near Indian oil Petrol Pump, Samathapuri Colony, Samathapuri, Nagole, Hyderabad, Telangana 500035", map: "https://maps.app.goo.gl/PkeTKAvWq2TzGea4A" },
    { name: "Tatva Decor", addr: "Plot No. 1, Ground Floor, Lakshmi Nivas, Renuka Yellamma Colony, Bachupally, Hyderabad, Telangana 500090", map: "https://maps.app.goo.gl/KGr3MFdUSVb5Dcgo7" },
    { name: "The Corridor Craft", addr: "2nd floor, Road No. 92, MLA Colony, Jubilee Hills, Hyderabad, Telangana 500096", map: "https://maps.app.goo.gl/5nz6fX75foJfffrV7" },
    { name: "The Spacery", addr: "Building No./Flat No.: SY NO 675/A/1/2 & 675/A/2, SSP MART, Bangalore Highway, Foodland Pariwar Dhaba, Shamshabad, Hyderabad, 501218" },
  ] },
  { slug: "chennai", city: "Chennai", state: "Tamil Nadu", stateSlug: "tamil-nadu", partners: [
    { name: "Dsigndoors Chennai", addr: "Dsign Doors, No. 52, Service Road Bypass Road, Kanthamapuram, Vanagaram, Chennai, Tamil Nadu, 600095", map: "https://maps.app.goo.gl/e7Jk6bu75XvbSYe96" },
    { name: "Euro Architrade Pvt Ltd", addr: "No 146, Sydenhans Road, Opposite Nehru Indoor Stadium Gate #1, Periahet, Chennai, Tamil Nadu 600003", map: "https://maps.app.goo.gl/DWQipQeCpQurTqka6" },
    { name: "Hardware Studio", addr: "188, Poonamallee High Rd, Dasspuram, Chetpet, Chennai, Tamil Nadu 600010", map: "https://maps.app.goo.gl/UGcYoVTTm4Zjhqt77" },
    { name: "Natural Exports", addr: "10, Pasumpon Muthuramalinga Thevar Road, Nandanam Extension, Nandanam, Chennai, Tamil Nadu 600035", map: "https://maps.app.goo.gl/mTTK1yNTbo31PAXW6" },
    { name: "Rukmendra Associates", addr: "Police Station, 867, Poonamallee High Rd, opp. Kilpauk, Kilpauk, Chennai, Tamil Nadu 600010", map: "https://maps.app.goo.gl/vAd4a2vWrK5hRnSt5" },
    { name: "S World Floor", addr: "#506, 2, 200 Feet Ring Road, Srinivasa Nagar, Madhavaram, Chennai, 600060" },
    { name: "United Mill Stores", addr: "United Mill Stores, 21, Vanier St, Parrys, George Town, Chennai, Tamil Nadu 600001", map: "https://maps.app.goo.gl/RyAutHLiWYBmM7f97" },
    { name: "Verleez Decors", addr: "SP 96,13 TH Street, South Avenue Road, Ambattur Industrial Estate, Chennai, 600058", map: "https://maps.app.goo.gl/Sr37Va59wWDAwY7h9" },
  ] },
  { slug: "coimbatore", city: "Coimbatore", state: "Tamil Nadu", stateSlug: "tamil-nadu", partners: [
    { name: "Beauty wares", addr: "396, Sathy Rd, near MRG Hero Showroom, Sivasakthi Colony, Ganapathy, Coimbatore, Tamil Nadu 641006", map: "https://maps.app.goo.gl/XNqkpPUAztRLvzjm6" },
    { name: "Doortisan Creations Private Limited", addr: "No. 52, Service Road Bypass Road, Service Rd, Kanthamapuram, Vanagaram, Tamil Nadu 600095", map: "https://maps.app.goo.gl/e7Jk6bu75XvbSYe96" },
    { name: "Jay Trading Company", addr: "1050, Mettupalayam Rd, Near Minitha Electricals, R.S. Puram, Coimbatore, Tamil Nadu 641002", map: "https://maps.app.goo.gl/NMjrdxznHN34E3Do9" },
    { name: "Lakshmi Ceraamics", addr: "321, Mettupalayam Rd, opp. to Murugan Mills, Tatabad, Coimbatore, Tamil Nadu 641043", map: "https://maps.app.goo.gl/siDQYWPrPn7FH2ddA" },
    { name: "Lakshmi Ceraamics", addr: "21-22, Cowley Brown Rd, next to Central Library, R.S. Puram, Coimbatore, Tamil Nadu 641002", map: "https://maps.app.goo.gl/Hp1GULrHEX3pQkAn7" },
    { name: "S.S. Marbles", addr: "PalkararThottam, Avinashi Rd, Goldwins, Civil Aerodrome Post, Coimbatore, Tamil Nadu 641014", map: "https://maps.app.goo.gl/5V3qP33Yib7HLsse8" },
  ] },
  { slug: "mysuru", city: "Mysuru", state: "Karnataka", stateSlug: "karnataka", partners: [
    { name: "Karnataka Pipe Centre", addr: "Udayaravi Rd, Kuvempu Nagara, Mysuru, Karnataka 570023", map: "https://maps.app.goo.gl/cehmMzpnoVZxEkKE9" },
  ] },
  { slug: "vijayawada", city: "Vijayawada", state: "Andhra Pradesh", stateSlug: "andhra-pradesh", partners: [
    { name: "Living Avenue Furniture and Interiors", addr: "RS 11/2 & 12/4, Living Avenue Rd, NH 16 Service Rd, beside D-Mart, opposite Reliance Digital, Tadepalle, Andhra Pradesh 522501", map: "https://maps.app.goo.gl/pcc9LdeL91HHm9Yb9" },
  ] },
  { slug: "kannur", city: "Kannur", state: "Kerala", stateSlug: "kerala", partners: [
    { name: "Bebeto Solutions", addr: "CP 11/313-B & C, Thavam Road, Nr.Ayurvedic Hospital, Cherukunnu, Kannur, Kerala 670301", map: "https://maps.app.goo.gl/h44UcfFCJuhcdqUN9" },
  ] },
  { slug: "mohali", city: "Mohali", state: "Punjab", stateSlug: "punjab", partners: [
    { name: "LA ESPADA", addr: "JLPL Corporate Office, 428, PLOT NO 428, Sector 82, Mohali, SAS Nagar, Punjab, 140308", map: "https://maps.app.goo.gl/edhn2RBGaLsjhpvs8" },
  ] },
];
