/* Everything people read on the site lives in this file. To fix a text or swap a link, you only need to edit here.
   Add a resource to LIB, then use its id in STUDY or MORE. */

/* ---------- the map: [path, description, [[room number, title, description, icon]]] ---------- */
const PATHS=[
['Pre-Automotive','No experience needed, nothing to install.',[
 [1,'What’s inside a modern car','Meet the computers and follow a message through them.','M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4'],
 [2,'How cars get hacked','The Jeep hack, keyless theft, and every way in.','M12 12h9M18 12v4M8 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8z'],
 [3,'Linux for car hackers','Only the commands the later rooms need.','M3 5h18v14H3zM7 10l3 2-3 2M12 15h4']]],
['CAN Bus Foundations','How the car’s computers talk, and how to join in.',[
 [4,'Your first CAN frame','IDs, bytes and hex, sent on a virtual bus.','M3 8h4v8h5V8h3v8h6'],
 [5,'Listening to the bus','Record traffic, filter it, play it back.','M4 12h3l2-6 4 12 3-9 1 3h3'],
 [6,'Find the turn signal','Hunt for one frame and send it yourself.','M11 5l-7 7 7 7v-4h9V9h-9z'],
 [7,'Challenge: open the doors','Same car, no instructions.','M5 11h14v9H5zM8 11V8a4 4 0 0 1 7.6-1.7']]],
['Diagnostics','The language garages use to question an ECU.',[
 [8,'Talking to an ECU','Requests, answers and error codes in UDS.','M4 5h16v11H9l-5 4zM8 10h8'],
 [9,'Sessions and Security Access','How an ECU decides whether to trust you.','M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6zM12 9v5'],
 [10,'Challenge: read the secret','One ECU, one hidden value, no hints.','M6 21V4h11l-2 4 2 4H6']]]];

