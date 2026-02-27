import { useState, useMemo } from "react";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend } from "recharts";

const RAW = [{"name":"Algeria","continent":"Africa","data":{"2000":54790398570,"2001":59413400924,"2002":61516103406,"2003":73482264191,"2004":91913680985,"2005":107046618670,"2006":123084258693,"2007":142482739810,"2008":180383848331,"2009":150317292079,"2010":177785053940,"2011":218331946925,"2012":227143746076,"2013":229701430292,"2014":238942664193,"2015":187493855609,"2016":180763839522,"2017":189880896903,"2018":194554483656,"2019":193459662091,"2020":164873415325,"2021":186231205262,"2022":225638456572,"2023":247626161016,"2024":263619794507}},{"name":"Egypt, Arab Rep.","continent":"Africa","data":{"2000":99838543960,"2001":96684636119,"2002":85146067416,"2003":80288461538,"2004":78782467532,"2005":89660339660,"2006":107426086957,"2007":130437828371,"2008":162818181818,"2009":189147005445,"2010":218983666062,"2011":235989672978,"2012":279116666667,"2013":288434108527,"2014":305595408895,"2015":329366576819,"2016":332441717791,"2017":248362771739,"2018":262588632527,"2019":318678815490,"2020":383817841547,"2021":424671765456,"2022":476747720365,"2023":395926075163,"2024":389059911004}},{"name":"Morocco","continent":"Africa","data":{"2000":43017455402,"2001":43831480208,"2002":47077192188,"2003":58029363354,"2004":66114145451,"2005":68852658069,"2006":75883823301,"2007":86947913287,"2008":101822906949,"2009":101154952241,"2010":100865329473,"2011":110080631332,"2012":106937392311,"2013":115739287305,"2014":119130841412,"2015":110413823842,"2016":111572947005,"2017":118540573368,"2018":127341147582,"2019":128920266409,"2020":121353645057,"2021":142022058447,"2022":130951926351,"2023":144417103250,"2024":154430996473}},{"name":"Tunisia","continent":"Africa","data":{"2000":21473528161,"2001":22065832449,"2002":23141616605,"2003":27453902261,"2004":31183885241,"2005":32272186695,"2006":34376664601,"2007":38915353867,"2008":44859439902,"2009":43455740497,"2010":46206091938,"2011":48123325825,"2012":47311401813,"2013":48685446414,"2014":50271812921,"2015":45779494042,"2016":44360072680,"2017":42163530591,"2018":42686504460,"2019":41905642419,"2020":42491780918,"2021":47073234359,"2022":44948769171,"2023":48196281784,"2024":53409988745}},{"name":"Libya","continent":"Africa","data":{"2000":38270954138,"2001":34112093927,"2002":20481889764,"2003":26265625000,"2004":33122307692,"2005":47334691241,"2006":60094231607,"2007":68032978391,"2008":86710767415,"2009":60808562033,"2010":75380825062,"2011":48169263294,"2012":92540938129,"2013":75351107029,"2014":57372355592,"2015":48717501321,"2016":49912073701,"2017":67157452182,"2018":76686029772,"2019":69254496472,"2020":46854285441,"2021":35217995647,"2022":43246297922,"2023":45096462972,"2024":46636278902}},
{"name":"China","continent":"Asia","data":{"2000":1223754919971,"2001":1355036590252,"2002":1489821682051,"2003":1683903309844,"2004":1984196551300,"2005":2317551298052,"2006":2791498472804,"2007":3604055822572,"2008":4667346414522,"2009":5189577094998,"2010":6192564874453,"2011":7671757207851,"2012":8673664713189,"2013":9743124247267,"2014":10674533168257,"2015":11280814787469,"2016":11456024084962,"2017":12537559062283,"2018":14147765772964,"2019":14560167101283,"2020":14996414166715,"2021":18201698719564,"2022":18316765021690,"2023":18270356654533,"2024":18743803170827}},{"name":"India","continent":"Asia","data":{"2000":468395521654,"2001":485440139204,"2002":514939140319,"2003":607700687237,"2004":709152728831,"2005":820383763511,"2006":940259888788,"2007":1216736438835,"2008":1198895139006,"2009":1341888016995,"2010":1675615519485,"2011":1823051829895,"2012":1827637590410,"2013":1856721507622,"2014":2039126479155,"2015":2103588360045,"2016":2294796885663,"2017":2651474262755,"2018":2702929641649,"2019":2835606256558,"2020":2674851578587,"2021":3167270623260,"2022":3346107287731,"2023":3638489096034,"2024":3912686168582}},{"name":"Japan","continent":"Asia","data":{"2000":4968359075957,"2001":4374711694091,"2002":4182846045874,"2003":4519561645254,"2004":4893116005657,"2005":4831467035390,"2006":4601663122650,"2007":4579750920355,"2008":5106679115127,"2009":5289493117994,"2010":5759071769013,"2011":6233147172341,"2012":6272362996105,"2013":5212328181166,"2014":4896994405353,"2015":4444930651964,"2016":5003677627544,"2017":4930837369151,"2018":5040880939325,"2019":5117993853017,"2020":5054068005376,"2021":5039148168861,"2022":4262463317797,"2023":4213167237906,"2024":4026210821147}},{"name":"Korea, Rep.","continent":"Asia","data":{"2000":576179387820,"2001":547656279895,"2002":627246933730,"2003":702714855194,"2004":793175561887,"2005":934901071333,"2006":1053216909888,"2007":1172614086540,"2008":1047339010225,"2009":943941876219,"2010":1143672241150,"2011":1253289537501,"2012":1278046536287,"2013":1370632955321,"2014":1484488526272,"2015":1466038936206,"2016":1499679823910,"2017":1623074183502,"2018":1725373496825,"2019":1651422932448,"2020":1644312831906,"2021":1818432106880,"2022":1673916511800,"2023":1712792854202}},{"name":"Indonesia","continent":"Asia","data":{"2000":165021012078,"2001":160446947785,"2002":195660611165,"2003":234772463824,"2004":256836875295,"2005":285868619196,"2006":364570515618,"2007":432216737775,"2008":510228634992,"2009":539580085612,"2010":755094157622,"2011":892969104563,"2012":917869913333,"2013":912524136718,"2014":890814755534,"2015":860854232686,"2016":931877364038,"2017":1015618744160,"2018":1042271532989,"2019":1119099871350,"2020":1059054842698,"2021":1186509691087,"2022":1319101183380,"2023":1371169301564,"2024":1396300098191}},{"name":"Bangladesh","continent":"Asia","data":{"2000":53369787319,"2001":53991289844,"2002":54724081491,"2003":60158929188,"2004":65108544250,"2005":69476001239,"2006":71795736172,"2007":79611644975,"2008":91636997371,"2009":102475158191,"2010":115275540051,"2011":128607482310,"2012":133310747603,"2013":149998957434,"2014":172886611654,"2015":195146608978,"2016":265224515675,"2017":293732446625,"2018":321362752442,"2019":351231654604,"2020":373979442362,"2021":416271647911,"2022":460131689083,"2023":437415333018,"2024":450119424622}},{"name":"Thailand","continent":"Asia","data":{"2000":126392224254,"2001":120296476180,"2002":134300904400,"2003":152280615246,"2004":172895685155,"2005":189318408469,"2006":221758296022,"2007":262942621455,"2008":291382982431,"2009":281710630187,"2010":341104766329,"2011":370818739624,"2012":397558325279,"2013":420333654593,"2014":407339040198,"2015":401296238228,"2016":413366349748,"2017":456356813537,"2018":506754208404,"2019":543976691794,"2020":500461898480,"2021":506194668790,"2022":495644697588,"2023":515906283941,"2024":526411265428}},{"name":"Viet Nam","continent":"Asia","data":{"2000":31172518403,"2001":32685198809,"2002":35064105501,"2003":39552513232,"2004":45427854693,"2005":57633255738,"2006":66371664817,"2007":77414425532,"2008":99130304099,"2009":106014659565,"2010":147201173197,"2011":172595049184,"2012":195590661129,"2013":213708811665,"2014":233451469643,"2015":239258328382,"2016":257096001178,"2017":281353605987,"2018":310106478395,"2019":334365270497,"2020":346615738538,"2021":366474752771,"2022":413445230669,"2023":433857681378,"2024":476388230307}},{"name":"Malaysia","continent":"Asia","data":{"2000":93789736842,"2001":92783947368,"2002":100845526316,"2003":110202368421,"2004":124749473684,"2005":143534405819,"2006":162692258307,"2007":193549569478,"2008":230811614370,"2009":202257453037,"2010":255017638456,"2011":297951668675,"2012":314443047642,"2013":323276235524,"2014":338066095097,"2015":301355266965,"2016":301256033870,"2017":319109094160,"2018":358788845713,"2019":365177721022,"2020":337456163961,"2021":373784823673,"2022":407605841348,"2023":399705137434,"2024":421972102254}},{"name":"Singapore","continent":"Asia","data":{"2000":96076539926,"2001":89793790670,"2002":92538372870,"2003":97646401096,"2004":115033593101,"2005":127807848728,"2006":148627286361,"2007":180941701358,"2008":193617323539,"2009":194150283772,"2010":239807980591,"2011":279356499090,"2012":295092888077,"2013":307576360585,"2014":314863580758,"2015":307998545269,"2016":319646468521,"2017":343673334902,"2018":377123710561,"2019":376161998830,"2020":349165858545,"2021":436591382250,"2022":509017841147,"2023":505439514078,"2024":547386645892}},{"name":"Philippines","continent":"Asia","data":{"2000":83669788377,"2001":78921234458,"2002":84307345888,"2003":87039092974,"2004":95001999685,"2005":107419977318,"2006":127652926368,"2007":155980408673,"2008":181624626327,"2009":175974755881,"2010":208368893151,"2011":234216730291,"2012":261920540963,"2013":283902828589,"2014":297483555338,"2015":306445871242,"2016":318627003017,"2017":328480736803,"2018":346841896587,"2019":376823402239,"2020":361751145452,"2021":394087359848,"2022":404353369605,"2023":437055627244,"2024":461617509782}},
{"name":"Australia","continent":"Australia","data":{"2000":416167815093,"2001":379629301675,"2002":395788696012,"2003":467739079790,"2004":614659980083,"2005":695692898677,"2006":748417562770,"2007":855007458585,"2008":1056112427190,"2009":928762122698,"2010":1148838233481,"2011":1398610616773,"2012":1547532281116,"2013":1577123329411,"2014":1468265356428,"2015":1351296372254,"2016":1206836962282,"2017":1325582658157,"2018":1427809041019,"2019":1392723834563,"2020":1328414058378,"2021":1556735770437,"2022":1690858246994,"2023":1728057316696,"2024":1752193307380}},{"name":"New Zealand","continent":"Australia","data":{"2000":52623281957,"2001":53872425917,"2002":66627729311,"2003":88250885550,"2004":103905210084,"2005":114720129550,"2006":111538810713,"2007":137188946866,"2008":133437126590,"2009":121663439315,"2010":146887902524,"2011":168484908960,"2012":176560711239,"2013":191012364177,"2014":201518402787,"2015":178224167088,"2016":189100085275,"2017":206745969246,"2018":211985631173,"2019":213006341102,"2020":213029554654,"2021":253977931815,"2022":249509991440,"2023":255194972673,"2024":260235932559}},
{"name":"Germany","continent":"Europe","data":{"2000":1966980701145,"2001":1966381496642,"2002":2102350798306,"2003":2534715518349,"2004":2852317768062,"2005":2893393187362,"2006":3046308753671,"2007":3484056680855,"2008":3808786022313,"2009":3479800820863,"2010":3468154343000,"2011":3824828563521,"2012":3597896500945,"2013":3808086291482,"2014":3965800686310,"2015":3423568450957,"2016":3537784107981,"2017":3763092263753,"2018":4052008447224,"2019":3957208055216,"2020":3940142541354,"2021":4348297440388,"2022":4163596357879,"2023":4525703903628,"2024":4659929336891}},{"name":"United Kingdom","continent":"Europe","data":{"2000":1665534876683,"2001":1649827263567,"2002":1785729916067,"2003":2054422857143,"2004":2421525082387,"2005":2543180000000,"2006":2708441582337,"2007":3090510204082,"2008":2929411764706,"2009":2412840006232,"2010":2485482596185,"2011":2663805834828,"2012":2707089726615,"2013":2784853502534,"2014":3064708247921,"2015":2927911140917,"2016":2689106566900,"2017":2680148052335,"2018":2871340347582,"2019":2851407164908,"2020":2696778386608,"2021":3143323050707,"2022":3114042471144,"2023":3369861888973,"2024":3643834188783}},{"name":"France","continent":"Europe","data":{"2000":1360959069477,"2001":1370376677299,"2002":1492427756382,"2003":1835095983049,"2004":2109792297237,"2005":2192146403028,"2006":2317861544691,"2007":2655816911867,"2008":2926802941586,"2009":2700075882519,"2010":2646230027988,"2011":2870408553990,"2012":2683007095787,"2013":2816077607875,"2014":2861236112552,"2015":2442483452643,"2016":2470407619777,"2017":2588868323335,"2018":2781576320884,"2019":2722793515172,"2020":2647926055110,"2021":2966433692008,"2022":2796302210399,"2023":3051831611385,"2024":3162079073496}},{"name":"Italy","continent":"Europe","data":{"2000":1149661363439,"2001":1172041488806,"2002":1281746271196,"2003":1582930016539,"2004":1812808753295,"2005":1864982261287,"2006":1958563654386,"2007":2222524108128,"2008":2417508414187,"2009":2209484319013,"2010":2144936254535,"2011":2306974020278,"2012":2097929495122,"2013":2153225581941,"2014":2173255507986,"2015":1845428048839,"2016":1887111188177,"2017":1970720904585,"2018":2099435266459,"2019":2019606796584,"2020":1907481094079,"2021":2179207773596,"2022":2104067630319,"2023":2304605139863,"2024":2372774547793}},{"name":"Spain","continent":"Europe","data":{"2000":598102854756,"2001":627798682379,"2002":708938227244,"2003":907963217058,"2004":1069829382515,"2005":1154667551776,"2006":1261846683275,"2007":1476746276855,"2008":1636115447613,"2009":1496587590848,"2010":1427989078917,"2011":1487568659241,"2012":1330994811670,"2013":1362186923158,"2014":1380244561362,"2015":1206164777553,"2016":1243015667917,"2017":1321754088819,"2018":1431642809327,"2019":1403496387686,"2020":1289783836971,"2021":1461244901853,"2022":1446498147749,"2023":1620090734957,"2024":1722745978335}},{"name":"Netherlands","continent":"Europe","data":{"2000":417649282154,"2001":432536219669,"2002":475529972123,"2003":582435617082,"2004":661224886143,"2005":688133699636,"2006":737593995289,"2007":853499460873,"2008":957901566041,"2009":878954223140,"2010":852464982433,"2011":913140741333,"2012":845689017066,"2013":883951539007,"2014":901556501756,"2015":775743675303,"2016":797163949290,"2017":848233537846,"2018":929733599797,"2019":928903005576,"2020":932560861701,"2021":1054472123450,"2022":1046540797549,"2023":1154361305398,"2024":1227543925316}},{"name":"Russian Federation","continent":"Europe","data":{"2000":259710142197,"2001":306602070621,"2002":345470494418,"2003":430347420185,"2004":591016690732,"2005":764015973481,"2006":989932071353,"2007":1299703478482,"2008":1660848058303,"2009":1222645900056,"2010":1524916715224,"2011":2045922753398,"2012":2208293553878,"2013":2292470078346,"2014":2059241589895,"2015":1363482182198,"2016":1276786350881,"2017":1574199360089,"2018":1657328773461,"2019":1693115002708,"2020":1493075894362,"2021":1829186719575,"2022":2291612121335,"2023":2071505725031,"2024":2173835806672}},{"name":"Switzerland","continent":"Europe","data":{"2000":279216033870,"2001":286582672434,"2002":309301422430,"2003":362075086508,"2004":403912891033,"2005":418284865885,"2006":441634672197,"2007":490740715595,"2008":567267767519,"2009":554212916092,"2010":598851027948,"2011":715888126682,"2012":686420221558,"2013":706234937371,"2014":726537809430,"2015":694118186380,"2016":687895460903,"2017":695200834102,"2018":725568717468,"2019":721369112727,"2020":741999406006,"2021":815309330987,"2022":828508926958,"2023":894424821645,"2024":936564198049}},{"name":"Poland","continent":"Europe","data":{"2000":172953527033,"2001":191823200371,"2002":199694463256,"2003":218561225998,"2004":256268656145,"2005":306999913151,"2006":345897630736,"2007":429715132138,"2008":535612030672,"2009":440891472247,"2010":478111630684,"2011":527848543023,"2012":498148649703,"2013":518179836405,"2014":542134167179,"2015":480054118583,"2016":473259623976,"2017":528356723263,"2018":594616632477,"2019":602683770145,"2020":605914186118,"2021":689170171187,"2022":695607522885,"2023":812451128979,"2024":914696430325}},{"name":"Sweden","continent":"Europe","data":{"2000":262905197442,"2001":242499249693,"2002":267373345247,"2003":334074051173,"2004":384547211147,"2005":391690329314,"2006":422530427476,"2007":490050156833,"2008":514616528349,"2009":434313804907,"2010":492753255886,"2011":570541353129,"2012":549742183874,"2013":584128116410,"2014":577730245154,"2015":501698263621,"2016":514218206628,"2017":536083940229,"2018":551312498430,"2019":532169294166,"2020":545147614972,"2021":637186904844,"2022":579895717344,"2023":585489968189,"2024":610117791237}},{"name":"Norway","continent":"Europe","data":{"2000":171457201936,"2001":174239354071,"2002":195914852576,"2003":229385469337,"2004":265268662473,"2005":309978579744,"2006":346915160682,"2007":402643260488,"2008":464917553191,"2009":387976400617,"2010":431052143940,"2011":501360549669,"2012":512777309841,"2013":526014468085,"2014":501736471833,"2015":388159512246,"2016":370956547619,"2017":401745275035,"2018":439788625884,"2019":408742840909,"2020":367633418887,"2021":503367986030,"2022":596297651036,"2023":482949731777,"2024":483727398216}},{"name":"Belgium","continent":"Europe","data":{"2000":236792460312,"2001":236746141604,"2002":258383599375,"2003":318082528507,"2004":369214712443,"2005":385714762230,"2006":408259840869,"2007":470922156309,"2008":517328087920,"2009":485014525992,"2010":481556503720,"2011":527196649049,"2012":498414364945,"2013":524097026599,"2014":537987419164,"2015":461044767545,"2016":474271566740,"2017":500908767352,"2018":542638913428,"2019":536726344405,"2020":529694473502,"2021":598522422242,"2022":593614574326,"2023":644655275112,"2024":664564181487}},{"name":"Ireland","continent":"Europe","data":{"2000":100207610430,"2001":109346669230,"2002":128596035288,"2003":164670771260,"2004":194372115041,"2005":211876989656,"2006":232180617162,"2007":270079279420,"2008":275447471451,"2009":236443117248,"2010":221985621538,"2011":241337364610,"2012":227270922957,"2013":243301556085,"2014":266787238499,"2015":302391428540,"2016":305733136181,"2017":348532394024,"2018":395461216460,"2019":407124824065,"2020":436555518400,"2021":531306516908,"2022":548570250342,"2023":551394889340,"2024":577389475010}},
{"name":"United States","continent":"North America","data":{"2000":10250952000000,"2001":10581929000000,"2002":10929108000000,"2003":11456450000000,"2004":12217196000000,"2005":13039197000000,"2006":13815583000000,"2007":14474228000000,"2008":14769862000000,"2009":14478067000000,"2010":15048971000000,"2011":15599732000000,"2012":16253970000000,"2013":16880683000000,"2014":17608138000000,"2015":18295019000000,"2016":18804913000000,"2017":19612102000000,"2018":20656516000000,"2019":21539982000000,"2020":21354105000000,"2021":23681171000000,"2022":26006893000000,"2023":27720709000000,"2024":29184890000000}},{"name":"Canada","continent":"North America","data":{"2000":744773415932,"2001":738981792355,"2002":760649334098,"2003":895540646635,"2004":1026690238278,"2005":1173108598779,"2006":1319264809591,"2007":1468820407783,"2008":1552989690722,"2009":1374625142157,"2010":1617343367486,"2011":1793326630175,"2012":1828366481522,"2013":1846597421835,"2014":1805749878440,"2015":1556508816217,"2016":1527994741907,"2017":1649265644244,"2018":1725329192783,"2019":1743725183673,"2020":1655684730000,"2021":2022378748423,"2022":2190411080134,"2023":2173339670064,"2024":2241253230970}},
{"name":"Brazil","continent":"South America","data":{"2000":655448231984,"2001":559983634799,"2002":509795273807,"2003":558233745652,"2004":669289424806,"2005":891633839894,"2006":1107626541435,"2007":1397114486369,"2008":1695855083498,"2009":1666996438581,"2010":2208837745101,"2011":2616156223918,"2012":2465227802807,"2013":2472819535557,"2014":2456043727199,"2015":1802212206815,"2016":1795693482853,"2017":2063514977366,"2018":1916933898011,"2019":1873288205060,"2020":1476107231310,"2021":1670647398905,"2022":1951923942083,"2023":2191131765685,"2024":2179412080829}},{"name":"Argentina","continent":"South America","data":{"2000":284203750000,"2001":268696750000,"2002":97724004252,"2003":127586973492,"2004":164657930453,"2005":198737095012,"2006":232557260817,"2007":287530508431,"2008":361558037110,"2009":332976484578,"2010":423627422092,"2011":530158122010,"2012":545982375701,"2013":552025140252,"2014":526319673732,"2015":594749285413,"2016":557532320663,"2017":643628393281,"2018":524819892360,"2019":447754683615,"2020":385740508437,"2021":486564085480,"2022":632790070063,"2023":646075277525,"2024":633266692534}},{"name":"Colombia","continent":"South America","data":{"2000":99875074951,"2001":98200641203,"2002":97945812803,"2003":94644969157,"2004":117092416666,"2005":145600529606,"2006":161792958905,"2007":206229540926,"2008":242504150473,"2009":232468663110,"2010":286498534095,"2011":334966134805,"2012":370691143018,"2013":382093697078,"2014":381240864422,"2015":293492370193,"2016":282720100286,"2017":311866875157,"2018":334198218098,"2019":323031701193,"2020":270348342541,"2021":318524633225,"2022":345632492851,"2023":366291836138,"2024":418542042920}},{"name":"Chile","continent":"South America","data":{"2000":78339750721,"2001":71574739561,"2002":70264045939,"2003":76492579644,"2004":99075985774,"2005":122294145163,"2006":153843518171,"2007":172491076034,"2008":179894594475,"2009":171777900624,"2010":217051209239,"2011":251382573894,"2012":267024782487,"2013":277395018842,"2014":259560978224,"2015":242450355831,"2016":249344863928,"2017":276154259981,"2018":295857562992,"2019":278285058719,"2020":254042159309,"2021":315325547162,"2022":301226575540,"2023":335518054098,"2024":330267137372}},{"name":"Peru","continent":"South America","data":{"2000":51744749133,"2001":52030158775,"2002":54777553515,"2003":58731030122,"2004":66768703498,"2005":76060606061,"2006":88643193062,"2007":102170981144,"2008":120550599815,"2009":120822986521,"2010":147527631521,"2011":171761737047,"2012":192650021649,"2013":201175543571,"2014":200786250583,"2015":189802976286,"2016":191898104390,"2017":211007984081,"2018":222597009739,"2019":228346006004,"2020":201409694756,"2021":226328766460,"2022":246065570308,"2023":266958720838,"2024":289221969060}}];