/* ---------- library: id: [title, url, kind, topic, level 1-3, why, price?] ---------- */
const YT='https://www.youtube.com/watch?v=',GH='https://github.com/',LAB=GH+'dawidkantowicz/virtual-can-hacking-lab/blob/main/docs/',CSS='https://www.csselectronics.com/pages/';
const LIB={
multiecu:['Multi-ECU architecture explained',YT+'CPxhAUJKqVo','Video','Cars',1,'Why a car has a hundred small computers and not one big one.'],
ecufunc:['The function and purpose of all ECUs in a vehicle',YT+'2QRx7vsgHMQ','Video','Cars',1,'Goes through the main ones: engine, body, powertrain and transmission.'],
ecubasic:['Basics of the electronic control unit',YT+'1KM0QPqRhv8','Video','Cars',1,'What’s inside one ECU and how it turns sensor readings into actions.'],
vector:['Vector E-Learning','https://www.vector.com/en/business-unit/training-and-certification/elearning/','Course','Cars',2,'Free starter courses on car networks, from a company the industry buys its tools from. You may need an account.'],
bhlearn:['Block Harbor Learn','https://learn.blockharbor.io/intro-auto-cybersecurity/','Course','Cars',1,'An open introduction to the whole field: how vehicles are built, the regulations and risk assessment. No account needed.'],
secmap:['Automotive cybersecurity map (slides)','https://sos.asrg.io/wp-content/uploads/2023/09/Dr.-Andre-Weimerskirch_Presentation.pdf','Guide','Cars',2,'One picture of the whole field. Useful when you’re lost in the details.'],

jeeproad:['What a hacked Jeep looks like on the road',YT+'8UeJkQ9pz3s','Video','Security stories',1,'A news report on the 2015 Jeep research, with one of the two people who did it.'],
jeep10:['Ten years after the Jeep hack',YT+'YNUwfgq_Zt4','Video','Security stories',2,'The two original researchers look back at what changed and what didn’t. Keynote from VehicleSec 2025.'],
jeepbh:['Remote exploitation of an unaltered passenger vehicle',YT+'MAcHkASmXEc','Video','Security stories',3,'The original 2015 conference talk. Watch it for how they reasoned, step by step.'],
keyless:['Keyless car theft, and how to stop it','https://www.helpnetsecurity.com/2026/06/05/keyless-car-theft-protection/','Guide','Security stories',1,'What relay theft is, how common it is, and what an owner can do. From June 2026.'],
keyless2:['How keyless car theft works','https://motor1.com/features/813405/how-keyless-car-theft-works/','Guide','Security stories',1,'The same subject, written for car owners instead of security people.'],
handbook:['Car Hacker’s Handbook, 2014 edition','http://opengarages.org/handbook/','Book','Security stories',2,'The book that started it all. The first edition is free from its author.'],
handbook2:['Car Hacker’s Handbook, 2016 edition','https://www.penguinrandomhouse.com/books/565452/the-car-hackers-handbook-by-smith-craig','Book','Security stories',2,'The longer, updated edition. Worth buying once CAN makes sense to you.','Paid'],
horror:['Horror stories from the automotive industry',YT+'rAA-agcNeeg','Video','Security stories',3,'Mistakes that kept turning up across more than a hundred professional tests.'],
disclose:['The hack, the crash and two smoking barrels',YT+'MDndWJxfP-U','Video','Security stories',3,'What reporting a flaw to a carmaker is like, told by someone who did it.'],

linux50:['The 50 most popular Linux and terminal commands',YT+'ZtqBQ68cfJc','Course','Linux',1,'Colt Steele’s full beginner course. Type along, don’t just watch.'],
linuxintro:['Introduction to Linux and terminal commands',YT+'iwolPf6kN-k','Course','Linux',1,'An alternative if the first course isn’t your style.'],
journey:['Linux Journey','https://labex.io/linuxjourney','Course','Linux',1,'Short written lessons that start from nothing.'],
bandit:['OverTheWire: Bandit','https://overthewire.org/wargames/bandit/','Practice','Linux',1,'A free game played entirely in the terminal, made for complete beginners.'],

canvid:['CAN bus explained',YT+'oYps7vT708E','Video','CAN bus',1,'A simple introduction from CSS Electronics. A natural first video.'],
canart:['CAN bus explained: a simple intro',CSS+'can-bus-simple-intro-tutorial','Guide','CAN bus',1,'The written version, with pictures of every part of a frame.'],
kvaser:['CAN bus protocol tutorial','https://kvaser.com/can-protocol-tutorial','Guide','CAN bus',2,'From a company that makes CAN hardware. Shows who wins the bus, what the signal looks like on the wire, and how errors are caught.'],
cansignal:['CAN bus: networking so simple',YT+'QTTCqGtT6I4','Video','CAN bus',2,'Follows a message all the way down to the voltage on the two wires.'],
canguide:['CAN bus: a beginner’s guide, part 1',YT+'YBrU_eZM110','Video','CAN bus',1,'The physical side of the bus, then the protocol. First of two parts.'],
canerr:['CAN bus errors explained',CSS+'can-bus-errors-intro-tutorial','Guide','CAN bus',2,'What happens when a frame goes wrong, with recorded examples.'],
dbc:['DBC files explained',CSS+'can-dbc-file-database-intro','Guide','CAN bus',2,'How raw bytes become “87 km/h”. Has an editor you can play with.'],
canpdf:['CAN bus: the ultimate guide',CSS+'can-bus-ultimate-guide','Book','CAN bus',2,'Seventeen introductions in one free PDF, over 240 pages. Keep it as a reference.'],
kernel:['SocketCAN in the Linux kernel','https://docs.kernel.org/networking/can.html','Guide','CAN bus',3,'The official word on how Linux handles CAN, including virtual interfaces.'],
vcanvid:['can-utils over vcan',YT+'icEx1Q_U7J0','Video','CAN bus',1,'Sets up a virtual bus and uses the basic commands on it. No hardware.'],
labsetup:['Virtual CAN lab: setup',LAB+'01-setup.md','Guide','CAN bus',1,'From the author of this site: a virtual CAN bus on Kali Linux and your first frame, command by command.'],
labcan:['Virtual CAN lab: sniff, log and replay',LAB+'02-can-basics.md','Guide','CAN bus',2,'From the author of this site: record traffic to a file, play it back, and read it with a few lines of Python.'],
labicsim:['Virtual CAN lab: finding the turn signal',LAB+'03-icsim.md','Guide','CAN bus',2,'From the author of this site: room 6 again, in a real Linux terminal, first wrong guess included.'],
phantom:['Phantom Fob on TryHackMe','https://tryhackme.com/room/phantomfob','Practice','CAN bus',2,'A demo car whose key fob has no unlock button. You study the messages and make the missing one. About an hour. Needs an account.'],
icsimvid:['CAN analysis, part 1: introduction to CAN and ICSim',YT+'CxS-S91DWxY','Video','CAN bus',2,'First of three videos: how CAN works, the Linux commands, and the ICSim dashboard.'],
icsimcfg:['Virtual CAN: configuring ICSim',YT+'mQupRYb2c_Q','Video','CAN bus',2,'Installing the simulator, from Block Harbor, a car security company.'],

canutils:['can-utils',GH+'linux-can/can-utils','Tool','Tools',1,'candump, cansend, cansniffer and friends.'],
icsim:['ICSim',GH+'zombieCraig/ICSim','Practice','Tools',2,'The dashboard simulator. It’s free and it can’t break anything.'],
pycan:['python-can',GH+'hardbyte/python-can','Tool','Tools',2,'Read and send CAN frames from Python.'],
pycandoc:['python-can: SocketCAN quickstart','https://python-can.readthedocs.io/en/stable/interfaces/socketcan.html','Guide','Tools',2,'The page to have open while you write your first script.'],
cantools:['cantools',GH+'cantools/cantools','Tool','Tools',2,'Decodes frames with a DBC file, in Python or on the command line.'],
savvy:['SavvyCAN',GH+'collin80/SavvyCAN','Tool','Tools',2,'Graphs and filters for recorded traffic, when the terminal isn’t enough.'],
opendbc:['opendbc',GH+'commaai/opendbc','Tool','Tools',3,'Open DBC files for many real cars. See how manufacturers lay out their messages.'],
udsoncan:['python-udsoncan',GH+'pylessard/python-udsoncan','Tool','Tools',2,'Diagnostics from Python, with very readable documentation.'],
isotp:['python-can-isotp',GH+'pylessard/python-can-isotp','Tool','Tools',2,'Splits long messages into CAN frames and puts them back together.'],
udsc:['iso14229',GH+'driftregion/iso14229','Tool','Tools',3,'A UDS server and client in C. The server side is a base for your own simulated ECU.'],
elm:['ELM327-emulator',GH+'Ircama/ELM327-emulator','Practice','Tools',2,'Pretends to be a garage adapter plugged into a car, so you can practise at your desk.'],
ecubus:['EcuBus-Pro',GH+'ecubus/EcuBus-Pro','Tool','Tools',3,'An open-source desktop tool for diagnostics and network simulation.'],
renode:['Renode','https://renode.readthedocs.io','Tool','Tools',3,'Runs microcontroller firmware on your computer, without the board.'],
ramn:['RAMN','https://ramn.readthedocs.io/','Practice','Tools',3,'Toyota’s open miniature car network: four real ECUs made only of circuit boards.'],

obd:['OBD2 explained',CSS+'obd2-explained-simple-intro','Guide','Diagnostics',1,'The socket under the steering wheel and what it can tell you.'],
uds:['UDS explained',CSS+'uds-protocol-tutorial-unified-diagnostic-services','Guide','Diagnostics',2,'How requests and answers are built, and what ISO-TP is for, with real examples.'],
udsvid:['Unified Diagnostic Services explained',YT+'81IqluM86lc','Video','Diagnostics',2,'The same subject as a video, if the article feels dense.'],
udsvid2:['What is the UDS protocol?',YT+'Z51JTQQISJc','Video','Diagnostics',2,'Split into chapters: what UDS is, why it’s used, and an overview of its services.'],
secacc:['Security Access (0x27)',YT+'MP3QPNqy5-k','Video','Diagnostics',2,'How an ECU checks a tester before it allows anything sensitive.'],
bhuds:['UDS and XCP starter challenge','https://learn.blockharbor.io/proving-grounds/getting-started/','Practice','Diagnostics',2,'A simulated ECU with a step-by-step walkthrough from Block Harbor. The answers are on the page, so try before you scroll. Free, needs an account.'],
bhpg:['Proving Grounds','https://learn.blockharbor.io/proving-grounds','Practice','Diagnostics',3,'Block Harbor’s practice challenges, with walkthroughs for the first ones. Work at your own pace.'],

embedded:['Modern Embedded Systems Programming',"https://www.youtube.com/playlist?list=PLPW8O6W-1chwyTzI3BHwBLbGQoPFxPAPM",'Course','Protecting cars',2,'A long, hands-on course on microcontrollers in C.'],
bootvid:['Secure boot explained',YT+'h-T-aSsu0mc','Video','Protecting cars',2,'How a chip refuses to start software it doesn’t trust.'],
hsm:['How to secure automotive ECUs',YT+'SWnrMeW9-Kw','Video','Protecting cars',3,'A 2019 ESCRYPT webinar on the small vault inside an ECU that guards its keys.'],
mcuboot:['MCUboot',GH+'mcu-tools/mcuboot','Tool','Protecting cars',3,'An open secure bootloader you can run and read.'],
keysec:['No cybersecurity without key security','https://cdn.vector.com/cms/content/know-how/_technical-articles/Security_Key_Managment_AutomobilElektronik_201909_PressArticle_EN.pdf','Guide','Protecting cars',3,'A short Vector article on the hard part: who holds which key.'],
secocvid:['AUTOSAR secure onboard communication',YT+'cmDPCWj4klE','Video','Protecting cars',3,'The answer to room 6: how a dashboard can tell a real message from a fake.'],
secoc:['SecOC protocol specification','https://www.autosar.org/fileadmin/standards/R25-11/FO/AUTOSAR_FO_PRS_SecOCProtocol.pdf','Standard','Protecting cars',3,'The official document. Read the first chapters, keep the rest for reference.'],
autosec:['AUTOSAR security overview','https://www.autosar.org/fileadmin/standards/R25-11/FO/AUTOSAR_FO_EXP_SecurityOverview.pdf','Standard','Protecting cars',3,'Every protection in the standard, explained in one place.'],
uptane:['Uptane','https://uptane.org','Standard','Protecting cars',3,'An open design for software updates that stay safe even if a server is broken into.'],
defeng:['An overview of automotive defensive engineering',YT+'MfTNv9SXd-o','Video','Protecting cars',3,'What’s now being built into cars to make all of this harder.'],
defnet:['Analysis and defense of automotive networks',YT+'a1huGwMjjd4','Video','Protecting cars',3,'How to notice that someone is talking on the bus who shouldn’t be.'],

r155:['UN Regulation No. 155','https://unece.org/transport/documents/2021/03/standards/un-regulation-no-155-cyber-security-and-cyber-security','Standard','Rules and risk',2,'The law that made car cybersecurity mandatory. The full text is free.'],
r156:['UN Regulation No. 156','https://unece.org/transport/documents/2021/03/standards/un-regulation-no-156-software-update-and-software-update','Standard','Rules and risk',2,'Its partner, about software updates. Also free to read.'],
iso21434:['ISO/SAE 21434','https://www.iso.org/standard/70918.html','Standard','Rules and risk',3,'The engineering standard behind it all. The preview is free, and a second edition is in the works.','Paid'],
iso5112:['ISO/PAS 5112','https://www.iso.org/standard/80840.html','Standard','Rules and risk',3,'How to audit a carmaker’s cybersecurity. Builds on ISO 19011, the general guide to auditing.','Paid'],
r155iso:['R155 and ISO/SAE 21434: how they relate',YT+'_oxzVNYhO4k','Video','Rules and risk',1,'A webinar on how the law and the standard fit together. Watch it before you open the documents.'],
taralist:['TARA training',"https://www.youtube.com/playlist?list=PLcKbFosm6LVTiV0tBNikU3G8ikfYC_kBq",'Course','Rules and risk',2,'A whole playlist on risk assessment for cars.'],
taracourse:['Two-hour TARA course','https://www.cyeqt.com/en/automotive-tara-2-hour-video-course-iso-sae-21434/','Course','Rules and risk',2,'Ends with a complete assessment on video. Pause before each step and try it yourself. Free for now, needs an account.'],
tarahow:['How to perform a TARA',YT+'l4eG6AE6Ke8','Video','Rules and risk',2,'A webinar that follows the standard closely.'],
nhtsa:['Cybersecurity best practices for modern vehicles','https://www.nhtsa.gov/sites/nhtsa.gov/files/2022-09/cybersecurity-best-practices-safety-modern-vehicles-2022-pre-final-tag_0_0.pdf','Guide','Rules and risk',2,'The US road safety agency’s advice to carmakers. Free to read.'],
enisa:['Good practices for security of smart cars','https://www.enisa.europa.eu/sites/default/files/publications/Good%20practices%20for%20security%20of%20Smart%20Cars.pdf','Guide','Rules and risk',2,'The European view, with a list of threats and what to do about each.'],
isac:['Auto-ISAC best practice guides','https://automotiveisac.com/publications-project-resources','Guide','Rules and risk',2,'Written by the carmakers themselves. Also where to sign up for their community calls.'],
atm:['Automotive Threat Matrix','https://atm.automotiveisac.com/','Guide','Rules and risk',3,'A shared vocabulary for attacks on cars, in the style of MITRE ATT&CK.'],

asrg:['Automotive Security Research Group','https://asrg.io/','Community','People and lists',1,'A non-profit community with local groups and online talks.'],
chv:['Car Hacking Village','https://www.carhackingvillage.com/','Community','People and lists',1,'The meeting point at DEF CON, with challenges and recorded talks.'],
escar:['escar','https://escar.info/','Community','People and lists',3,'The main conference on embedded security in cars. Its programme shows what the field is working on.','Paid'],
aws1:['awesome-vehicle-security',GH+'jaredthecoder/awesome-vehicle-security','Guide','People and lists',2,'The biggest list on the subject. Many of the links here came from it.'],
aws2:['awesome-canbus',GH+'iDoka/awesome-canbus','Guide','People and lists',2,'Every CAN tool you could want, and some you couldn’t.'],
aws3:['awesome-automotive',GH+'Marcin214/awesome-automotive','Guide','People and lists',2,'Wider than security: AUTOSAR, safety, networks and testing.']};

/* ---------- study pages: id: [parent, title, promise, idea[], steps[[label,id]], checks[], next, nextLabel] ---------- */
const STUDY={
'room-2':['Pre-Automotive','How cars get hacked','You’ll be able to say how a car can be reached, and from how far away.',
 ['A car can be reached from three distances. Someone sitting inside can use the garage socket or a USB port. Someone nearby can use radio: the key, Bluetooth, Wi-Fi. Someone far away can use the car’s mobile connection, or the company’s servers behind the phone app.','The farther away an attack works, the more cars it can reach at once. That’s why the 2015 Jeep research changed the whole industry, and why the rules you’ll meet later exist.'],
 [['Start here','jeeproad'],['Then','keyless'],['Then','jeep10'],['Go deeper','secmap'],['Go deeper','handbook']],
 ['Name six ways into a car and sort them by distance: inside, nearby, far away','Tell the Jeep story in one minute, without notes','Explain relay theft to a car owner, and what they can do about it','Say why a flaw in a company’s server can be worse than one in a door lock'],'room-3','Next: Linux for car hackers'],
'room-3':['Pre-Automotive','Linux for car hackers','You’ll be comfortable in a terminal, which is where every later tool lives.',
 ['You don’t need to know all of Linux. Moving between folders, reading files, searching text and joining commands with a pipe covers almost everything in the rooms ahead.','A pipe sends the output of one command into the next. A car’s recorded traffic can be a million lines long, so “show me only this ID, and count it” is something you’ll do every day.'],
 [['Start here','linux50'],['Or read','journey'],['Practise','bandit'],['Next tool','canutils']],
 ['Create, copy, move and delete files without a mouse','Search a text file for one word and count the matches in a single line','Explain what sudo does, and why you shouldn’t use it by habit','Finish Bandit up to level 10 without a walkthrough'],'room-4','Next: Your first CAN frame'],
'room-4':['CAN Bus Foundations','Your first CAN frame','You’ll send a message on a virtual bus and know what every part of it means.',
 ['A classic CAN frame carries an ID and up to eight bytes of data. Both are written in hex, because two hex digits are exactly one byte.','When two ECUs start talking at the same moment, the lower ID wins and the other one waits. Nothing is lost, and important messages simply get low IDs.'],
 [['Start here','canvid'],['Then read','canart'],['Try it','labsetup'],['Or watch it','vcanvid'],['Go deeper','kvaser'],['Go deeper','kernel']],
 ['Draw a frame and label its ID, length and data','Turn 1A0 into a decimal number and back again on paper','Say which of two IDs wins the bus, and why','Set up vcan0 and send a frame without looking anything up','Explain what the resistors at both ends of the wire are for'],'room-5','Next: Listening to the bus'],
'room-5':['CAN Bus Foundations','Listening to the bus','You’ll record traffic, filter it and turn raw bytes into real values.',
 ['Raw frames are only numbers. To make sense of them you record traffic, look at one ID at a time, and compare its bytes with what the car was doing.','Carmakers keep the meaning in a DBC file. It says which bits hold the speed, and what to multiply them by to get km/h.'],
 [['Start here','dbc'],['Try it','labcan'],['The tools','canutils'],['Write a script','pycandoc'],['Decode it','cantools'],['See it','savvy']],
 ['Record a minute of traffic to a file and play it back','Show only one ID, then every ID except that one','Write a Python script that prints one ID as it arrives','Decode one signal by hand, then check it with cantools','Tell a counter byte from a sensor byte by looking at it'],'room-6','Next: Find the turn signal'],
'room-7':['CAN Bus Foundations','Challenge: open the doors','The same simulated car, and nobody tells you where to look.',
 ['There’s no new theory here. The method from room 6 works for anything on the bus: change one thing, see what moves, then test your guess.','What’s being tested is whether you can do it alone and explain it afterwards. Writing it up is half of the challenge.'],
 [['Watch first','icsimvid'],['Set it up','icsimcfg'],['Practise on','icsim'],['Then another car','phantom']],
 ['Solve it in ICSim without reading its source code or a walkthrough','Write your method down so that someone else can repeat it','Explain what the car could have done to notice you'],'room-8','Next: Talking to an ECU'],
'room-8':['Diagnostics','Talking to an ECU','You’ll follow a conversation between a garage tester and a car.',
 ['CAN frames are announcements. Diagnostics is a conversation: a tester asks one ECU a question and that ECU answers. The language is called UDS.','A normal answer repeats the request’s number plus 40 in hex. A refusal starts with 7F and ends with a reason. Answers are often longer than eight bytes, so a helper called ISO-TP cuts them into pieces.'],
 [['Start here','obd'],['Then watch','udsvid'],['Then read','uds'],['Try it','elm'],['Write a script','udsoncan']],
 ['Explain the difference between OBD-II and UDS','Look at an answer and say whether it’s a yes or a no','Name five UDS services and what each is for','Say why ISO-TP has to exist'],'room-9','Next: Sessions and Security Access'],
'room-9':['Diagnostics','Sessions and Security Access','You’ll understand how an ECU decides whether to trust you.',
 ['An ECU doesn’t offer everything to everyone. It starts in a default session, where a tester can do very little. Stronger services need another session, and the sensitive ones need the tester to prove who they are.','The usual way is a challenge: the ECU sends a random number, and only someone who holds the secret can work out the right answer. It’s only as strong as the way that secret is kept, which is why newer designs use certificates.'],
 [['Start here','secacc'],['Read again','uds'],['See the advice','nhtsa'],['Go deeper','autosec']],
 ['Say why there is more than one session','Explain the challenge and answer with an example from everyday life','Say why one secret shared by every car of a model is a bad idea','Explain what certificates improve'],'room-10','Next: Read the secret'],
'room-10':['Diagnostics','Challenge: read the secret','This time you build the puzzle.',
 ['Make a small simulated ECU that keeps one hidden value and gives it only to someone who asks in the right way. You’ll learn more about diagnostics from building it than from solving someone else’s.','Then hand it to a friend. If they get stuck where you didn’t expect, you’ve found a hole in your explanation.'],
 [['Solve one first','bhuds'],['Then build yours','udsoncan'],['Or in C','udsc'],['Needed for both','isotp'],['See a real one','ramn']],
 ['Your ECU answers a correct request and refuses a wrong one with the right code','Someone else solves it using only your instructions','You can explain every byte of the exchange'],'directions','Try the three directions'],
pentester:['Directions','Vehicle pentester','Finds weaknesses in cars before criminals do, with written permission, and helps fix them.',
 ['The job is less about breaking in and more about method: agree what may be tested, test it, prove what you found, and explain it so that an engineer can fix it.','Everything here is for simulators, open test boards and hardware you own. Testing anyone else’s car or server needs their written permission.'],
 [['Build a base','handbook'],['Build a base','embedded'],['A lab you own','ramn'],['A lab you own','renode'],['Learn from others','jeepbh'],['Learn from others','horror'],['Know the defences','defeng'],['Work like a pro','disclose'],['Work like a pro','atm'],['Test yourself','bhpg'],['Meet people','chv']],
 ['Finish all ten rooms','Run a lab of your own, simulated or real','Give a five-minute talk on one published case: what failed, and what fixed it','Publish one test report on your own lab, with scope, method, finding and fix'],'directions','Compare all three directions',
 ['Junior penetration tester (embedded or product)','Product security analyst','Vehicle security test engineer']],
engineer:['Directions','Automotive security engineer','Builds the protections into the car.',
 ['In room 6 the dashboard believed your message because it couldn’t check who sent it. This direction is about closing that gap: software that only starts if it’s genuine, messages that carry proof, and updates nobody can swap.','C is the language here. Start it early and practise a little every week.'],
 [['Learn the ground','embedded'],['Learn the ground','vector'],['Trusted software','bootvid'],['Trusted software','mcuboot'],['Keys','hsm'],['Keys','keysec'],['Trusted messages','secocvid'],['Trusted messages','secoc'],['Safe updates','uptane'],['Safe updates','r156'],['The big picture','autosec']],
 ['Write small C programs and explain where each could go wrong','Explain secure boot to someone who has never heard of it','Say what SecOC protects against, and what it doesn’t','Build a demo that refuses to start unsigned firmware, on a board or in Renode'],'directions','Compare all three directions',
 ['Embedded software engineer with a security focus','Automotive cybersecurity engineer','Security test engineer']],
compliance:['Directions','Compliance','Makes sure a carmaker can prove its cars are secure enough to sell.',
 ['Since July 2024, new cars can’t be registered in the EU without cybersecurity approval under UN R155. Someone has to assess the risks, collect the evidence and get through the audit.','The core skill is the risk assessment, called a TARA: what’s worth protecting, what could go wrong, how bad it would be, how hard it is to do, and what you’ll do about it.'],
 [['Start here','bhlearn'],['Then watch','r155iso'],['Read the law','r155'],['Read the law','r156'],['Learn the method','taralist'],['Learn the method','taracourse'],['The standard','iso21434'],['Threat ideas','atm'],['Good practice','enisa'],['Good practice','nhtsa'],['Auditing','iso5112'],['Auditing','isac']],
 ['Explain R155, R156 and ISO 21434 in one sentence each','Find in R155 what a manufacturer must show an approval authority','Write a TARA for one feature, such as unlocking from a phone','Have someone question your ratings, and defend or change them'],'directions','Compare all three directions',
 ['Automotive cybersecurity analyst','TARA or CSMS specialist','Cybersecurity auditor, automotive']]};