const fmt = v => v>=1e12?`$${(v/1e12).toFixed(2)}T`:v>=1e9?`$${(v/1e9).toFixed(1)}B`:`$${(v/1e6).toFixed(0)}M`;
const fmtS = v => v>=1e12?`${(v/1e12).toFixed(1)}T`:v>=1e9?`${(v/1e9).toFixed(0)}B`:`${(v/1e6).toFixed(0)}M`;
const growthRate = (c,p) => p&&p>0?((c-p)/Math.abs(p))*100:null;

function detectShocks(country, dropThreshold = 4) {
  const yrs = Object.keys(country.data).map(Number).sort((a,b)=>a-b);
  const shocks = [];
  for (let i = 2; i < yrs.length; i++) {
    const curr = country.data[yrs[i]];
    const prev = country.data[yrs[i-1]];
    const prev2 = country.data[yrs[i-2]];
    const g = growthRate(curr, prev);
    const gPrev = growthRate(prev, prev2);
    if (g == null || gPrev == null) continue;
    const drop = gPrev - g;
    if (g < 0 && drop > dropThreshold) {
      let recoveryYr = null;
      let recoveryG = null;
      for (let j = i+1; j < yrs.length; j++) {
        const rg = growthRate(country.data[yrs[j]], country.data[yrs[j-1]]);
        if (rg != null && rg > 0) { recoveryYr = yrs[j]; recoveryG = rg; break; }
      }
      const depth = Math.abs(g);
      const speed = recoveryYr ? recoveryYr - yrs[i] : null;
      shocks.push({
        year: yrs[i],
        growthAtShock: parseFloat(g.toFixed(2)),
        prevGrowth: parseFloat(gPrev.toFixed(2)),
        drop: parseFloat(drop.toFixed(2)),
        depth: parseFloat(depth.toFixed(2)),
        recoveryYear: recoveryYr,
        recoveryGrowth: recoveryG ? parseFloat(recoveryG.toFixed(2)) : null,
        recoverySpeed: speed,
        severity: depth > 8 ? "Severe" : depth > 4 ? "Moderate" : "Mild",
      });
    }
  }
  return shocks;
}