const MORE={'room-1':['multiecu','ecufunc','ecubasic','vector','bhlearn'],'room-6':['labicsim','icsim','icsimvid','canutils','secocvid']};

/* ---------- starting point: [what you can already do, room it belongs to] ---------- */
const START=[['Name five computers in a car and say what the gateway does',1],['Search a log file from a Linux terminal',3],['Label every part of a CAN frame',4],['Turn raw bytes into a speed with a DBC file',5],['Look at a UDS answer and say whether it’s a yes or a no',8]];

/* ---------- glossary: id: [term, meaning] ---------- */
const GLOSS={
arb:['Arbitration','How a CAN bus settles it when two ECUs start talking at once. The lower ID wins and the other waits.'],
auth:['Authentication','Proving who you are, or that a message really comes from who it claims.'],
autosar:['AUTOSAR','A shared blueprint for ECU software, used by many carmakers and suppliers.'],
boot:['Bootloader','The small program that runs first in an ECU and starts, or replaces, the main software.'],
bus:['Bus','Shared wiring that several computers talk over. Everyone on it hears everything.'],
can:['CAN','Controller Area Network, the most common bus in cars. Two twisted wires and short messages.'],
canfd:['CAN FD','A newer, faster CAN that fits up to 64 bytes in a frame instead of 8.'],
cert:['Certificate','A digital ID card, signed by someone both sides trust.'],
chall:['Challenge and response','One side sends a random number, and the other proves it knows a secret by answering correctly.'],
counter:['Counter','A byte that goes up with every message, so the receiver notices missing or repeated ones.'],
csms:['CSMS','Cybersecurity management system. How a carmaker organises security over the whole life of its cars.'],
dbc:['DBC file','The dictionary for a CAN bus. It says which bits mean what and how to scale them.'],
ecu:['ECU','Electronic control unit. A small computer in a car with one job.'],
firmware:['Firmware','The software stored inside a device such as an ECU.'],
frame:['Frame','One message on a CAN bus: an ID, a length and the data.'],
fresh:['Freshness value','A number that’s never used twice, so that an old message can’t be sent again.'],
gateway:['Gateway','The computer between a car’s networks. It decides which messages may cross.'],
hex:['Hex','Counting in sixteens, with 0 to 9 and A to F. Two hex digits are one byte.'],
hsm:['HSM','Hardware security module. A protected corner of a chip that keeps keys and never shows them.'],
info:['Infotainment','The screen, radio, maps and phone pairing.'],
isotp:['ISO-TP','Splits a long message into several CAN frames and joins them again.'],
mac:['MAC','Message authentication code. A short proof that a message is genuine, made with a secret key both sides share.'],
nrc:['Negative response','A UDS refusal. It starts with 7F and ends with a code for the reason.'],
obd:['OBD-II','The standard garage socket, and the basic questions any car must answer through it.'],
oem:['OEM','In this industry, the carmaker itself: BMW, Toyota, Volkswagen.'],
ota:['OTA','Over the air. Updating a car’s software through its mobile connection.'],
relay:['Relay attack','Extending the radio signal between a key and its car, so the car thinks the key is close.'],
replay:['Replay','Recording a real message and sending the same one again later.'],
secoc:['SecOC','Secure onboard communication. AUTOSAR’s way of adding a freshness value and a MAC to messages.'],
sboot:['Secure boot','The chip checks a signature before it starts any software, and refuses if it’s wrong.'],
session:['Session','The mode an ECU is in during diagnostics. Each one allows different services.'],
socketcan:['SocketCAN','The part of Linux that makes a CAN bus look like a normal network card.'],
sudo:['sudo','Runs one Linux command as the administrator.'],
tara:['TARA','Threat analysis and risk assessment. The core method of ISO/SAE 21434.'],
tele:['Telematics','The car’s own mobile connection, used for emergency calls, apps and updates.'],
tier1:['Tier 1','A company that supplies finished parts straight to a carmaker, such as Bosch or Aptiv.'],
type:['Type approval','Official permission to sell a vehicle model. In the EU it now includes cybersecurity.'],
uds:['UDS','Unified Diagnostic Services. The language testers use to question an ECU.'],
vcan:['vcan','A CAN bus that exists only inside Linux. Perfect for practice.']};
const WORDS={'room-1':['ecu','bus','gateway','tele','info'],'room-2':['relay','tele','obd','oem'],'room-3':['sudo','vcan','socketcan'],'room-4':['frame','hex','arb','canfd','vcan'],'room-5':['dbc','counter','socketcan'],'room-6':['frame','auth','replay','mac','fresh','secoc'],'room-7':['bus','replay'],'room-8':['uds','obd','isotp','nrc'],'room-9':['session','chall','cert','auth'],'room-10':['uds','isotp','nrc'],pentester:['firmware','oem','tier1'],engineer:['sboot','hsm','boot','secoc','mac','fresh','ota'],compliance:['type','csms','tara','oem','tier1']};