function buildGlobalShockMap() {
  const map = {};
  RAW.forEach(c => {
    const shocks = detectShocks(c);
    shocks.forEach(sh => {
      if (!map[sh.year]) map[sh.year] = [];
      map[sh.year].push({ country: c.name, continent: c.continent, ...sh });
    });
  });
  return map;
}

function computeDNA(country) {
  const yrs = Object.keys(country.data).map(Number).sort((a,b)=>a-b);
  const growths = [];
  for (let i = 1; i < yrs.length; i++) {
    const g = growthRate(country.data[yrs[i]], country.data[yrs[i-1]]);
    if (g != null) growths.push(g);
  }
  if (growths.length < 5) return null;
  const avg = growths.reduce((a,b)=>a+b,0) / growths.length;
  const variance = growths.reduce((a,b)=>a+(b-avg)**2,0) / growths.length;
  const stdDev = Math.sqrt(variance);
  const growthPower = Math.min(100, Math.max(0, (avg / 10) * 100));
  const stability = Math.min(100, Math.max(0, 100 - (stdDev / 15) * 100));
  const posYears = growths.filter(g=>g>0).length;
  const shockResistance = (posYears / growths.length) * 100;
  let totalRecovery = 0, recoveryCnt = 0;
  for (let i = 0; i < growths.length - 1; i++) {
    if (growths[i] < 0 && growths[i+1] > 0) { totalRecovery += growths[i+1]; recoveryCnt++; }
  }
  const recoverySpeed = recoveryCnt > 0 ? Math.min(100, (totalRecovery / recoveryCnt / 12) * 100) : 50;
  const first5 = growths.slice(0,5).reduce((a,b)=>a+b,0)/5;
  const last5  = growths.slice(-5).reduce((a,b)=>a+b,0)/5;
  const momentum = Math.min(100, Math.max(0, 50 + (last5 - first5) * 5));
  const consistent = growths.filter(g => Math.abs(g - avg) < 2).length;
  const consistency = (consistent / growths.length) * 100;
  return {
    growthPower: parseFloat(growthPower.toFixed(1)),
    stability: parseFloat(stability.toFixed(1)),
    shockResistance: parseFloat(shockResistance.toFixed(1)),
    recoverySpeed: parseFloat(recoverySpeed.toFixed(1)),
    momentum: parseFloat(momentum.toFixed(1)),
    consistency: parseFloat(consistency.toFixed(1)),
    overall: parseFloat(((growthPower+stability+shockResistance+recoverySpeed+momentum+consistency)/6).toFixed(1)),
    avgGrowth: parseFloat(avg.toFixed(2)),
    stdDev: parseFloat(stdDev.toFixed(2)),
  };
}

const CONT_COLOR = {"Africa":"#f59e0b","Asia":"#3b82f6","Australia":"#10b981","Europe":"#8b5cf6","North America":"#ef4444","South America":"#06b6d4"};
const PAL = ["#38bdf8","#f87171","#4ade80","#facc15","#c084fc","#22d3ee","#fb923c","#f472b6","#a3e635","#818cf8"];

function regime(g){
  if(g==null)return{label:"N/A",color:"#475569",bg:"#0f172a"};
  if(g>=5)return{label:"High Growth",color:"#10b981",bg:"#022c22"};
  if(g>=2)return{label:"Growth",color:"#38bdf8",bg:"#0c1e30"};
  if(g>=0)return{label:"Stagnation",color:"#f59e0b",bg:"#2d1800"};
  return{label:"Contraction",color:"#f87171",bg:"#2d0000"};
}

function buildSeries(c){
  const yrs=Object.keys(c.data).map(Number).sort((a,b)=>a-b);
  const hist=yrs.map((yr,i)=>{
    const gdp=c.data[yr];
    const prev=i>0?c.data[yrs[i-1]]:null;
    const g=growthRate(gdp,prev);
    return{year:yr,gdp,growth:g?parseFloat(g.toFixed(2)):null};
  });
  const vals=hist.map(d=>d.gdp);
  const alpha=0.4,beta=0.25;
  let lev=vals[0],trd=vals[1]-vals[0];
  for(let i=1;i<vals.length;i++){const pl=lev,pt=trd;lev=alpha*vals[i]+(1-alpha)*(pl+pt);trd=beta*(lev-pl)+(1-beta)*pt;}
  const res=vals.slice(-5).map((v,i,a)=>i===0?0:v-a[i-1]);
  const rmse=Math.sqrt(res.reduce((s,r)=>s+r*r,0)/res.length);
  const lastYr=hist[hist.length-1].year;
  const forecast=Array.from({length:5},(_,i)=>{const y=i+1,fc=lev+trd*y,b=rmse*Math.sqrt(y)*1.8;return{year:lastYr+y,gdp:Math.max(0,fc),upper:fc+b,lower:Math.max(0,fc-b),isForecast:true};});
  return{hist,forecast};
}

const Tip=({active,payload,label})=>{
  if(!active||!payload?.length)return null;
  return(<div style={{background:"#060d1a",border:"1px solid #0d2040",borderRadius:5,padding:"9px 13px",fontSize:10,fontFamily:"monospace"}}>
    <div style={{color:"#94a3b8",marginBottom:4}}>{label}</div>
    {payload.map((p,i)=>p.value!=null&&<div key={i} style={{color:p.color||"#e2e8f0",marginBottom:1}}>{p.name}: <b>{Math.abs(p.value)>1e8?fmt(p.value):p.value.toFixed(2)+"%"}</b>{p.payload?.isForecast&&<span style={{color:"#94a3b8"}}> est.</span>}</div>)}
  </div>);
};

export default function App(){
  const [tab,setTab]=useState("trends");
  const [sel,setSel]=useState(["United States","China","India","Germany","Brazil"]);
  const [showFc,setShowFc]=useState(true);
  const [showG,setShowG]=useState(false);
  const [contFilter,setContFilter]=useState("All");
  const [cmpYr,setCmpYr]=useState("2020");
  const [briefC,setBriefC]=useState("United States");
  const [brief,setBrief]=useState("");
  const [bLoad,setBLoad]=useState(false);
  const [bErr,setBErr]=useState("");
  const [dnaCountry,setDnaCountry]=useState("United States");
  const [dnaCompare,setDnaCompare]=useState("China");
  const [shockThreshold,setShockThreshold]=useState(4);
  const [shockContinent,setShockContinent]=useState("All");

  const allYears=Object.keys(RAW[0].data).sort();
  const toggle=name=>setSel(p=>p.includes(name)?p.length>1?p.filter(n=>n!==name):p:p.length<8?[...p,name]:p);

  const chartData=useMemo(()=>{
    const allYrs=new Set();
    const sMap={};
    sel.forEach(name=>{const c=RAW.find(r=>r.name===name);if(!c)return;const s=buildSeries(c);sMap[name]=s;s.hist.forEach(d=>allYrs.add(d.year));if(showFc)s.forecast.forEach(d=>allYrs.add(d.year));});
    return Array.from(allYrs).sort().map(yr=>{
      const row={year:yr};
      sel.forEach(name=>{const s=sMap[name];if(!s)return;const h=s.hist.find(d=>d.year===yr);if(h){row[name]=showG?h.growth:h.gdp;}else if(showFc){const f=s.forecast.find(d=>d.year===yr);if(f){row[name]=showG?null:f.gdp;row[`${name}_fc`]=true;row.isForecast=true;}}});
      return row;
    });
  },[sel,showFc,showG]);

  const {contMap,contYears}=useMemo(()=>{
    const cm={};
    RAW.forEach(c=>{if(!cm[c.continent])cm[c.continent]={};Object.entries(c.data).forEach(([yr,v])=>{cm[c.continent][yr]=(cm[c.continent][yr]||0)+v;});});
    const cy=[...new Set(RAW.flatMap(c=>Object.keys(c.data).map(Number)))].sort((a,b)=>a-b);
    return{contMap:cm,contYears:cy};
  },[]);

  const contChartData=useMemo(()=>contYears.map(yr=>{const row={year:yr};Object.keys(CONT_COLOR).forEach(cont=>{row[cont]=contMap[cont]?.[yr]||0;});return row;}),[contMap,contYears]);

  const compareData=useMemo(()=>{
    const filtered=contFilter==="All"?RAW:RAW.filter(c=>c.continent===contFilter);
    return filtered.map(c=>({name:c.name,continent:c.continent,gdp:c.data[cmpYr]||null})).filter(d=>d.gdp).sort((a,b)=>b.gdp-a.gdp).slice(0,20);
  },[contFilter,cmpYr]);

  const shockData=useMemo(()=>[2008,2009,2010,2020,2021,2022].map(yr=>{
    const row={year:yr};
    sel.slice(0,5).forEach(name=>{const c=RAW.find(r=>r.name===name);if(!c)return;const curr=c.data[yr],prev=c.data[yr-1];row[name]=curr&&prev?parseFloat(growthRate(curr,prev).toFixed(2)):null;});
    return row;
  }),[sel]);

  const allDNA = useMemo(()=>{
    return RAW.map(c=>({ name:c.name, continent:c.continent, ...computeDNA(c) }))
      .filter(d=>d.overall!=null)
      .sort((a,b)=>b.overall-a.overall);
  },[]);

  const dnaRadarData = useMemo(()=>{
    const dims = ["growthPower","stability","shockResistance","recoverySpeed","momentum","consistency"];
    const labels = ["Growth Power","Stability","Shock Resistance","Recovery Speed","Momentum","Consistency"];
    const c1 = allDNA.find(d=>d.name===dnaCountry);
    const c2 = allDNA.find(d=>d.name===dnaCompare);
    return dims.map((dim,i)=>({
      dim: labels[i],
      [dnaCountry]: c1?c1[dim]:0,
      [dnaCompare]: c2?c2[dim]:0,
    }));
  },[dnaCountry, dnaCompare, allDNA]);

  const globalShockMap = useMemo(()=>buildGlobalShockMap(),[]);

  const shockEvents = useMemo(()=>{
    const map = globalShockMap;
    const allEvents = [];
    Object.entries(map).forEach(([yr, events])=>{
      events.forEach(e=>{
        if(shockContinent==="All"||e.continent===shockContinent) allEvents.push({...e,year:Number(yr)});
      });
    });
    return allEvents.sort((a,b)=>a.year-b.year||b.depth-a.depth);
  },[globalShockMap, shockContinent]);

  const shockTimeline = useMemo(()=>{
    const years = [...new Set(Object.keys(globalShockMap).map(Number))].sort((a,b)=>a-b);
    return years.map(yr=>({
      year: yr,
      total: globalShockMap[yr]?.length||0,
      severe: globalShockMap[yr]?.filter(e=>e.severity==="Severe").length||0,
      moderate: globalShockMap[yr]?.filter(e=>e.severity==="Moderate").length||0,
      mild: globalShockMap[yr]?.filter(e=>e.severity==="Mild").length||0,
    }));
  },[globalShockMap]);

  const statsFor=name=>{
    const c=RAW.find(r=>r.name===name);if(!c)return null;
    const s=buildSeries(c);
    const lat=s.hist[s.hist.length-1],first=s.hist[0];
    const avg=(s.hist.slice(1).filter(d=>d.growth!=null).reduce((a,d)=>a+d.growth,0)/s.hist.slice(1).filter(d=>d.growth!=null).length).toFixed(1);
    return{lat,first,totalG:((lat.gdp-first.gdp)/first.gdp*100).toFixed(0),avg,fc5:s.forecast[4],fc1:s.forecast[0]};
  };

  const genBrief=async()=>{
    setBLoad(true);setBrief("");setBErr("");
    const c=RAW.find(r=>r.name===briefC);
    if(!c){setBErr("Not found");setBLoad(false);return;}
    const s=buildSeries(c);
    const prompt=`You are a senior macroeconomic analyst. Write a concise 3-paragraph economic brief for ${briefC} (${c.continent}).

Nominal GDP history (USD):
${s.hist.slice(-10).map(d=>`${d.year}: ${fmt(d.gdp)} (YoY: ${d.growth!=null?d.growth.toFixed(1)+"%":"N/A"})`).join("\n")}

Key shocks:
- 2008→2009 (GFC): ${(()=>{const g=growthRate(c.data[2009],c.data[2008]);return g!=null?g.toFixed(1)+"%":"N/A";})()}
- 2019→2020 (COVID): ${(()=>{const g=growthRate(c.data[2020],c.data[2019]);return g!=null?g.toFixed(1)+"%":"N/A";})()}

5-Year Forecast (2025-2029):
${s.forecast.map(d=>`${d.year}: ${fmt(d.gdp)} [${fmt(d.lower)}–${fmt(d.upper)}]`).join("\n")}

Write 3 paragraphs:
1. ECONOMIC TRAJECTORY: Key growth phases 2000-2024, structural drivers, and turning points.
2. SHOCK RESILIENCE: Impact of GFC 2008 and COVID 2020, recovery pattern and structural implications.
3. FORWARD OUTLOOK: What the forecast implies, key risks, upside scenarios, policy recommendation.

Be precise with data, analytically sharp, honest about uncertainty. Max 280 words. No bullet points.`;
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,messages:[{role:"user",content:prompt}]})});
      const data=await res.json();
      setBrief(data.content?.map(b=>b.text||"").join("")||"No response.");
    }catch(e){setBErr("API error. Please try again.");}
    setBLoad(false);
  };

  const s={
    app:{background:"#0a1120",minHeight:"100vh",fontFamily:"'Courier New',monospace",color:"#e2e8f0"},
    hdr:{background:"linear-gradient(90deg,#050b16,#071428,#050b16)",borderBottom:"1px solid #1e4a7a",padding:"18px 24px",display:"flex",alignItems:"center",justifyContent:"space-between"},
    ttl:{fontSize:20,fontWeight:900,color:"#f8fafc",fontFamily:"Georgia,serif",letterSpacing:"0.03em",margin:0},
    sub:{fontSize:9,color:"#7eb8f7",letterSpacing:"0.2em",marginTop:3},
    bdg:(c)=>({background:"#0d1e35",border:`1px solid ${c||"#0d2a4a"}`,color:c?"#38bdf8":"#7eb8f7",padding:"3px 9px",borderRadius:3,fontSize:9,letterSpacing:"0.1em"}),
    body:{padding:"18px 24px",maxWidth:1300,margin:"0 auto"},
    tabs:{display:"flex",borderBottom:"1px solid #1e4a7a",marginBottom:18,flexWrap:"wrap"},
    tab:(a)=>({padding:"9px 16px",background:a?"#071428":"transparent",border:"1px solid "+(a?"#1e4a7a":"transparent"),borderBottom:a?"1px solid #050b16":"1px solid transparent",color:a?"#38bdf8":"#94a3b8",cursor:"pointer",fontSize:9,letterSpacing:"0.12em",marginBottom:-1,borderRadius:"3px 3px 0 0"}),
    card:{background:"#0d1e35",border:"1px solid #0a1d35",borderRadius:5,padding:16,marginBottom:14},
    sec:{fontSize:8,letterSpacing:"0.2em",color:"#7eb8f7",textTransform:"uppercase",marginBottom:10,paddingBottom:6,borderBottom:"1px solid #1e4a7a"},
    grid:(n)=>({display:"grid",gridTemplateColumns:`repeat(${n},1fr)`,gap:10,marginBottom:14}),
    stat:{background:"#0a1120",border:"1px solid #0a1d35",borderRadius:4,padding:"10px 13px"},
    sl:{fontSize:8,color:"#7eb8f7",letterSpacing:"0.15em",textTransform:"uppercase"},
    sv:{fontSize:19,fontWeight:700,color:"#f8fafc",marginTop:2,fontFamily:"Georgia,serif"},
    ss:{fontSize:10,color:"#94a3b8",marginTop:1},
    cBtn:(active,col)=>({padding:"3px 9px",background:active?`${col}18`:"#050b16",border:`1px solid ${active?col:"#1e4a7a"}`,color:active?col:"#94a3b8",borderRadius:3,cursor:"pointer",fontSize:9,transition:"all 0.15s"}),
    tBtn:(a)=>({padding:"4px 10px",background:a?"#071e38":"#050b16",border:`1px solid ${a?"#0d2a4a":"#1e4a7a"}`,color:a?"#38bdf8":"#94a3b8",borderRadius:3,cursor:"pointer",fontSize:9}),
    sel:{background:"#0a1120",border:"1px solid #0a1d35",color:"#e2e8f0",padding:"5px 9px",borderRadius:3,fontSize:11,fontFamily:"monospace"},
    brief:{background:"#0a1120",border:"1px solid #0a1d35",borderRadius:4,padding:16,fontSize:12,lineHeight:1.85,color:"#94a3b8",whiteSpace:"pre-wrap",minHeight:100},
    gen:{padding:"9px 20px",background:"linear-gradient(135deg,#1e3a8a,#0369a1)",border:"none",borderRadius:4,color:"#f0f9ff",cursor:"pointer",fontSize:9,letterSpacing:"0.1em",fontFamily:"monospace"},
    regBadge:(g)=>({display:"inline-block",padding:"1px 6px",background:regime(g).bg,border:`1px solid ${regime(g).color}44`,color:regime(g).color,borderRadius:2,fontSize:8}),
  };

  return(
    <div style={s.app}>
      <div style={s.hdr}>
        <div>
          <div style={s.ttl}>MACRO·LENS</div>
          <div style={s.sub}>ECONOMIC TRENDS · TURNING POINTS · FORECASTING · WORLD BANK GDP 2000–2024</div>
        </div>
        <div style={{display:"flex",gap:8}}>
          <div style={s.bdg()}>NOMINAL GDP · USD</div>
          <div style={{...s.bdg(),...{color:"#a78bfa",borderColor:"#3b0764"}}}>AI BRIEFS</div>
        </div>
      </div>

      <div style={s.body}>
        <div style={s.tabs}>
          {[["trends","TREND EXPLORER"],["compare","CROSS-COUNTRY"],["continent","CONTINENTS"],["shocks","SHOCK ANALYSIS"],["dna","🧬 DNA FINGERPRINT"],["autoShock","⚡ AUTO SHOCK DETECT"],["brief","AI BRIEF"]].map(([id,lbl])=>(
            <button key={id} style={s.tab(tab===id)} onClick={()=>setTab(id)}>{lbl}</button>
          ))}
        </div>

        {/* TRENDS */}
        {tab==="trends"&&(
          <div>
            <div style={s.card}>
              <div style={s.sec}>SELECT COUNTRIES (up to 8)</div>
              <div style={{display:"flex",gap:5,flexWrap:"wrap",marginBottom:10}}>
                {RAW.map((c,i)=>(
                  <button key={c.name} style={s.cBtn(sel.includes(c.name),PAL[sel.indexOf(c.name)]||"#475569")} onClick={()=>toggle(c.name)}>
                    {c.name.length>16?c.name.slice(0,15)+"…":c.name}
                  </button>
                ))}
              </div>
              <div style={{display:"flex",gap:8}}>
                <button style={s.tBtn(showFc)} onClick={()=>setShowFc(p=>!p)}>⬦ FORECAST {showFc?"ON":"OFF"}</button>
                <button style={s.tBtn(showG)} onClick={()=>setShowG(p=>!p)}>⬦ {showG?"GROWTH RATE %":"NOMINAL GDP $"}</button>
              </div>
            </div>

            <div style={s.grid(Math.min(sel.length,5))}>
              {sel.slice(0,5).map((name,ci)=>{const st=statsFor(name);if(!st)return null;const col=PAL[ci];return(
                <div key={name} style={{...s.stat,borderColor:col+"44"}}>
                  <div style={{fontSize:8,color:col,letterSpacing:"0.1em",marginBottom:3}}>{name}</div>
                  <div style={{fontSize:15,fontWeight:700,color:"#f8fafc",fontFamily:"Georgia,serif"}}>{fmt(st.lat.gdp)}</div>
                  <div style={{fontSize:9,color:"#94a3b8",marginTop:1}}>{st.lat.year} · +{st.totalG}% since 2000</div>
                  <div style={s.regBadge(st.lat.growth)}>{regime(st.lat.growth).label}</div>
                </div>
              );})}
            </div>

            <div style={s.card}>
              <div style={s.sec}>{showG?"GDP GROWTH RATE (%)":"NOMINAL GDP (USD)"} · 2000–{showFc?"2029":"2024"}</div>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={chartData} margin={{top:6,right:18,left:8,bottom:6}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e4a7a"/>
                  <XAxis dataKey="year" tick={{fill:"#7eb8f7",fontSize:9,fontFamily:"monospace"}}/>
                  <YAxis tickFormatter={v=>showG?v.toFixed(1)+"%":fmtS(v)} tick={{fill:"#7eb8f7",fontSize:8,fontFamily:"monospace"}} width={52}/>
                  <Tooltip content={<Tip/>}/>
                  {!showG&&showFc&&<ReferenceLine x={2024} stroke="#0d2a4a" strokeDasharray="4 4" label={{value:"FORECAST→",fill:"#7eb8f7",fontSize:8}}/>}
                  {[2009,2020].map(yr=><ReferenceLine key={yr} x={yr} stroke="#7f1d1d44" strokeDasharray="2 4" label={{value:yr===2009?"GFC":"COVID",fill:"#ef444488",fontSize:8,position:"top"}}/>)}
                  {sel.map((name,ci)=><Line key={name} type="monotone" dataKey={name} stroke={PAL[ci]} strokeWidth={1.8} dot={false} connectNulls name={name}/>)}
                  <Legend wrapperStyle={{fontSize:9,color:"#94a3b8",fontFamily:"monospace"}}/>
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div style={s.card}>
              <div style={s.sec}>REGIME HEATMAP — YoY GDP GROWTH RATE BY YEAR</div>
              <div style={{overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:9}}>
                  <thead>
                    <tr>
                      <td style={{padding:"4px 8px",color:"#7eb8f7",borderBottom:"1px solid #1e4a7a",minWidth:120}}>Country</td>
                      {Array.from({length:24},(_,i)=>2001+i).map(yr=><td key={yr} style={{padding:"2px 4px",color:"#7eb8f7",borderBottom:"1px solid #1e4a7a",fontSize:8,textAlign:"center",minWidth:28}}>{yr}</td>)}
                    </tr>
                  </thead>
                  <tbody>
                    {sel.slice(0,7).map((name,ci)=>{
                      const c=RAW.find(r=>r.name===name);if(!c)return null;
                      const sr=buildSeries(c);
                      return(<tr key={name}>
                        <td style={{padding:"4px 8px",color:PAL[ci],borderBottom:"1px solid #1a3050",whiteSpace:"nowrap",fontWeight:600}}>{name.slice(0,16)}</td>
                        {Array.from({length:24},(_,i)=>2001+i).map(yr=>{const dp=sr.hist.find(d=>d.year===yr);const g=dp?.growth;const r=regime(g);return(<td key={yr} style={{padding:"2px 4px",textAlign:"center",borderBottom:"1px solid #1a3050",background:g!=null?r.bg:"transparent"}}><span style={{color:r.color,fontSize:8}}>{g!=null?(g>0?"+":"")+g.toFixed(1):"—"}</span></td>);})}
                      </tr>);
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* COMPARE */}
        {tab==="compare"&&(
          <div>
            <div style={s.card}>
              <div style={s.sec}>FILTERS</div>
              <div style={{display:"flex",gap:14,flexWrap:"wrap",alignItems:"flex-end"}}>
                <div>
                  <div style={{fontSize:8,color:"#7eb8f7",marginBottom:4}}>YEAR</div>
                  <select style={s.sel} value={cmpYr} onChange={e=>setCmpYr(e.target.value)}>{allYears.map(y=><option key={y}>{y}</option>)}</select>
                </div>
                <div>
                  <div style={{fontSize:8,color:"#7eb8f7",marginBottom:4}}>CONTINENT</div>
                  <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
                    {["All",...Object.keys(CONT_COLOR)].map(cont=>(
                      <button key={cont} style={s.cBtn(contFilter===cont,CONT_COLOR[cont]||"#38bdf8")} onClick={()=>setContFilter(cont)}>{cont}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div style={s.card}>
              <div style={s.sec}>TOP 20 BY NOMINAL GDP — {cmpYr}</div>
              <ResponsiveContainer width="100%" height={Math.min(compareData.length*22+40,440)}>
                <BarChart data={compareData} layout="vertical" margin={{left:130,right:20,top:4,bottom:4}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e4a7a" horizontal={false}/>
                  <XAxis type="number" tickFormatter={fmtS} tick={{fill:"#7eb8f7",fontSize:8,fontFamily:"monospace"}}/>
                  <YAxis type="category" dataKey="name" tick={{fill:"#94a3b8",fontSize:9,fontFamily:"monospace"}} width={125}/>
                  <Tooltip formatter={v=>fmt(v)} contentStyle={{background:"#0a1120",border:"1px solid #0a1d35",fontSize:10,fontFamily:"monospace"}}/>
                  <Bar dataKey="gdp" name="GDP" radius={[0,3,3,0]} fill="#38bdf8" label={{position:"right",formatter:v=>fmtS(v),fill:"#94a3b8",fontSize:8,fontFamily:"monospace"}}/>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={s.card}>
              <div style={s.sec}>FULL RANKING — {cmpYr}</div>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:10}}>
                <thead><tr style={{borderBottom:"1px solid #1e4a7a"}}>
                  {["#","Country","Continent","GDP","YoY Growth","Regime"].map(h=><td key={h} style={{padding:"5px 9px",color:"#7eb8f7",fontSize:8,letterSpacing:"0.1em"}}>{h}</td>)}
                </tr></thead>
                <tbody>
                  {compareData.map((d,i)=>{
                    const c=RAW.find(r=>r.name===d.name);
                    const prev=c?.data[String(Number(cmpYr)-1)];
                    const g=prev?growthRate(d.gdp,prev):null;
                    const r=regime(g);
                    return(<tr key={d.name} style={{borderBottom:"1px solid #1a3050"}}>
                      <td style={{padding:"5px 9px",color:"#7eb8f7"}}>{i+1}</td>
                      <td style={{padding:"5px 9px",color:"#e2e8f0",fontWeight:600}}>{d.name}</td>
                      <td style={{padding:"5px 9px"}}><span style={{color:CONT_COLOR[d.continent],fontSize:9}}>{d.continent}</span></td>
                      <td style={{padding:"5px 9px",color:"#f8fafc",fontFamily:"Georgia,serif"}}>{fmt(d.gdp)}</td>
                      <td style={{padding:"5px 9px"}}>{g!=null?<span style={{color:r.color,fontSize:9}}>{(g>0?"+":"")+g.toFixed(1)}%</span>:"—"}</td>
                      <td style={{padding:"5px 9px"}}><span style={s.regBadge(g)}>{r.label}</span></td>
                    </tr>);
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CONTINENTS */}
        {tab==="continent"&&(
          <div>
            <div style={s.card}>
              <div style={s.sec}>NOMINAL GDP BY CONTINENT — STACKED 2000–2024 (USD)</div>
              <ResponsiveContainer width="100%" height={360}>
                <AreaChart data={contChartData} margin={{top:6,right:18,left:8,bottom:6}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e4a7a"/>
                  <XAxis dataKey="year" tick={{fill:"#7eb8f7",fontSize:9,fontFamily:"monospace"}}/>
                  <YAxis tickFormatter={fmtS} tick={{fill:"#7eb8f7",fontSize:8,fontFamily:"monospace"}} width={55}/>
                  <Tooltip formatter={v=>fmt(v)} contentStyle={{background:"#0a1120",border:"1px solid #0a1d35",fontSize:10,fontFamily:"monospace"}}/>
                  <Legend wrapperStyle={{fontSize:9,fontFamily:"monospace",color:"#94a3b8"}}/>
                  {Object.entries(CONT_COLOR).map(([cont,col])=>(
                    <Area key={cont} type="monotone" dataKey={cont} stackId="1" stroke={col} fill={col+"55"} name={cont}/>
                  ))}
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div style={s.card}>
              <div style={s.sec}>SHARE OF GLOBAL GDP BY CONTINENT</div>
              <div style={s.grid(4)}>
                {[2000,2010,2020,2024].map(yr=>{
                  const total=Object.keys(CONT_COLOR).reduce((sum,cont)=>sum+(contMap[cont]?.[yr]||0),0);
                  return(<div key={yr} style={s.stat}>
                    <div style={{color:"#38bdf8",fontSize:13,fontWeight:700,fontFamily:"Georgia,serif",marginBottom:8}}>{yr}</div>
                    <div style={{fontSize:9,color:"#7eb8f7",marginBottom:6}}>Total: {fmt(total)}</div>
                    {Object.entries(CONT_COLOR).map(([cont,col])=>{
                      const v=contMap[cont]?.[yr]||0,pct=total>0?(v/total*100).toFixed(1):0;
                      return(<div key={cont} style={{display:"flex",justifyContent:"space-between",marginBottom:5,alignItems:"center"}}>
                        <span style={{color:col,fontSize:9}}>{cont}</span>
                        <div style={{display:"flex",alignItems:"center",gap:5}}>
                          <div style={{width:55,height:3,background:"#1e4a7a",borderRadius:2}}><div style={{width:`${pct}%`,height:"100%",background:col,borderRadius:2}}/></div>
                          <span style={{fontSize:9,color:"#94a3b8",width:30,textAlign:"right"}}>{pct}%</span>
                        </div>
                      </div>);
                    })}
                  </div>);
                })}
              </div>
            </div>

            <div style={s.card}>
              <div style={s.sec}>CONTINENT GDP GROWTH (2000–2024 TOTAL % CHANGE)</div>
              <div style={s.grid(3)}>
                {Object.entries(CONT_COLOR).map(([cont,col])=>{
                  const d=contMap[cont];if(!d)return null;
                  const first=d["2000"],last=d["2024"]||d["2023"];
                  const g=first&&last?((last-first)/first*100).toFixed(0):null;
                  return(<div key={cont} style={{...s.stat,borderColor:col+"44"}}>
                    <div style={{color:col,fontSize:9,letterSpacing:"0.1em",marginBottom:4}}>{cont}</div>
                    <div style={{fontSize:18,fontWeight:700,fontFamily:"Georgia,serif",color:"#f8fafc"}}>{g?`+${g}%`:"N/A"}</div>
                    <div style={{fontSize:9,color:"#94a3b8",marginTop:2}}>{first?fmt(first):"–"} → {last?fmt(last):"–"}</div>
                  </div>);
                })}
              </div>
            </div>
          </div>
        )}

        {/* SHOCKS */}
        {tab==="shocks"&&(
          <div>
            <div style={s.card}>
              <div style={s.sec}>GDP GROWTH RATE AT SHOCK YEARS — GFC (2008–10) & COVID (2020–22)</div>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={shockData} margin={{top:6,right:18,left:8,bottom:6}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e4a7a"/>
                  <XAxis dataKey="year" tick={{fill:"#7eb8f7",fontSize:9,fontFamily:"monospace"}}/>
                  <YAxis tickFormatter={v=>v.toFixed(1)+"%"} tick={{fill:"#7eb8f7",fontSize:8,fontFamily:"monospace"}} width={45}/>
                  <ReferenceLine y={0} stroke="#94a3b8"/>
                  <Tooltip formatter={v=>v?.toFixed(2)+"%"} contentStyle={{background:"#0a1120",border:"1px solid #0a1d35",fontSize:10,fontFamily:"monospace"}}/>
                  <Legend wrapperStyle={{fontSize:9,fontFamily:"monospace",color:"#94a3b8"}}/>
                  {sel.slice(0,5).map((name,ci)=><Bar key={name} dataKey={name} fill={PAL[ci]} name={name} radius={[2,2,0,0]}/>)}
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div style={s.card}>
              <div style={s.sec}>SHOCK RESILIENCE MATRIX — GDP GROWTH % AT KEY YEARS</div>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:10}}>
                <thead><tr>
                  <td style={{padding:"5px 9px",color:"#7eb8f7",fontSize:8,borderBottom:"1px solid #1e4a7a"}}>Country</td>
                  {[{yr:2008,lbl:"GFC Peak"},{yr:2009,lbl:"GFC Trough"},{yr:2010,lbl:"Recovery"},{yr:2019,lbl:"Pre-COVID"},{yr:2020,lbl:"COVID Hit"},{yr:2021,lbl:"Rebound"},{yr:2022,lbl:"Post-COVID"},{yr:2023,lbl:"Normalization"},{yr:2024,lbl:"Latest"}].map(({yr,lbl})=>(
                    <td key={yr} style={{padding:"4px 7px",color:"#7eb8f7",fontSize:7,borderBottom:"1px solid #1e4a7a",textAlign:"center"}}>{yr}<br/><span style={{color:"#5a8fc4"}}>{lbl}</span></td>
                  ))}
                </tr></thead>
                <tbody>
                  {sel.slice(0,8).map((name,ci)=>{
                    const c=RAW.find(r=>r.name===name);if(!c)return null;
                    const sr=buildSeries(c);
                    return(<tr key={name} style={{borderBottom:"1px solid #1a3050"}}>
                      <td style={{padding:"5px 9px",color:PAL[ci],fontWeight:600}}>{name.slice(0,18)}</td>
                      {[2008,2009,2010,2019,2020,2021,2022,2023,2024].map(yr=>{
                        const dp=sr.hist.find(d=>d.year===yr);const g=dp?.growth;const r=regime(g);
                        return(<td key={yr} style={{padding:"4px 7px",textAlign:"center",background:g!=null?r.bg:"transparent"}}>
                          <span style={{color:r.color,fontSize:9}}>{g!=null?(g>0?"+":"")+g.toFixed(1)+"%":"—"}</span>
                        </td>);
                      })}
                    </tr>);
                  })}
                </tbody>
              </table>
            </div>

            <div style={s.card}>
              <div style={s.sec}>5-YEAR FORECAST OUTLOOK (2025–2029)</div>
              <div style={s.grid(Math.min(sel.length,4))}>
                {sel.slice(0,8).map((name,ci)=>{
                  const c=RAW.find(r=>r.name===name);if(!c)return null;
                  const sr=buildSeries(c);const fc=sr.forecast;
                  const lat=sr.hist[sr.hist.length-1];
                  const trend=fc.length>0&&fc[fc.length-1].gdp>lat.gdp?"↑ EXPANSION":"↓ CONTRACTION";
                  const col=PAL[ci];
                  return(<div key={name} style={{...s.stat,borderColor:col+"33"}}>
                    <div style={{color:col,fontSize:8,marginBottom:4}}>{name}</div>
                    <div style={{fontSize:14,fontWeight:700,fontFamily:"Georgia,serif",color:"#f8fafc"}}>{fc.length>0?fmt(fc[fc.length-1].gdp):"–"}</div>
                    <div style={{fontSize:8,color:"#94a3b8",marginBottom:3}}>2029 estimate</div>
                    {fc.length>0&&<div style={{fontSize:8,color:"#7eb8f7"}}>Range: {fmt(fc[fc.length-1].lower)} – {fmt(fc[fc.length-1].upper)}</div>}
                    <div style={{marginTop:5,fontSize:8,color:trend.includes("↑")?"#10b981":"#f87171"}}>{trend}</div>
                  </div>);
                })}
              </div>
            </div>
          </div>
        )}

        {/* DNA FINGERPRINT */}
        {tab==="dna"&&(
          <div>
            <div style={s.card}>
              <div style={s.sec}>🧬 ECONOMIC DNA FINGERPRINT — WHAT IT IS</div>
              <p style={{color:"#94a3b8",fontSize:11,lineHeight:1.8,margin:0}}>
                Every country has a unique economic "DNA" — a fingerprint derived from 25 years of GDP data across 6 dimensions.
                This is <b style={{color:"#f8fafc"}}>not opinion</b> — every score is computed algorithmically from real World Bank data.
                Compare any two countries side-by-side to instantly see where their economic profiles converge or diverge.
              </p>
            </div>

            <div style={s.card}>
              <div style={s.sec}>SELECT TWO COUNTRIES TO COMPARE</div>
              <div style={{display:"flex",gap:20,flexWrap:"wrap",alignItems:"flex-end"}}>
                <div>
                  <div style={{fontSize:9,color:"#38bdf8",marginBottom:5,letterSpacing:"0.1em"}}>◉ COUNTRY A</div>
                  <select style={{...s.sel,borderColor:"#38bdf8"}} value={dnaCountry} onChange={e=>setDnaCountry(e.target.value)}>
                    {RAW.map(c=><option key={c.name}>{c.name}</option>)}
                  </select>
                </div>
                <div style={{fontSize:18,color:"#334155",paddingBottom:4}}>vs</div>
                <div>
                  <div style={{fontSize:9,color:"#f87171",marginBottom:5,letterSpacing:"0.1em"}}>◉ COUNTRY B</div>
                  <select style={{...s.sel,borderColor:"#f87171"}} value={dnaCompare} onChange={e=>setDnaCompare(e.target.value)}>
                    {RAW.map(c=><option key={c.name}>{c.name}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {(()=>{
              const c1=allDNA.find(d=>d.name===dnaCountry);
              const c2=allDNA.find(d=>d.name===dnaCompare);
              if(!c1||!c2) return null;
              const dims=[
                {key:"growthPower",label:"⚡ Growth Power",desc:"Average annual GDP growth rate scaled 0–100"},
                {key:"stability",label:"🛡 Stability",desc:"Inverse of growth volatility — how smooth the growth path is"},
                {key:"shockResistance",label:"💪 Shock Resistance",desc:"% of years with positive growth — measures crisis avoidance"},
                {key:"recoverySpeed",label:"🚀 Recovery Speed",desc:"How quickly growth rebounds after a contraction year"},
                {key:"momentum",label:"📈 Momentum",desc:"Recent 5-year growth vs first 5-year growth — acceleration trend"},
                {key:"consistency",label:"🎯 Consistency",desc:"% of years within 2% of the country's own average growth rate"},
              ];
              return(
                <div>
                  <div style={s.grid(3)}>
                    <div style={{...s.stat,borderColor:"#38bdf844",textAlign:"center"}}>
                      <div style={{fontSize:9,color:"#38bdf8",letterSpacing:"0.1em",marginBottom:6}}>{dnaCountry}</div>
                      <div style={{fontSize:36,fontWeight:900,color:"#38bdf8",fontFamily:"Georgia,serif"}}>{c1.overall}</div>
                      <div style={{fontSize:9,color:"#94a3b8",marginTop:2}}>OVERALL DNA SCORE / 100</div>
                      <div style={{fontSize:10,color:"#94a3b8",marginTop:4}}>Avg Growth: <b style={{color:"#f8fafc"}}>{c1.avgGrowth}%</b> · Volatility: <b style={{color:"#f8fafc"}}>{c1.stdDev}%</b></div>
                    </div>
                    <div style={{...s.stat,textAlign:"center",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}}>
                      <div style={{fontSize:9,color:"#94a3b8",letterSpacing:"0.1em",marginBottom:8}}>DNA DELTA</div>
                      <div style={{fontSize:28,fontWeight:900,fontFamily:"Georgia,serif",color:Math.abs(c1.overall-c2.overall)<5?"#f59e0b":c1.overall>c2.overall?"#10b981":"#f87171"}}>
                        {c1.overall>c2.overall?"+":""}{(c1.overall-c2.overall).toFixed(1)}
                      </div>
                      <div style={{fontSize:9,color:"#94a3b8",marginTop:4}}>
                        {c1.overall>c2.overall?`${dnaCountry} leads`:`${dnaCompare} leads`}
                      </div>
                    </div>
                    <div style={{...s.stat,borderColor:"#f8717144",textAlign:"center"}}>
                      <div style={{fontSize:9,color:"#f87171",letterSpacing:"0.1em",marginBottom:6}}>{dnaCompare}</div>
                      <div style={{fontSize:36,fontWeight:900,color:"#f87171",fontFamily:"Georgia,serif"}}>{c2.overall}</div>
                      <div style={{fontSize:9,color:"#94a3b8",marginTop:2}}>OVERALL DNA SCORE / 100</div>
                      <div style={{fontSize:10,color:"#94a3b8",marginTop:4}}>Avg Growth: <b style={{color:"#f8fafc"}}>{c2.avgGrowth}%</b> · Volatility: <b style={{color:"#f8fafc"}}>{c2.stdDev}%</b></div>
                    </div>
                  </div>

                  <div style={s.card}>
                    <div style={s.sec}>DIMENSION-BY-DIMENSION BREAKDOWN</div>
                    {dims.map(({key,label,desc})=>{
                      const v1=c1[key], v2=c2[key];
                      const winner = v1>v2?dnaCountry:v2>v1?dnaCompare:"Tied";
                      return(
                        <div key={key} style={{marginBottom:18}}>
                          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                            <span style={{fontSize:11,color:"#f8fafc",fontWeight:600}}>{label}</span>
                            <span style={{fontSize:9,color:"#94a3b8"}}>{desc}</span>
                          </div>
                          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                            <span style={{fontSize:9,color:"#38bdf8",width:130,textAlign:"right"}}>{dnaCountry.slice(0,14)}</span>
                            <div style={{flex:1,background:"#0a1120",borderRadius:3,height:14,position:"relative"}}>
                              <div style={{width:`${v1}%`,height:"100%",background:"linear-gradient(90deg,#1e40af,#38bdf8)",borderRadius:3}}/>
                            </div>
                            <span style={{fontSize:10,color:"#38bdf8",width:32,fontWeight:700}}>{v1}</span>
                          </div>
                          <div style={{display:"flex",alignItems:"center",gap:8}}>
                            <span style={{fontSize:9,color:"#f87171",width:130,textAlign:"right"}}>{dnaCompare.slice(0,14)}</span>
                            <div style={{flex:1,background:"#0a1120",borderRadius:3,height:14,position:"relative"}}>
                              <div style={{width:`${v2}%`,height:"100%",background:"linear-gradient(90deg,#7f1d1d,#f87171)",borderRadius:3}}/>
                            </div>
                            <span style={{fontSize:10,color:"#f87171",width:32,fontWeight:700}}>{v2}</span>
                          </div>
                          <div style={{textAlign:"right",marginTop:2}}>
                            <span style={{fontSize:8,color:winner==="Tied"?"#f59e0b":winner===dnaCountry?"#38bdf8":"#f87171"}}>
                              {winner==="Tied"?"⚖ TIED":`▲ ${winner.slice(0,12)} leads`}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={s.card}>
                    <div style={s.sec}>DNA RADAR — VISUAL COMPARISON</div>
                    <ResponsiveContainer width="100%" height={260}>
                      <BarChart data={dnaRadarData} margin={{top:8,right:20,left:10,bottom:8}}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#0d2040"/>
                        <XAxis dataKey="dim" tick={{fill:"#94a3b8",fontSize:9,fontFamily:"monospace"}}/>
                        <YAxis domain={[0,100]} tick={{fill:"#7eb8f7",fontSize:9}} width={30}/>
                        <Tooltip contentStyle={{background:"#0a1120",border:"1px solid #1e4a7a",fontSize:10,fontFamily:"monospace"}}/>
                        <Legend wrapperStyle={{fontSize:9,fontFamily:"monospace"}}/>
                        <Bar dataKey={dnaCountry} fill="#38bdf8" radius={[3,3,0,0]}/>
                        <Bar dataKey={dnaCompare} fill="#f87171" radius={[3,3,0,0]}/>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              );
            })()}

            <div style={s.card}>
              <div style={s.sec}>🏆 GLOBAL DNA LEADERBOARD — ALL COUNTRIES RANKED</div>
              <div style={{overflowX:"auto",maxHeight:400,overflowY:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:10}}>
                  <thead style={{position:"sticky",top:0,background:"#0d1e35"}}>
                    <tr>
                      {["#","Country","Continent","Overall","Growth Power","Stability","Shock Resist.","Recovery","Momentum","Consistency"].map(h=>(
                        <td key={h} style={{padding:"6px 8px",color:"#7eb8f7",fontSize:8,borderBottom:"1px solid #1e4a7a",whiteSpace:"nowrap"}}>{h}</td>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {allDNA.map((d,i)=>{
                      const isA=d.name===dnaCountry, isB=d.name===dnaCompare;
                      return(
                        <tr key={d.name} style={{borderBottom:"1px solid #0d1e35",background:isA?"#0a1f3a33":isB?"#3f0f0f33":"transparent"}}>
                          <td style={{padding:"5px 8px",color:"#94a3b8"}}>{i+1}</td>
                          <td style={{padding:"5px 8px",color:isA?"#38bdf8":isB?"#f87171":"#e2e8f0",fontWeight:isA||isB?700:400}}>{d.name}</td>
                          <td style={{padding:"5px 8px"}}><span style={{color:CONT_COLOR[d.continent],fontSize:9}}>{d.continent}</span></td>
                          <td style={{padding:"5px 8px",fontFamily:"Georgia,serif",fontWeight:700,color:d.overall>=70?"#10b981":d.overall>=50?"#38bdf8":"#f59e0b"}}>{d.overall}</td>
                          {["growthPower","stability","shockResistance","recoverySpeed","momentum","consistency"].map(k=>(
                            <td key={k} style={{padding:"5px 8px",color:"#94a3b8",fontSize:9}}>{d[k]}</td>
                          ))}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* AUTO SHOCK DETECTION */}
        {tab==="autoShock"&&(
          <div>
            <div style={s.card}>
              <div style={s.sec}>⚡ AUTO SHOCK DETECTION ENGINE — HOW IT WORKS</div>
              <p style={{color:"#94a3b8",fontSize:11,lineHeight:1.8,margin:0}}>
                This engine <b style={{color:"#f8fafc"}}>automatically scans all countries</b> across 25 years and detects economic shocks
                — without being told when GFC or COVID happened. It identifies any year where growth turned negative
                AND fell sharply from the prior year, then measures <b style={{color:"#f8fafc"}}>depth</b> (how bad),
                <b style={{color:"#f8fafc"}}> severity</b> (Mild/Moderate/Severe), and <b style={{color:"#f8fafc"}}>recovery speed</b> (years to bounce back).
              </p>
            </div>

            <div style={s.card}>
              <div style={s.sec}>DETECTION SENSITIVITY</div>
              <div style={{display:"flex",gap:20,alignItems:"flex-end",flexWrap:"wrap"}}>
                <div>
                  <div style={{fontSize:9,color:"#7eb8f7",marginBottom:5}}>GROWTH DROP THRESHOLD (% POINTS)</div>
                  <div style={{display:"flex",gap:6}}>
                    {[2,4,6,8].map(t=>(
                      <button key={t} style={s.cBtn(shockThreshold===t,"#f59e0b")} onClick={()=>setShockThreshold(t)}>
                        {t}%{t===2?" (Sensitive)":t===4?" (Default)":t===6?" (Strict)":t===8?" (Severe only)":""}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{fontSize:9,color:"#7eb8f7",marginBottom:5}}>FILTER BY CONTINENT</div>
                  <div style={{display:"flex",gap:4,flexWrap:"wrap"}}>
                    {["All",...Object.keys(CONT_COLOR)].map(cont=>(
                      <button key={cont} style={s.cBtn(shockContinent===cont,CONT_COLOR[cont]||"#38bdf8")} onClick={()=>setShockContinent(cont)}>{cont}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div style={s.card}>
              <div style={s.sec}>GLOBAL SHOCK FREQUENCY TIMELINE — SHOCKS DETECTED PER YEAR</div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={shockTimeline} margin={{top:8,right:20,left:10,bottom:8}}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#0d2040"/>
                  <XAxis dataKey="year" tick={{fill:"#94a3b8",fontSize:9,fontFamily:"monospace"}}/>
                  <YAxis tick={{fill:"#7eb8f7",fontSize:9}} width={30}/>
                  <Tooltip contentStyle={{background:"#0a1120",border:"1px solid #1e4a7a",fontSize:10,fontFamily:"monospace"}}/>
                  <Legend wrapperStyle={{fontSize:9,fontFamily:"monospace"}}/>
                  <Bar dataKey="severe" stackId="a" fill="#ef4444" name="Severe"/>
                  <Bar dataKey="moderate" stackId="a" fill="#f59e0b" name="Moderate"/>
                  <Bar dataKey="mild" stackId="a" fill="#38bdf8" name="Mild" radius={[3,3,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
              <div style={{fontSize:9,color:"#94a3b8",marginTop:6,textAlign:"center"}}>
                Peaks automatically identify global crisis years — notice 2009 (GFC) and 2020 (COVID) emerge without being hardcoded
              </div>
            </div>

            {(()=>{
              const allE = shockEvents;
              const severe = allE.filter(e=>e.severity==="Severe");
              const avgDepth = allE.length>0?(allE.reduce((sum,e)=>sum+e.depth,0)/allE.length).toFixed(1):0;
              const avgRecovery = allE.filter(e=>e.recoverySpeed!=null);
              const avgRec = avgRecovery.length>0?(avgRecovery.reduce((sum,e)=>sum+e.recoverySpeed,0)/avgRecovery.length).toFixed(1):"-";
              return(
                <div style={s.grid(4)}>
                  <div style={s.stat}>
                    <div style={s.sl}>TOTAL SHOCKS DETECTED</div>
                    <div style={{...s.sv,color:"#f87171"}}>{allE.length}</div>
                    <div style={s.ss}>across all countries & years</div>
                  </div>
                  <div style={s.stat}>
                    <div style={s.sl}>SEVERE SHOCKS</div>
                    <div style={{...s.sv,color:"#ef4444"}}>{severe.length}</div>
                    <div style={s.ss}>GDP contraction {">"}8%</div>
                  </div>
                  <div style={s.stat}>
                    <div style={s.sl}>AVG CONTRACTION DEPTH</div>
                    <div style={{...s.sv,color:"#f59e0b"}}>{avgDepth}%</div>
                    <div style={s.ss}>average GDP drop at shock</div>
                  </div>
                  <div style={s.stat}>
                    <div style={s.sl}>AVG RECOVERY TIME</div>
                    <div style={{...s.sv,color:"#10b981"}}>{avgRec} yrs</div>
                    <div style={s.ss}>years to return to growth</div>
                  </div>
                </div>
              );
            })()}

            <div style={s.card}>
              <div style={s.sec}>ALL DETECTED SHOCK EVENTS — FULL DATABASE</div>
              <div style={{overflowX:"auto",maxHeight:450,overflowY:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:10}}>
                  <thead style={{position:"sticky",top:0,background:"#0d1e35"}}>
                    <tr>
                      {["Year","Country","Continent","Severity","Prior Growth","Shock Growth","Drop","Depth","Recovery Yr","Recovery Growth","Speed (yrs)"].map(h=>(
                        <td key={h} style={{padding:"6px 8px",color:"#7eb8f7",fontSize:8,borderBottom:"1px solid #1e4a7a",whiteSpace:"nowrap"}}>{h}</td>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {shockEvents.map((e,i)=>{
                      const sevColor = e.severity==="Severe"?"#ef4444":e.severity==="Moderate"?"#f59e0b":"#38bdf8";
                      return(
                        <tr key={i} style={{borderBottom:"1px solid #0d1830"}}>
                          <td style={{padding:"5px 8px",color:"#f8fafc",fontWeight:700,fontFamily:"Georgia,serif"}}>{e.year}</td>
                          <td style={{padding:"5px 8px",color:"#e2e8f0"}}>{e.country}</td>
                          <td style={{padding:"5px 8px"}}><span style={{color:CONT_COLOR[e.continent],fontSize:9}}>{e.continent}</span></td>
                          <td style={{padding:"5px 8px"}}>
                            <span style={{background:sevColor+"22",border:`1px solid ${sevColor}44`,color:sevColor,padding:"1px 6px",borderRadius:2,fontSize:8}}>{e.severity}</span>
                          </td>
                          <td style={{padding:"5px 8px",color:"#10b981"}}>+{e.prevGrowth}%</td>
                          <td style={{padding:"5px 8px",color:"#f87171"}}>{e.growthAtShock}%</td>
                          <td style={{padding:"5px 8px",color:"#f59e0b"}}>▼{e.drop}pp</td>
                          <td style={{padding:"5px 8px",color:"#ef4444",fontWeight:700}}>{e.depth}%</td>
                          <td style={{padding:"5px 8px",color:"#94a3b8"}}>{e.recoveryYear||"—"}</td>
                          <td style={{padding:"5px 8px",color:"#10b981"}}>{e.recoveryGrowth!=null?"+"+e.recoveryGrowth+"%":"—"}</td>
                          <td style={{padding:"5px 8px",color:e.recoverySpeed===1?"#10b981":e.recoverySpeed<=2?"#38bdf8":"#f59e0b"}}>
                            {e.recoverySpeed!=null?e.recoverySpeed+" yr"+(e.recoverySpeed>1?"s":""):"not yet"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div style={s.card}>
              <div style={s.sec}>SHOCK PROFILE — SELECTED COUNTRIES (FROM TREND TAB)</div>
              <div style={s.grid(Math.min(sel.length,4))}>
                {sel.map((name,ci)=>{
                  const c=RAW.find(r=>r.name===name);
                  if(!c)return null;
                  const shocks=detectShocks(c,shockThreshold);
                  const col=PAL[ci];
                  return(
                    <div key={name} style={{...s.stat,borderColor:col+"44"}}>
                      <div style={{color:col,fontSize:9,marginBottom:6,letterSpacing:"0.1em"}}>{name}</div>
                      <div style={{fontSize:22,fontWeight:900,fontFamily:"Georgia,serif",color:shocks.length===0?"#10b981":shocks.length<=2?"#f59e0b":"#f87171"}}>
                        {shocks.length}
                      </div>
                      <div style={{fontSize:9,color:"#94a3b8",marginBottom:8}}>shocks detected</div>
                      {shocks.length===0?(
                        <div style={{fontSize:9,color:"#10b981"}}>✓ No major contractions detected</div>
                      ):shocks.map((sh,si)=>(
                        <div key={si} style={{marginBottom:6,padding:"5px 7px",background:"#0a1120",borderRadius:3,borderLeft:`2px solid ${sh.severity==="Severe"?"#ef4444":sh.severity==="Moderate"?"#f59e0b":"#38bdf8"}`}}>
                          <div style={{fontSize:10,color:"#f8fafc",fontWeight:700}}>{sh.year} — {sh.severity}</div>
                          <div style={{fontSize:9,color:"#94a3b8"}}>Drop: {sh.growthAtShock}% · Depth: {sh.depth}%</div>
                          <div style={{fontSize:9,color:"#94a3b8"}}>Recovery: {sh.recoveryYear?sh.recoveryYear+" ("+sh.recoverySpeed+" yr"+(sh.recoverySpeed>1?"s":"")+")":" pending"}</div>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* AI BRIEF */}
        {tab==="brief"&&(
          <div>
            <div style={s.card}>
              <div style={s.sec}>AI-GENERATED MACROECONOMIC BRIEF · POWERED BY CLAUDE</div>
              <p style={{color:"#94a3b8",fontSize:10,marginBottom:14,lineHeight:1.7}}>
                Select any country and generate an AI brief analyzing growth trajectory, shock resilience, and 5-year forecast — grounded in real World Bank GDP data.
              </p>
              <div style={{display:"flex",gap:12,alignItems:"flex-end",flexWrap:"wrap"}}>
                <div>
                  <div style={{fontSize:8,color:"#7eb8f7",marginBottom:4}}>COUNTRY</div>
                  <select style={{...s.sel,minWidth:220}} value={briefC} onChange={e=>setBriefC(e.target.value)}>
                    {RAW.map(c=><option key={c.name}>{c.name}</option>)}
                  </select>
                </div>
                <button style={s.gen} onClick={genBrief} disabled={bLoad}>
                  {bLoad?"⟳ GENERATING…":"⚡ GENERATE BRIEF"}
                </button>
              </div>
            </div>

            {(()=>{
              const c=RAW.find(r=>r.name===briefC);if(!c)return null;
              const sr=buildSeries(c);const lat=sr.hist[sr.hist.length-1],first=sr.hist[0];
              const fc5=sr.forecast[4];
              return(<>
                <div style={s.grid(4)}>
                  <div style={s.stat}><div style={s.sl}>LATEST GDP</div><div style={s.sv}>{fmt(lat.gdp)}</div><div style={s.ss}>{lat.year} · {c.continent}</div></div>
                  <div style={s.stat}><div style={s.sl}>GROWTH SINCE 2000</div><div style={{...s.sv,color:"#10b981"}}>+{((lat.gdp-first.gdp)/first.gdp*100).toFixed(0)}%</div><div style={s.ss}>{fmt(first.gdp)} → {fmt(lat.gdp)}</div></div>
                  <div style={s.stat}><div style={s.sl}>CURRENT REGIME</div><div style={{fontSize:13,fontWeight:700,color:regime(lat.growth).color,marginTop:3,fontFamily:"Georgia,serif"}}>{regime(lat.growth).label}</div><div style={s.ss}>{lat.growth!=null?(lat.growth>0?"+":"")+lat.growth.toFixed(1)+"%YoY":"–"}</div></div>
                  <div style={s.stat}><div style={s.sl}>2029 FORECAST</div><div style={s.sv}>{fc5?fmt(fc5.gdp):"–"}</div><div style={s.ss}>{fc5?`±${fmt(fc5.upper-fc5.gdp)} uncertainty`:""}</div></div>
                </div>
                <div style={s.card}>
                  <div style={s.sec}>{briefC.toUpperCase()} — GDP TRAJECTORY</div>
                  <ResponsiveContainer width="100%" height={180}>
                    <AreaChart data={[...sr.hist.map(d=>({year:d.year,gdp:d.gdp})),...sr.forecast.map(d=>({year:d.year,gdpF:d.gdp}))]} margin={{top:6,right:18,left:8,bottom:6}}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e4a7a"/>
                      <XAxis dataKey="year" tick={{fill:"#7eb8f7",fontSize:8,fontFamily:"monospace"}}/>
                      <YAxis tickFormatter={fmtS} tick={{fill:"#7eb8f7",fontSize:8,fontFamily:"monospace"}} width={50}/>
                      <Tooltip formatter={v=>fmt(v)} contentStyle={{background:"#0a1120",border:"1px solid #0a1d35",fontSize:10,fontFamily:"monospace"}}/>
                      <ReferenceLine x={2024} stroke="#0d2a4a" strokeDasharray="4 4"/>
                      <Area type="monotone" dataKey="gdp" stroke="#38bdf8" fill="#38bdf833" strokeWidth={2} name="GDP" dot={false}/>
                      <Area type="monotone" dataKey="gdpF" stroke="#a78bfa" fill="#a78bfa22" strokeWidth={2} strokeDasharray="5 3" name="Forecast" dot={false}/>
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </>);
            })()}

            <div style={s.card}>
              <div style={s.sec}>ECONOMIC BRIEF — {briefC.toUpperCase()}</div>
              {bLoad&&<div style={{color:"#38bdf8",fontSize:10,padding:10}}>⟳ Analyzing GDP data and generating brief…</div>}
              {bErr&&<div style={{color:"#f87171",fontSize:10,padding:10}}>{bErr}</div>}
              {brief?<div style={s.brief}>{brief}</div>:<div style={{...s.brief,color:"#7eb8f7",display:"flex",alignItems:"center",justifyContent:"center",minHeight:80}}>Select a country above and click GENERATE BRIEF.</div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