/* ---------- interview practice: [question, what a good answer covers] ---------- */
const ASK={
pentester:[
['You get a test ECU and two weeks. What do you do on the first day?','Written permission and scope, what’s off limits, and how to keep people safe if the unit controls something that moves. A copy of its original state. A plan for how you’ll record every step.'],
['Why can a message on a CAN bus be faked?','Everyone on the bus hears everything, the ID describes the content and not the sender, and classic CAN has no authentication. A strong answer adds what stands in the way: gateways, signed messages and monitoring.'],
['Explain a serious finding to someone who isn’t technical.','What it means for the driver, how hard it would be to do, what proves it, and what should be done. No jargon, and no drama.'],
['You find a flaw in a car that’s already on the road. What now?','Stop testing on it, report it through the manufacturer’s disclosure contact, agree on a timeline, and don’t publish before a fix is out.'],
['What’s the difference between a vulnerability and a risk?','A vulnerability is a weakness. A risk combines how bad the result would be with how likely or feasible it is. Give one example where the weakness is real but the risk is low.']],
engineer:[
['What does secure boot stop, and what can’t it stop?','It stops changed software from starting. It doesn’t fix bugs in genuine software or stop attacks while it’s running. Mention that the first check has to live in hardware that can’t be changed.'],
['Why does SecOC need a freshness value as well as a MAC?','The MAC proves the content is genuine. Without freshness, a genuine message can be recorded and sent again. A strong answer mentions keeping the counters in step after a restart.'],
['Why not simply encrypt all CAN traffic?','Hiding the speed isn’t the main problem. Trusting it is. Frames are short and timing is tight. SecOC protects authenticity, not secrecy.'],
['Where should an ECU keep its keys?','In a hardware security module, never readable from the main program. Different keys per vehicle, and a plan for loading them in the factory and replacing them later.'],
['What can go wrong when you read a CAN frame in C?','Trusting the length field, reading past the data, shifting a type that’s too small, mixing up byte order or signs. Say how you’d test for each one.']],
compliance:[
['What’s the difference between R155 and ISO/SAE 21434?','R155 is a regulation: without it there’s no approval to sell. ISO/SAE 21434 is an engineering standard that describes how to do the work. Following it helps you show you meet R155, but it isn’t an approval by itself.'],
['Walk me through a TARA.','Assets, damage scenarios and their impact, threat scenarios and attack paths, feasibility, then the risk value and the decision: avoid, reduce, share or retain it. Use one small example all the way through.'],
['How is a CSMS like an ISO 27001 ISMS, and how is it different?','Both are management systems with roles, risks, audits and improvement. An ISMS protects a company’s information. A CSMS is about vehicles: from first design, through suppliers, to cars that are already sold.'],
['A supplier’s part turns out to be insecure. Whose problem is it?','The carmaker holds the approval and has to manage its suppliers’ risks. A strong answer mentions responsibilities agreed in writing from the start, and evidence from both sides.'],
['What has to happen after the car is sold?','Watching for new threats, judging and fixing vulnerabilities, handling incidents, and safe updates under R156. The manufacturer also reports on its monitoring at least once a year.']]};

/* ---------- the three directions, for people who can't choose: [the job in one line, what you learn, a small task to try, its name on the button] ---------- */
const TRY={
pentester:['You find out how something fails, and you prove it.','You’ll learn method, scope and permission, running your own test lab, and reporting a flaw responsibly.','Write half a page about your trick in room 6: what you did, what proves it worked, and how you’d fix it.','Writing the report'],
engineer:['You build things that are hard to fool.','You’ll learn embedded C, secure boot and keys, signed messages, and safe updates.','Write a few lines of code, in any language, that read <code>2B6#01000000</code> and say which arrow is on. Then make it refuse a broken frame.','Writing the code'],
compliance:['You work out what could go wrong, and get people to deal with it.','You’ll learn ISO/SAE 21434, UN R155 and R156, risk assessment (TARA), and preparing for an audit.','Take unlocking a car from a phone. Name three things that could go wrong. For each, say how bad it would be and how hard it is to do. Then pick the one you’d fix first.','Weighing the risks']};
const UNSURE='That’s fine. Start with vehicle pentester. Its first step is a handbook that covers the whole car, so you’ll see the most before you have to decide.';
const SWITCH='You can switch whenever you like, and everything you’ve ticked stays ticked.';
