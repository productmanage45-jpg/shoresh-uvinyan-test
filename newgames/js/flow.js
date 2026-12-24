function createWaterLines(container,opts){
  "use strict";
  // Level, landscape, width, pairs, cumulative features (rock, bridge, wall, lamp).
  const levels=[
    [1, 1, 5, 4, 0],
    [2, 1, 5, 4, 0],
    [3, 1, 5, 5, 0],
    [4, 2, 5, 5, 0],
    [5, 2, 5, 5, 0],
    [6, 2, 5, 5, 0],
    [7, 2, 6, 5, 0],
    [8, 2, 6, 5, 0],
    [9, 2, 6, 6, 0],
    [10, 3, 6, 7, 0],
    [11, 4, 6, 5, 1],
    [12, 5, 6, 5, 1],
    [13, 5, 6, 6, 1],
    [14, 5, 6, 6, 1],
    [15, 6, 6, 7, 1],
    [16, 7, 6, 6, 2],
    [17, 8, 6, 6, 2],
    [18, 8, 6, 7, 2],
    [19, 8, 6, 7, 2],
    [20, 8, 7, 6, 2],
    [21, 8, 7, 6, 2],
    [22, 8, 7, 7, 2],
    [23, 8, 7, 7, 2],
    [24, 8, 7, 8, 2],
    [25, 8, 7, 8, 2],
    [26, 9, 7, 6, 3],
    [27, 9, 7, 6, 3],
    [28, 9, 7, 7, 3],
    [29, 9, 7, 7, 3],
    [30, 9, 7, 8, 3],
    [31, 9, 7, 8, 3],
    [32, 9, 7, 9, 3],
    [33, 10, 8, 7, 3],
    [34, 10, 8, 7, 3],
    [35, 10, 8, 8, 3],
    [36, 10, 8, 8, 3],
    [37, 10, 8, 9, 3],
    [38, 11, 8, 7, 4],
    [39, 11, 8, 7, 4],
    [40, 11, 8, 8, 4],
    [41, 11, 8, 8, 4],
    [42, 11, 8, 8, 4],
    [43, 11, 8, 9, 4],
    [44, 11, 8, 9, 4],
    [45, 12, 8, 9, 4],
    [46, 12, 8, 10, 4],
    [47, 12, 8, 10, 4],
    [48, 12, 8, 10, 4]
  ];
  const copy={
    en:["Pairs","Watered","Board","Undo","Restart","Hint","Some of the field is still dry","Connect each pair and water every plot.","Rocky plots need no water.","Cross the bridge straight in both directions.","Water cannot pass through stone walls.","Route the marked pair through its lamp.","Follow the sparkling stretch of channel.","Try a different well","Field watered!","Harvest complete!","Next field","Play again","Opening the field…","Check the image folder","No pairs available","Score","Use the marked pair to light the lamp.","Both channels must cross the bridge."],
    yi:["פאָרן","באַוואַסערט","ברעט","צוריק","פון אָנהייב","הילף","אַ טייל פון פעלד איז נאָך טרוקן","פארבינד די ווערטער און גיב וואַסער צום גאַנצן פעלד.","ביי אַ שטיין דאַרף מען ניט קיין וואַסער.","פיר וואַסער גלייך אין ביידע ריכטונגען איבער דער בריק.","וואַסער קען ניט דורכגיין אַ מויער.","פיר די אָנגעצייכנטע פאָר דורך דער לאָמפ.","גיי נאָכן בליצנדיקן וועג.","פרוּו אַן אַנדער קוואַל","דאָס פעלד איז באַוואַסערט!","זייער גוט!","ווייטער","נאָכאַמאָל","מען גרייט צו דאָס פעלד…","קוק איבער די בילדער","עס פעלן ווערטער","פונקטן","צינד אָן דעם לאָמפ מיט דער ריכטיקער פאָר.","פיר וואַסער אין ביידע ריכטונגען איבער דער בריק."]
  };
  // BANK: one row per unique layout. Rating:size/rock/bridge/lamp/walls:paths.
  const bank=`425:2~~~:2013
634:3~~~:2103.45876
634:3~~~:476.852103
634:3~~~:21036.7854
850:4~~~:10489a.fb73265.edc
856:4~~~:37621048.cd95.bfea
859:4~~~:321540.fb76.ea9dc8
866:4~~~:51048c.fb7326.9dea
870:4~~~:40156732.cd98.efba
1057:5~~~:723.498dc.gb61.hije.onmlkfa50
1061:5~~~:943216b.87chgf.a50.edi.jonmlk
1067:5~~~:a501.672.kfgbcd8.hije943.lmno
1072:5~~~:2105.49ejoni.6783.hmlgbcd.kfa
1073:5~~~:4321056b.gfa.chmlk.dino.je987
1074:5~~~:432789ed.kfa501.6bch.glmn.ijo
1074:5~~~:01278di.e943.hcbg.mlkfa56.noj
1074:5~~~:b6127.438.lkfa50.ghcde9.ijonm
1075:5~~~:501.hcd8.oje943276bg.kfa.inml
1077:5~~~:501278d.943.6bafg.chi.ejonmlk
1077:5~~~:1234.0567cd.abgfkl.89ejo.inmh
1078:5~~~:1056.349ejo.gbch.278dinm.lkfa
1078:5~~~:05afk.6721.3498dchmno.bgl.ije
1078:5~~~:9438d.65afkl.gbc7210.ihm.noje
1078:5~~~:65abglkf.d83210.49ejoni.mhc7
1081:5~~~:234.cd89.mhgb.inoje.lkfa50167
1082:5~~~:5016.7238dinoj.e94.gfab.klmhc
1084:5~~~:276105ab.438.chglkf.oje9.mnid
1088:5~~~:432.6501.987c.bafklghmnoj.edi
1088:5~~~:05afghc.78349edinoj.b612.klm
1089:5~~~:43216b.789e.glkfa50.dchijonm
1090:5~~~:1238.a50.76b.mlkfghcdinoje94
1093:5~~~:6721.3498dcba50.ejo.inmhgfkl
1095:5~~~:fab6501.klg.mhc.inojed872349
1095:5~~~:612.349ejonidc78.hgba50.fklm
1096:5~~~:38721650.49edinoj.hcbglm.kfa
1097:5~~~:6723894.105abgfk.nidc.lmh.oje
1098:5~~~:2105ab.8943.ijedc76.onmhgfkl
1098:5~~~:4321056.7cde98.bafk.ijon.mhgl
1099:5~~~:238dc76105.49e.bafklgh.mnijo
1101:5~~~:d83210.49e.c765abgf.klmnojih
1117:5~~~:6105.dc723894.ejonmhi.lkfgba
1293:6o~~:2106ci.345.987d.abhgms.eflrxyztn.pvu.wqkj
1297:6~~~:b54agm.6012.7893.kqwx.hntzysrlfedcio.uvpj
1298:6se~:01239agmntz.45bh.def.jic.qrlke876.uvpo.yxw
1299:6er~:17d.328.5ba4.hntzy.ic60.opjkqrsmgf9.uvwxrl
1299:6q~~:01287.345b.6ciou.klmghn.pjdef9a.rxwv.ztsy
1299:62~~:9345.abhgfe8.oic601.sml.ntzy.pvu.rxwqkjd7
1299:6~~~:a43.5bhg.lkjic601289.7def.mntzyxwvuo.srqp
1299:6~~~:932106.4agfekqw.5bhnml.87dcijpvuo.rxy.zts
1300:6a~~:06c.12345bhntz.9fekqwxys.gmlr.87djiouvp
1300:6~~~:ic6012345bhn.ga9.78eflmst.zyxrqk.wvuopjd
1302:60~~:45ba.ghnt.iou.qke871.6cdjpvwxrlf932.zysm
1302:6n~~:543210.djp.ghba.kef.lmstzyxrq.wvuoic6789
1303:6rj~:3210.e89a45b.gfl.hnms.ouvpjd.76cijkqwxyzt
1303:66~~:017dc.fghb54a.jiou.qke8239.tnml.pvwx.rsyz
1303:6s~~:c60.lf98217.hnmgab543.pjio.rqked.tzyxwvu
1304:62m~:f93.tzysmga45.bhnmlrx.jke8.uoic6017d.qwvp
1305:6~~~:0128.5bhn.edc67.oijklf93.pvu.rxwq.yztsmga4
1306:6s~~:45ba.067128.djp.hgf93.oic.rqke.uvwxyztnml
1306:6n~~:2106.34a.9fghb5.jicd.mlke87.rqpouv.ztsyxw
1306:6~~~:106ciouvp.9328.hb54.agmn.kjd7.eflrstzy.xwq
1307:6hq~:5ba43210.9fedjiouvwqk.c678.gml.stn.zyxrqp
1307:6mj~:06c.98e.agfl.djp.kjiouvwqrxystz.nhb543217
1308:6~~~:9a45bhn.ijdc60123.e87.fgmstz.klr.pvuo.qwxy
1309:6bl~:2106ci.543.de87.flrqwx.vuopjklm.zystnhga9
1309:6qm~:c60178.239a45bhgmstz.fedjk.iou.rlmn.yxwvp
1310:6~~~:5bh.a98ed7.jic601234.vuopqklf.gmntzysrxw
1310:6~~~:106.45ba.jkl.efgmsrqpoicd78239.uvwxyztnh
1310:6tr~:28710.6cio.9ab543.djp.eklrxwvu.fgmnh.zysrq
1310:6t8~:328ekji.a45bh.dc601789.rlfg.vuopqw.smn.zyx
1311:6qg~:8239fgh.7106cde.b54agmntzy.lkjiop.srx.uvw
1312:6r9~:f93210.45b.76cijd.a98ekl.wxysmghntz.ouvpq
1312:6i~~:ga93210.hb54.dc67.8eflmntzyxwvuopj.srqk
1314:62m~:1760.345.89abhgms.fek.djic.ouvpqr.wxyztnml
1314:6k~~:1067def9823.jic.lmg.opqrxyz.stnhb54a.wvu
1314:6s7~:932.4agfe8760.hb5.icd71.mntzyxrl.ouvw.pjkq
1314:6~~~:328ekqrsmn.9ab54.cd7106.hgfl.uvpoij.wxyzt
1314:6~~~:4ab5.93210.e876.jpvw.kqrsmgfl.hntzyx.uoicd
1315:6~~~:06789fe.ab54321.cdjp.hgml.ntzys.iouv.rxwqk
1316:67k~:6012398.fgab54.ekqwv.hnm.icd.jklrxyzts.uop
1316:6i~~:106c.9aghn.xwqkjd782345b.mlfe.rstzy.uopv
1316:64l~:1067.3982.edcijpvuo.rlfga.5bhnmlk.xwq.syzt
1316:69s~:06cijp.543.8217d.baghnmsy.qkefl.rstz.xwvuo
1317:6~~~:b54a9flkqwxy.ic6017.mghn.ztsr.vuopjde823
1317:6n~~:017d.239f.b54a.6cijpvuo.lke8.qwxr.tzysmgh
1317:6~~~:7djpouvw.e8934aghb5.flmsyx.ic6012.kqr.ztn
1317:6~~~:8210.lf93.hga45b.ic67.nmsrqkedj.tzyxwvuop
1318:6~~~:987dc601.eflrxwvp.iou.qkj.ztnhgab5432.ysm
1318:6r~~:82345bhn.a9fed710.uoic6.qwvpjkl.xyztsmg
1319:6f~~:217d.34aghb5.98ekjpq.ic60.srlm.ouvwxyztn
1319:68~~:01239fl.76ci.b54aghnm.ekqpjd.vuo.tzysrxw
1319:6g~~:012345.9876ci.abhn.rqkj.wvpou.xyztsmlfed
1320:62~~:7106cd.flrq.ijpouvw.smga4398ek.xyztnhb5
1321:6g~~:7106ci.8239.lfe.pouv.djkqwxrsm.yztnhb54a
1321:6~~~:71234.98ek.ab5.djic60.rsmgfl.hntzyx.pqwvuo
1323:69~~:dci.agfl.hb543287106.ztnms.yxrqwvuopjke
1325:69k~:106cd782345ba.ekq.fgmnh.xwvpjkl.tzysr.uoi
1325:62~~:aghb54398.wvuoic6710.smlfedjp.xrqk.ntzy
1327:6ol~:06c.7128934a.5bhgflr.ijdeklm.ntsyz.uvp.xwq
1327:6~~~:7106ciou.39ab54.srqk.ztnhgflm.yxwvpjde82
1328:67k~:543.dci.qkef982106.ghba.lkjpouvw.msrxyztn
1328:6~~~:45ba93210678.ghnm.cijk.pouv.xwqrlfed.zyst
1329:68~~:0176cd.932.5ba4.iou.stzy.vpjkefg.qwxrlmnh
1330:6~~~:760.dcijpouv.lke821.agmsyxwqr.ztnhb5439f
1331:6~~~:345b.d782106cijkefl.9ag.pou.msyxrqwv.ztnh
1331:6~~~:c601239f.mgab54.uoijd78.rlke.xwqpv.zystnh
1332:6~~~:932.b54agflk.opjicde87601.qrsmnh.uvwxyzt
1332:6~~~:2345.7106cdj.baghnmlkqpoi.fe89.yztsrxwvu
1334:6~~~:c601.823.iou.ekl.xyztsmnhb54agf9.rqwvpjd7
1337:6u~~:ke8234a.jicd7106.9flmg.nhb5.opv.qwxr.ztsy
1337:6p~~:8210.9345baghn.67d.cijkeflmsrqwvuo.tzyx
1337:6p~~:45ba.932106cdji.fe87.stnmgh.ouvw.zyxrqkl
1339:6t~~:9328eflk.7106.jdciopqrxyz.smnhga45b.uvw
1340:6~~~:b54a.821067.ciop.jdekqr.39flmghntsyz.uvwx
1342:6~~~:60178edcijpvuo.932.a45bhgfl.nmsr.kqwxyzt
1344:6~~~:fedj.klmga9876ciou.qwvp.rstnhb543210.zyx
1347:6~~~:017dc6.e8234ag.lf9.wvpjkqrxyztsmnhb5.uoi
1347:6u~~:5bh.4328eflk.9ag.cd7106.qrxw.vpoij.yztnms
1351:6~~~:jkef987dc6012345.abhg.nml.iouvp.yztsrxwq
1510:7zC~ipAHDE:01234bc.kd65.rqjiha987els.fmtA.opwxyFM.ung.BCD.GHIJCv.KLE
1514:74x~:rkd65cba3.hij.8129gnopqxE.wxyFM.AHGzsle70.JIB.LKDCvutmf
1522:7qv~2356fg:543.6dkjcba.stmle70.ng9218f.hipovC.wvuBAz.DEx.GHIJKLMFyr
1528:7pC~:6543.e70129abcdkjqryFM.ihgf8.uno.ExwDCBAtslm.zGHI.LKJCv
1530:7Fg~7epwqx:a34bi.ng921870.hgfelmtsz.cjqpovu.CBAHG.IJKDwxyrkd65.MLE
1534:7ht~07abbc:d654bipwDKJ.cjkryFM.zGHIBAtmle78fg9a3210.stu.Cvon.qxEL
1536:7hu~:329g.ab456dc.18fmtuv.nuB.qxwDCJI.MFyrkjipo.GHAzsle70.KLE
1536:7ht~:9810.23ab456dcjqxwv.gfmtA.7elstunopi.kry.DCB.MFELKJIHGz
1537:7Ma~7estAB:ha3210.6dkji.789ab45c.gfe.qryF.tAHGzslmnuBIJCDELK.vopwx
1537:7LA~ijwxwD:543a9g.e7012.6dcb.kjqryFM.wpih.onuvCBAzslmf8.xEDKJI.GHAt
1539:7FB~:bihg98107ef.23a.45cjqponmt.lsz.vwDKJIBu.xyrkd6.GHABC.MLE
1539:7bp~:345cj.18fg.29ahopqrkd6.sle70.BCvwpi.DKLMFExy.JIHGzAtunm
1539:75B~:6dcb432107el.rkjiha98.stmngf.CBAHGz.FyxqpovwDE.MLKJIBu
1540:7gt~biqrJK:01234bcd65.78fel.iha9.onmtA.ExqpwD.BCv.JIHGzstu.KLMFyrkj
1540:7Ev~:07elszG.9a34bih.d65.cjkr.218fgnovC.mtAB.pqxyFMLKJIH.Dwvu
1541:7m9~:Cvong92107.43a98.bc56dkjqxEDKLM.hipw.ryF.felstu.AHGz.BIJ
1541:7dh~:Dwpoha3456.870129ghi.bcjqxEFML.lmfe.nuvC.yrk.HGzAts.BIJK
1542:7mi~cjEFEL:210.a9gfe78.bip.c543.hij.FMLKJCvonutsl.qxyrkd6.EDw.HGzABI
1543:7fh~07zADE:329.aho.Atmnghijc54b.Dwpqrkd6.uBIHGzsle7810.vCJKLMFExy
1544:7rg~dkmtAB:078fgh.129gn.a3456dcbijk.elm.wvopqxyFE.stA.uBCD.IHGz.JKLM
1544:7k8~:18felszGHIJKD.b432.gha9870.mtA.unopijcd65.BCvw.LMFExyrq
1545:74w~cdgnip:qjihonmfg921870.sle.pwDKLE.HGzAtu.JIBCvwx.MFyrkd65cba3
1545:7eq~ijBIEL:34bc56dkjqxyFML.f870129a.lszGHIJK.rqpihovu.wDE.CBAtmng
1545:7Kh~8fovBI:3210789aho.4bihg.fel.rkd.HIJCvunmts.pqjc56.yFELM.Dwx.GzAB
1546:7Cn~6dbixy:7012.3a9.654b.ef8.unghijcdk.ExwvonmlszGHIJKD.yrqp.BAt.FML
1546:73f~ahcjqx:4ba9gfe.c56dkrqjih.slmf87012.nop.wDK.ExyFML.BAzG.HIJCvut
1546:7gx~:43a9.jcd65.lef87012.hovwxyrk.ABCDExqpib.IHGzstmnu.FMLKJ
1546:7kw~:0123456.iba.yrqjcd.tmf.ABun.MFExwvCJKL.IHGzsle789ghopwD
1546:7kv~:6dc54ba32.98107els.hgf.rqjipovC.uvwDEL.MFyx.zGHAtmn.KJIB
1547:7du~fgkrEL:c56.mf89.kjib432107elszG.Bungha.opqryx.AHI.LKJCDwvut.MFE
1548:7mc~szEFJK:8fg921.bcd.vonutsle70.wpiha34.zGH.yFM.ABIJCDKLExqrkjc56
1548:7Hi~pquvLM:e70123456dcjiha98.bip.gnuBIJC.ovwxq.slmf.tAzG.DELK.MFyrk
1549:7Eh~uBDKHI:aho.56dcb43298701.fmn.ghijk.xyrqpwDCv.HGzsle.KJIBAtu.LMF
1550:7pv~89CDLM:6543218fe70.ng9abcdkryxwvu.mtsl.Cvohijq.DKJ.IBAHGz.LEFM
1550:7wh~29qrGH:65432189.dcbahovutszG.nml.jkryxqpihgfe70.BAHI.LMFEDKJC
1551:7fa~:0129ab456.Exqjkdc.Azstmle78.gnovCJ.uBIHG.3ahipwDKLMFyr
1551:7Ef~3445gn:4bipwxqrkj.dc56.923ahgfelszGHA.DKJCvonmf8701.yFML.IBut
1552:78o~nutAxE:yrqxwvoha32107e.b45cji.kd6.ponmfg9.lstuBCD.GzAHIJK.LMFE
1553:7ID~:6543ah.701.298felmtszGHA.kdc.bijqryxwDKJ.pong.Buv.LMFEDC
1553:7Fu~:mle70129a3456dkjq.gf8.cbihop.nuBCDwxyr.szA.tuv.KJIHG.MLE
1554:7ln~7eabDE:56dkry.a32107.ef89.xqjcb4.mno.EFML.CBIHGzAts.JKDwvunghip
1554:7yf~jkszvC:34bipqrk.56dcj.DCBunoha921078fm.xwv.zGHAtslefg.MFELKJI
1556:7qo~:d65cjib432.a9gfmle7810.hov.nop.szG.EDwxyrk.FMLKJCButAHI
1556:7Aq~:8129.c54bipqr.mfgha3.6dkjqxyFMLKJIHGzsle70.novw.EDCBut
1557:75f~:mf8701234b.ha9.cd6.ovwD.yrqpijk.zGHI.xEFMLKJCBAtungfels
1558:7tB~7epqzA:921078.56dcjkrqx.b43.ahipovwDEFy.uBIHG.zslefgnm.ABCJKLM
1558:76m~fgpwxy:c54bi.8923.e701.fmt.uBAzslmngha.dkjqry.Cvop.GHIJ.LMFExwDK
1558:7iC~tuvwyF:8107.432.g9abcd65.jkrqpoh.yxwDCB.nuvCJIHGzAtmfels.MFELK
1558:7aj~:56d.le7018.ijkryxwDK.nuv.JCBAzstmfghopqjcb4329.GHI.ELMF
1559:7KC~ijmnyF:012.87e.bcj.lmfg9a3456dkrqpihon.tuvCJ.yxwDCBIHG.Azs.EFML
1559:72u~:0187efmlszG.g9a3.cd65.nuB.wpoh.yrk.DKLMFExqjib4.CJIHAtuv
1559:7yn~:4biha98.gnu.jkd65c.onmfe70123.tsl.vCD.xwpqr.zGHABIJKLEFM
1561:7Lj~:d6543218.9gnopijkry.fmle70.vwxqjcbah.Gzs.MFEDKJCBIHAtu
1561:7go~01cjEF:c56d.fe70.hov.Exqrkjiba981234.slmnopw.tuBA.KDCJI.HGz.LMFy
1562:7dh~187eBI:210789.65c.ghijkryxEDKJIHAtmfel.noha34b.uBCvwpq.Gzs.LMF
1562:70v~:ha321.b45cji.789.6dkryxqpovCBAzstmngfel.uvw.FMLEDKJIHG
1565:7M9~:107efmlst.89a34bi.nuv.jqxwpohg92.AzGHIJ.c56dkryFELKDCB
1566:7Mb~:923abc.e701.8fghib456d.jkryF.nmls.xqpovC.wDELKJIBut.GzAH
1567:7Jt~7ejqxy:078123a9gnutszGH.654.bcdkry.felmtA.jihovwpqxEFM.DKL.IBC
1568:78n~dklsHI:7012.b43a9.fel.d65cjqxEFML.kry.gnuvwDKJC.IBAHGzstmnohip
1568:7fB~:g98701234.d65c.elmtABC.abihonuBIJKLMFyrkjqpwv.xED.HGzs
1568:7wm~4b56gn:012.6dc543a987e.bihgfmtuBI.AHGzslmn.DExyrkj.FMLKJCvopq
1570:76E~8fmtBI:jc54bi.018923.ahg.dkry.lmfe7.IJKLExwpq.BCvuno.DEFM.zGHAts
1572:7tn~:bc56dkryFMLKJCvung921078.jiha34.wponmlef.szAB.DExq.GHI
1577:7Kv~7eijnu:107892.6543a.ibcd.jkry.tABIJCvohgnmfel.uvwpqx.HGzs.LMFED
1586:7lb~:ib432.d65cba.hg98fe701.kjqr.yxwv.mtszGHABunop.CJI.EFMLKD
1588:78w~ijlsop:54329abihovwxqjcd6.107efgn.kry.uBAHGzstml.EFMLKDwp.IJC
1589:7zu~:9gf8701234bc56dkryxqj.iha.mle.stuvwDK.CJI.FMLE.GHABunop
1590:74o~:le70189gnop.qrkd65cjiba32.szG.AHI.fmtuBCJKDwvoh.FMLExy
1591:7yi~:a9234bip.8701.hijqx.rkd65c.wvongfelmtszGHABu.IJC.KDELMF
1593:7GB~abqrLM:65cbijkd.89gha34.HIBunmfe7012.tsl.ryFM.zABCJKLEDwxqpov
1594:7wu~:3ab4.qjipohgf870129.rkd65c.elmtuvCJIHG.nuBAzs.KDELMFyx
1726:8b9~hizAQY:h910.432a98gowEMU.rskcdl.ABt.JIHzyqij.RSKCume65.-_TLDvnf7.QPOG.ZYXWVNFxp
1757:8XFzmuABCD:108g.65432aiqyzH.nmlk.Asrjbcdef7.CBtuvDLT_-Z.xFNMUVW.POGFEwoph9.IJKS.RQY
1760:8nCR2a9hyz:01234567femuCKSRJ.g89abcdltBCDv.owEFxyq.rzHG.YQIAskjihp.OWXP.NVUM.Z-_TL
1760:8Kxm5dklyG:nf7654.uvDLTSRQ.CBtskjiqyxwog801.AIJ.NME.UVWOGFxph9a23bcdlme.YXPHzr._-Z
1764:8hPv19bjwx:67femu.9ai.ld54.CBtskj.UMEwog80123bc.AIJK.zrqpxyGOPQRS-_TLDvn.WVNF.ZYXPH
1765:8yc-12aiOP:19hpqij.dcb32a.f765.vnme.KLDCutl.EMUV.4cksABJIQYZ-_.NFxwog80.GOWXPHzr.TSR
1768:87R59awxJK:08g.cklm.Dvnfed.qia.bjrzyGFx.NVUMEwoph9123456.BCKL.HIAstu.JRZ.-_TSRQYXPOW
1768:8Pd~zAQRRS:089hpq.ld543b.ia21.yzrjkcdemuCKJRZ.Fxwog.BtsAIQYXWVN.S-_TLDvnf76.OGH.UME
1769:8ep~CDGOKS:19a2.45dlmnvDLKCu.67f.g80.hpxwEMUVW.ijrzH.QIA.opqyGFNOPXYZ.T_-SRJBtskcb3
1771:8haMqyAINV:765dlt.pqrjba9108gowxFEMN.nvDC.umef.yzHPXYZ.SKJBAskc432ai.RQI.LT_-.UVWOG
1772:8iQkxFRZVW:234567femu.hg8019abcks.jrzABtld.owxpqy.UVNMEFGHPQR.CKJIQYXWO.S-Z._TLDvn
1774:8-to5dopIJ:89h.b345.6em.012aiqyGONMEwog.stuCDvnf7.BtldckjrzAIQRZY.Fxp.JKS.UVWXPH._TL
1776:8ApcgoQYS-:0123bjrst.4567fe.g89aiqpowEF.zyxph.BJKLDCuvnmlkcd.NMUVWXPQRST_.OGHI.YZ-
1776:8md~56abgh:012aijb345dlksrzHPXYZRS.67fnvD.cde.AIQ.NFGyq.KJBtuC.OWVUMEwxph98go.LT_-
1778:84dliquv-_:f76edc.aih980123b.gopq.stumnvDLT_.yxw.ABJR.EMU.WVNFGHzrjkld5.CKS-ZYX.OPQI
1778:8hu~yzyGAI:567fnvut.DCumlksABJI.iqpog8019a234cde.Ewxy.FGHzrjb.PQRSTLK._-ZYXWONMUV
1779:8Ej~klzAOP:f765.bjrzHPQRJB.hg8019a234cde.ltu.vnm.xwopqyGFNO.IAskji.LDCKST_-ZYXWVUM
1781:8mbshpLTOW:98012.ldef7654.cbaihgowxyzAsk.pqrjb3.EFG.JBtuvn.DLKC.NOPH.WVUM.XYZ-_TSRQI
1781:8_yv89mnRS:108g.34cd.567femu.2ab.jih9.kltBJKC.rsAIH.UMEwopxyz.YQRZ-STLDvn.XPOWVNFGyq
1783:8quoabmnPQ:1089a2.43bcd567.muCKJBAsr.nfe.vutlkjihgop.zHI.DLTS.UMEw.POGyx._-ZRQYXWVNF
1785:8Qx~ghmuuv:543.dcb.og8012a9hiqyxwEMNOP.kltsrj.pxF.BJIA.GHz.UVWXYZRSKCu.-_TLDvnme67f
1786:8ib834sAtu:zrstlkjb32108g.LDvnf76.owE.xph9abc45d.qyGF.ABJR.OPHIQYX.emuCKST_-Z.UMNVW
1786:8Kmj89ksOW:234.8019a.MEwopqyzABCumef765dckjb.ghi.rstlmnvDL.GHPXWVU.JIQY.ONFx.ST_-ZR
1787:8cPDabzALT:g801.iqy.kjb34567f.nvutlmed.Ewo.IAs.RJB.UMNVWXPHzr.2a9hpxFGOPQYZ-_TSKCDL
1788:8Ph~2ajkJR:ghiabcksABJKS.jrqyzHI.ld54321089hpowx.tume.CDvnf76.OGFEMUVN.WXYQRZ-_TL
1790:8wRjgoijBC:8gh910.dcksA.qia2.emu.opx.-_TLKCDvnf76543bjr.OGyz.PHIQRS.UME.FNVWXYZRJBtl
1790:8BNYyzIJPQ:08gowEFNV.c43ba219.5de.yxphiqrjklm.zAstuvnf76.IHG.UMNOWXP.CDLT_-SKJRQYZ
1790:8A9~67MNQY:56emuvDL.kjba980.gopxwEMUV.ldc43219h.nf7.zyG.PHIQRJBtsrqi.CKST_-ZYX.WONF
1791:8HmS9aksQR:019.23baihp.67f.45dckjrzAstlmnvDLKSR.emuCBJIQP.Fxyq.T_-ZYXWVUMEwog8.NOG
1791:8dKb678gOW:56emutlkc43bj.089hgowE.12aiqpxFGOPH.yzrs.BAIQRSKCDvnf7.JKL.T_-ZYXWVNMU
1792:8dJ~vDABFG:2a9801.4cksA.ef765.hgowEMU.iqp.3bjrzyxFNVWO.IJKCDLTS-_.GHPQRJBtlmnvu.XYZ
1793:8Pa~lmNOVW:108.2aijks.nf76543.CDvumedcba9hgo.zrqpxwEFNMUV.ltBAIHGy.OWX.ZYQRJKS-_TL
1794:8jO~kltuNV:108.b345.e67fnmuC.gow.yqih9a2.pxFEMUV.WOGHzrskcdltBJ.-_TSKLDv.AIQRZYXPON
1795:8QHhjkrsIJ:g8012ai.3456e.dcbjrqy.7fnvDLT_-S.tskl.muC.GHI.RZY.KJBAzHPXWONVUMEFxwoph9
1796:8MH82a8gde:oghpqy.jiab.nmef7654321089.Cutlkcd.BAsrzHPON.EwxFGHI.vDLTS-_.KJRQYZ.XWVU
1797:8CA-wEHIT_:456emutBAzHPOWXYZ-_.b32.dckl.ia9108g.hpow.jrqyG.sAIQRSTLKJ.Dvnf7.xFE.NMUV
1798:8UN-9ahpow:0198.b345.dckjia2.nf76emltsrq.PHGyzABCDvu.FNV.IJKLT_.hgopxwEMNOWXYQRS-Z
1798:81dH8gijkl:nf76edcbjr.089hpxFNMUVWXYZ.kst.Ewog.yqia2345dlmuvDCBAzHI.GOPQRJKL.-_TS
1800:8pdQabklZ-:219h.ld567.b34cdefnmuvDLT_-SRZYQI.aiqy.kjr.CBJK.xFEwog80.tsAzHGONVUM.WXP
1801:8EPm1934ab:108ghpow.b32.9aijkc4567.Dvnfed.qrs.GFxyzABtuml.XPHIJR.WVUMNOPQYZ.CKLTS-_
1801:8Kp~5dzHWX:dc4567femn.g80.ijba.kltsrqpo.uvDCBJ.FGHPXYZ.SRQIAzyxph9123.LT_-.NOWVUMEw
1802:8dJD2aKSLT:2108ghpowEMUVWXPQIJKCDL.3bc456em.9aij.7fnvu.kltsrqyxFNO.GHzABJRST_.YZ-
1802:8MH~abhiuv:432108.7fe65dcbjksABJKS.PHzrqia9hg.tuml.CDvn.Ewop.UVWONFxyGHI.RQYX.LT_-Z
1802:8jB8GHJROP:ld543ba2108g.Dvnf76.rskc.emutBJIHP.xyz.GFEwopqih9.S-_TLKCBA.VUMNOWXYQRZ
1805:8MH~hpmunv:5432108gopxyGHIAsrqih.ba9.cde67fnmlkj.JBtuvDC.wEFN.QRS.KLT_-ZYX.UVWOPHz
1805:8oqk2acdFG:21089a.3bjrqp.ghiqyGHIQP.med.Dvnf7654c.VUMEwxFNOWXYZRS-_TLKCutlks.JBAz
1805:8marghowVW:dcksAIJR.og8019ab.qphia2345.Btl.uCKL.Dvnfe67.ST_-ZYQPXWONFEwxyGHzrj.VUM
1805:8RNpcduvAI:d543bcklts.f76emnvDLKJ.21089aij.gowE.uCBAzrq.FNV.PXWONMU.ST_-ZYQIHGyxph
1805:8Cyt23hiFN:2ai.edcksAB.8goph910.Gyqrjb34567fnmutl.xyz.FEw.JRS.KLDv.PXWVUMNO.T_-ZYQIH
1806:8Ihe3bqrKS:VUMEwoph9a234567fed.801.stlkcbjrz.Dvnm.uCBA.GHPONFxyqihg.QRJK.WXYZ._-STL
1806:8_OL9hxyzA:pog8019a234567fnvuCKLD.medcbjr.WOGHzyqih.BAstlk.EFxw.TS-ZRJI.QYXPONMUV
1806:8BH1jkmuRZ:543.9abcdlmnfe67.VUMEwophg8012.Dvut.Fxyqrji.PHzAsk.GHI.QYZ.LT_-SRJKC.XWON
1808:8mPFhpAINO:765.bjiqpxw.kc43.og8012a9h.AstldefnvuCB.Gyzr.DLKJIHPX.RZYQPOWVUMEFN.ST_-
1811:8Aa~6eklKS:skc432ai.ld567.019abjrq.zHGyxwophg8.vDCBtumefn.PQIJRSTLK._-ZYXWONVUMEF
1811:89KShiEFYZ:108gh.c45.76efnvD.dlkjia23b.mutB.srqyGFxpo.HIAz.NMEw.UVWOPXYQRSKC.Z-_TLKJ
1812:8Xt~4cuvBJ:32abc.xwogh9801.d54.ijkstume67f.pqr.nvDCKLT_.HGyz.ltBAIJRQPOWVUMNFE.YZ-S
1812:8iu~bcNOST:lde67fn.0123ba98gh.skc45._TLDvutBAzHPO.Gyqrj.WXYQIJKCum.xFNVUMEwop.S-ZR
1813:8LO~tBCKPQ:4cb32aiq.f76emnvDCB.kld5.utsA.MUVWOGyzrj.KJIHPONFEwxpogh9108.QYX.ZRST_-
1813:8zObmuyGBC:mnf7654ckji.edl.wog.yqrs.vDCutBAIHGOWVUMEFxph98012ab3.NOPX.SRJK.QYZ-_TL
1813:8XJzmursCK:2a9.f76e.lmnvDCutskcd.Ewog801.qyGH.543bjihpxFNMUVWOPQRJBAzr.STLKJI._-ZY
1814:8Oa~8glmst:765432aijksAIJRZ.BCDvnfedcba9801.phgo.mutl.GFNVUMEwxyqr.PHz.QYXW.S-_TLK
1814:8UilcdckPQ:aiqpowxF.23bc4567femld.0198ghijrsk.nvDL.EMNVWOGyz.JKCu.tBAIHPXYZRQ.-_TS
1815:8Eh-cdlmvD:emuvnf765dl.jkc43ba2.xwoph9108.srqihg.AzyGFNO.tBCD.IHPQRJKLTS-_.WVUM.XYZ
1815:85P~aifnKL:234cde67f.hgop.Cuvnmlksrqijba9108.tBAIHPXWVU.DLT_-SKJRZY.NMEwxyz.QPOGF
1815:87P~6eBJGH:432abji.1089hgo.cd56.tuvnmef.lksrzyqpxwE.SKJIHPXY.GFNMUVWOPQRZ-._TLDCBA
1815:8Itk45S-UV:ih98012ab34ckj.5de6.gopxyqrstumnf7.zABtl.wEMU.LTSKCDv.OGHPQRJ._-ZYXWVNF
1818:8WcwgoFGT_:dcbaij.98ghpqy.emlkc43210.utB.zHG.JRSTLKCDvnf765.rsAIQPONVUMEFxwo._-ZYX
1818:8BdU8g9hnv:cdemnf76.gophia98012345dlksAzHPONVUM.xFEw.LKCDvut.Gyqrjb.JIQYXW.-_TSRZ
1819:84AthiqyzH:b32ai.pqrjkcd567femnvutl.ogh9801.sAIQYXP.zAB.LDC.NFGH.OWVUMEwxy.Z-_TSKJR
1820:8Aq~0845rs:0198.a234.iqy.jbc.nf765de.hgowxFEMUVWXYZ.NOGHzrqp.CBtsklmuvDLKSRJIQP.-_T
1821:8hsojkIQVW:34567.089a21.xpqijbcd.nfe.uvD.mlksAzyGFNVUMEwog.STLKCBtsr.XWOPHIJRQYZ-_
1821:8uk5KSMUZ-:23bcks.8019aijkld54.nme67f.tBAzrqphgo.wxyG.CDv.HIQ.UVWXPONMEF.-SRZY._TLKJ
1822:8FI~5demBJ:jb3456ef7.gowEMN.skcd.uvnm.GOPQIA.08912aihpxyqrzHIJRZYXWVU.T_-SKLDCBtl
1822:8wFyhisttB:1089.dcbjia23456.ghpo.7femlksr.nvut.IHzA.VUMEFG.RQP.DCBJKS-ZYXWONFxyq._TL
1823:85b~airztu:ih9abc4.f76edlmnvDLKJIQPONMUV.yqrjb32108gowE.uCBtsk.AzHGFxp.-ZRST_.WXY
1823:8tp~5dNVYZ:210.cb34567fedlksr.a98g.xphij.mnvu.ZRQIHzyqpowEMUVW.CDLKJBA.NFGOPXY.-_TS
1824:8us~5d6eGO:b32aijksAzH.8gow.qyG.rst.xph910.BCKLDvnmldef7654c.PONFEMUVWXYQIJRZ.T_-S
1824:8YsMbjCK-_:hg8019.7fe65432aijksAzyGFNVUME.bcdltsrqpxwo.muCBJKS-Z.IQR.HPXWO._TLDvn
1825:84P3hiyGNO:67fe.5dcklmnvD.phg8019a23b.owxyqij.tsrz.uCBAIJRS.OPQ.TLK.UVNMEFGHPXW._-ZY
1827:8cx~2anvtu:432108go.bjks.d56emnf7.ltB.KCuvDLTS-_.qrzAIJRQPHGyxw.ia9hpxFEMUVWON.ZYX
1828:8pi12345MU:b34c.7fed56.tlmnvu.ksrjih._-ZRJBAIHzyqia210.GOP.CKS.TLD.UVNMEFxwog89.WXYQ
1829:8eC~mnxyNO:abjk.og8019hp.mltsrqi.RSKCuvnf765dc432.NVUMEwxF.HGOWXPQIJ.YZ-_TLDCBAzy
1829:8CG~pxOWXY:og8012.7fnmuv.ld56e.xwEMNOGyqph9ab34ck.BtsAIJR.DLKS.FGHzrji.T_-ZYQPXWVU
1830:8yF3aijrPQ:f7654.jkcdemnvDLT_-SK.srz.ltuC.GFEMU.QRJBAIHPOWVNFxwopqihg8019ab32.ZYX
1830:8jG~9aemwx:76543ba2.9801.tlkc.xpqihgo.muCB.yGO.wEFGHzAsr.IJKLDvnfed.NMUVWXPQYZRST_-
1831:8gu201pqJR:1980.skltuv.JKLDCumnf76ed54cb32a.qih.GyxF.BAI.powEMUVNOW.YXPHzrj.QRZ-_TS
1833:8Ih~pqxyKS:a21089hpowxFEMUVNOWXYZ.5dck.e67fn.ghiqyG.lmuvDCBtsrjb34.AzHPQRJKL.-_TS
1835:8QNv12rsxF:2ab34c.67fn.g8019hi.ed5.tsA.VNFEwopxyqrjklmuvD.GHz.YZRS-_TLKCBJI.UMNOWXP
1835:8RxldeLTOP:432a.bcd567.ogh9108.wxy.YZ-_TSKLDCuvnmef.jiqpxFEMNOGHPQIJBAzrstlk.XWVU
1836:8sJ~45jkpq:2a9108ghpowx.43bji.kcd567femlt.rqyzA.BJR._TLDCuvn.EMUVNOPQYXW.FGH.Z-SKJI
1836:8bdNwxJRST:ld567f.801.UMEwogh9a234cdemnv.ijksrzHGF.yqpx.AIJBtuCDLKSRZYQPXWVNO.-_T
1838:84Om12KSVW:23b.hpq.wog8019aijrstlkcd567femn.GOWXYZ.NOPQIHzABCDvu.JKLT_-SR.VUMEFxy
1840:8lPvfnopsA:3210.ba98gowE.f76ed54ck.tsrjihpqyzAIJBCumnvD.xFGHPXWVNMU.OPQYZR._TLKS-
1846:8sO~emFGPQ:a21089.3bjkc45de67f.woghiqr.BAzyGOW.DvnmltuCKLTSRJIH.QYXPONVUMEFxp.Z-_
1861:8Zy~89hiuC:9108ghpowEFNMUV.d54cb32aij.f76emn.GyqrsAB.xyz.LKCDvutlk.OWXYQPHIJRST_-
1863:8ta~3bIQRZ:8012aijrs.345.9ab.yqphgowxFE.BCDvumnf76edckl.LKJIAz.NMUV.T_-SRQPHGOWXYZ`.trim().split("\n").map(line=>{
    const [score,meta,raw]=line.split(":");
    return {score:+score,n:+meta[0],meta,raw,k:raw.split(".").length,
      mode:meta[3]!=="~"?4:meta.length>4?3:meta[2]!=="~"?2:meta[1]!=="~"?1:0};
  });
  const [level,zone,width,count,mode]=levels[(opts.level?.n||1)-1],
    stage=opts.level?.stage||zone,S=copy[opts.lang==="yi"?"yi":"en"],
    alphabet="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_",
    pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),
    c=document.createElement("canvas"),g=c.getContext("2d"),ev=new AbortController(),
    reduce=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches,
    colors=["#047dab","#bf274e","#428030","#df7c15","#8250a6","#008579","#c85288","#c79921","#374a91","#a54321"],
    W=540,H=744,X=18,Y=144,span=504,
    names=["seed","crate","dry","wet","grown","well","straight","bend","pool","bridge","rock","wall","lamp","off","splash","flower","bud","pink","crop"+stage,"undo","reset","hint","drop","star","paper","ribbon","land"+stage],
    art={},back=document.createElement("canvas"),used=new Set();
  c.style.cssText="display:block;width:100%;margin:auto;max-width:min(540px,72svh);aspect-ratio:540/744;touch-action:none;user-select:none;background:#3f2716;border-radius:20px;cursor:pointer";
  c.tabIndex=0;c.setAttribute("aria-label",S[7]);container.appendChild(c);
  let n,size,rock,bridge,lamp,marked,walls,pairs,solution,paths,ends,known,tried,history,
    turn=0,time=0,wrong=0,hints=0,clean=0,score=0,boardClean=true,drag=null,
    notice="",until=0,splash=[],bad=null,guide=null,win=null,done=false,stars=0,
    paused=false,dead=false,raf,prev,audio,loaded=0,error="",ratio=1,transform=-1,
    review=null,arrival=[],cached=false;
  const col=i=>i%n,row=i=>Math.floor(i/n),cx=i=>X+(col(i)+.5)*size,cy=i=>Y+(row(i)+.5)*size,
    adjacent=(a,b)=>Math.abs(col(a)-col(b))+Math.abs(row(a)-row(b))===1,
    edge=(a,b)=>Math.min(a,b)*64+Math.max(a,b),
    connected=(p,i)=>p.length>1&&ends[p.at(-1)]?.i===i&&p[0]!==p.at(-1);
  function sound(k,length=0){
    if(opts.sound)return opts.sound(k);
    if(!audio)return;
    const [freq,d]=({step:[295+Math.min(20,length)*26,.09],good:[640,.32],bad:[185,.17],win:[930,.48],over:[830,.46]})[k];
    for(const f of (k==="good"||k==="win"?[1,1.25,1.5]:[1])){
      const o=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime;
      o.frequency.setValueAtTime(freq*f,t);o.frequency.exponentialRampToValueAtTime(freq*f*(k==="bad"?.45:1.04),t+d);
      v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(k==="step"?.044:.036,t+.008);
      v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(audio.destination);o.start();o.stop(t+d);
    }
  }
  function message(s,d=2){notice=s;until=time+d;review=null}
  function setup(){
    pairs=(opts.getPairs(count)||[]).slice(0,count);
    if(!pairs.length){error=S[20];return}
    let choices=bank.filter(b=>b.k===pairs.length);
    const closest=b=>Math.abs(width-b.n)*8+Math.abs(mode-b.mode)*4+(b.mode>mode?100:0);
    const min=Math.min(...choices.map(closest));
    choices=choices.filter(b=>closest(b)===min);
    const siblings=levels.filter(a=>a[2]===width&&a[3]===count&&a[4]===mode);
    const offset=siblings.findIndex(a=>a[0]===level),slots=siblings.length*3;
    const j=Math.floor((offset*3+turn)*choices.length/slots);
    let range=choices.slice(j,Math.max(j+1,Math.floor((offset*3+turn+1)*choices.length/slots)));
    if(range.every(a=>used.has(a)))range=choices.filter(a=>!used.has(a));
    const b=pick(range.length?range:choices);used.add(b);
    n=b.n;size=span/n;
    transform=(transform+1+Math.floor(Math.random()*7))%8;
    const cell=s=>{
      const i=alphabet.indexOf(s);if(i<0)return -1;
      let x=col(i),y=row(i);
      if(transform&1)[x,y]=[y,x];
      if(transform&2)x=n-1-x;if(transform&4)y=n-1-y;
      return y*n+x;
    };
    rock=cell(b.meta[1]);bridge=cell(b.meta[2]);lamp=cell(b.meta[3]);walls=new Set();
    for(let i=4;i<b.meta.length;i+=2)walls.add(edge(cell(b.meta[i]),cell(b.meta[i+1])));
    solution=b.raw.split(".").map(s=>Array.from(s,cell));
    marked=solution.findIndex(p=>p.includes(lamp));
    ends=[];paths=pairs.map(()=>[]);history=[];tried=new Set();known=new Set();
    for(let i=pairs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pairs[i],pairs[j]]=[pairs[j],pairs[i]]}
    solution.forEach((p,i)=>{
      if(Math.random()<.5)p.reverse();
      ends[p[0]]={i,text:pairs[i].a};ends[p.at(-1)]={i,text:pairs[i].b};
    });
    boardClean=true;win=drag=guide=bad=null;arrival=[];splash=[];cached=false;
    message(S[b.mode?7+b.mode:7],turn===0?6:2);
  }
  function stats(){
    const complete=paths.filter(connected).length,water=new Set(),lanes=new Set();
    paths.forEach((p,i)=>{
      p.forEach((v,j)=>{
        if(v===bridge){if(j&&j<p.length-1)lanes.add(Math.abs(v-p[j-1]))}
        else if(!ends[v]||connected(p,i))water.add(v);
      });
    });
    const total=n*n-(rock>=0?1:0)+(bridge>=0?1:0),filled=water.size+lanes.size;
    return {complete,water,filled,total,solved:complete===pairs.length&&filled===total&&
      (lamp<0||paths[marked].includes(lamp))};
  }
  function check(){
    const s=stats();
    if(!s.solved||win!==null)return;
    win=time;score+=n*n*10+pairs.length*50;if(boardClean)clean++;
    stars=!wrong&&!hints?3:wrong+2*hints<=2?2:1;
    sound("win");
  }
  function snapshot(){return paths.map(p=>p.slice())}
  function remember(){history.push(snapshot());if(history.length>100)history.shift()}
  function action(i){
    if(i===0&&history.length)paths=history.pop();
    if(i===1){remember();paths=pairs.map(()=>[])}
    guide=bad=null;message("",0);
    if(i===2){
      const idx=solution.findIndex((v,i)=>{
        let p=paths[i];return p.length!==v.length||!v.every((x,j)=>x===(p[0]===v[0]?p[j]:p.at(-1-j)));
      });
      if(idx<0)return;
      hints++;boardClean=false;
      let v=solution[idx].slice(),p=paths[idx];if(p[0]===v.at(-1))v.reverse();
      let j=0;while(j<v.length&&p[j]===v[j])j++;
      guide={p:v.slice(Math.max(0,j-2),Math.min(v.length-1,j+3)),t:time};
      message(S[12],2.6);
    }
    check();
  }
  function begin(id,pointer,x,y){
    let i=ends[id]?.i;
    if(i==null)i=paths.findIndex(p=>p.at(-1)===id&&!ends[id]);
    if(i<0)return false;
    remember();
    if(ends[id])paths[i]=[id];
    drag={i,pointer,x,y};guide=bad=null;message("",0);return true;
  }
  function advance(v){
    if(!drag||v<0||v>=n*n||v===rock)return false;
    const i=drag.i,p=paths[i],a=p.at(-1);
    if(v===a)return true;
    if(!adjacent(a,v)||walls.has(edge(a,v)))return false;
    if(v===p.at(-2)){p.pop();return true}
    if(p.includes(v)||a===bridge&&v-a!==a-p.at(-2))return false;
    if(v===lamp&&i!==marked){message(S[22]);return false}
    const end=ends[v];
    if(end&&end.i!==i){
      bad={path:p.concat(v),t:time};paths=history.pop();drag=null;message(S[13],.85);
      if(!known.has(i)){wrong++;boardClean=false}
      sound("bad");
      if(!tried.has(i)){tried.add(i);opts.onConnect?.(pairs[i],false)}
      return false;
    }
    if(!end)paths.forEach((q,j)=>{
      if(i===j)return;
      const z=q.indexOf(v);
      if(z<0||v===bridge&&Math.abs(q[z-1]-v)!==Math.abs(a-v))return;
      q.length=z;
      if(q.at(-1)===bridge)q.pop();
    });
    p.push(v);arrival[v]=time;splash.push({v,t:time});sound("step",p.length);
    if(end){
      known.add(i);drag=null;
      review=[pairs[i].a,pairs[i].b];until=time+1.12;sound("good");
      check();
      if(!tried.has(i)){tried.add(i);opts.onConnect?.(pairs[i],true)}
    }
    return true;
  }
  function release(){
    if(!drag)return;
    const p=paths[drag.i];if(p.at(-1)===bridge)p.pop();
    if(p.length===1)paths=history.pop();
    drag=null;
  }
  function pic(key,x,y,w,h=w,ctx=g){
    if(art[key]?.naturalWidth)ctx.drawImage(art[key],x-w/2,y-h/2,w,h);
  }
  function label(s,x,y,max,width,color="#40220f",he=false,wrap=false){
    s=String(s);const rtl=/[א-ת]/.test(s),font=(he&&rtl?opts.hebFont:opts.uiFont)||"Arial, sans-serif";
    g.direction=rtl?"rtl":"ltr";g.textAlign="center";g.textBaseline="alphabetic";
    g.font="bold "+max+"px "+font;
    const fit=a=>max*Math.min(1,width/Math.max(1,g.measureText(a).width));
    let lines=[s],size=fit(s);
    if(wrap&&size<max*.8)for(let j=1;j<s.length-1;j++)if(s[j]===" "){
      const a=[s.slice(0,j),s.slice(j+1)],v=Math.min(max*.73,...a.map(fit));
      if(v>size){size=v;lines=a}
    }
    g.font="bold "+size+"px "+font;g.fillStyle=color;
    lines.forEach((a,j)=>{
      const m=g.measureText(a);
      g.fillText(a,x,y+(j-(lines.length-1)/2)*size*1.18+
        (m.actualBoundingBoxAscent-m.actualBoundingBoxDescent)*.5,width);
    });
  }
  function background(){
    back.width=c.width;back.height=c.height;
    const b=back.getContext("2d");b.setTransform(ratio,0,0,ratio,0,0);
    pic("land"+stage,270,372,W,H,b);
    b.fillStyle="#a3774d";b.fillRect(X-4,Y-4,span+8,span+8);
    pic("crate",270,407,540,557,b);b.fillStyle="#a3774d";b.fillRect(X,Y,span,span);
    for(let i=0;i<n*n;i++){
      b.save();b.translate(cx(i),cy(i));b.rotate((i*13+row(i))%4*Math.PI/2);
      b.globalAlpha=.38;pic("dry",0,0,size*.985,size*.985,b);b.globalAlpha=1;b.strokeStyle="#70432577";b.strokeRect(-size/2,-size/2,size,size);b.restore();
    }
    cached=true;
  }
  function line(p,color,width,dashed=false){
    if(p.length<2)return;
    g.beginPath();g.moveTo(cx(p[0]),cy(p[0]));
    for(let j=1;j<p.length-1;j++){
      const v=p[j],w=p[j+1];
      g.arcTo(cx(v),cy(v),cx(w),cy(w),size*.31);
    }
    g.lineTo(cx(p.at(-1)),cy(p.at(-1)));
    g.strokeStyle=color;g.lineWidth=width;g.lineJoin="round";g.lineCap="round";
    if(dashed){g.setLineDash([size*.065,size*.33]);g.lineDashOffset=reduce?0:-time*43}
    g.stroke();if(dashed)g.setLineDash([]);
  }
  // One continuous rounded channel. All passes use the same centreline.
  const patterns=[[.08,.34],[.23,.30],[.06,.16,.06,.34],[.32,.25],[.20,.16,.04,.25],[.03,.22],[.32,.19,.08,.2],[.13,.15],[.08,.13,.08,.13,.08,.32],[.4,.21]];
  function water(p,i,w=1){
    const color=known.has(i)?colors[i]:"#2687a8";
    const stroke=(col,width)=>line(p,col,size*width*w);
    g.save();
    g.translate(0,1.8);stroke("#62402d",.505);g.translate(0,-1.8);
    stroke("#e8c79e",.49);
    g.setLineDash([1.45,size*.21]);stroke("#956b50",.485);g.setLineDash([]);
    stroke("#422e29",.375);stroke(color,.34);
    g.translate(0,-size*.024);stroke("#ffffff23",.235);
    g.translate(-size*.037,-size*.047);stroke("#fff6cb50",.037);
    g.translate(size*.037,size*.071);
    g.setLineDash(patterns[i%10].map(x=>x*size));
    g.lineDashOffset=reduce?0:-time*31;
    stroke("#fffeefd9",.045);
    g.restore();
  }
  // Keep crops in the outside corner, clear of either outgoing segment.
  function garden(v,p,j,scale,key){
    const dirs=[p[j-1]-v,p[j+1]-v];
    const dx=dirs.includes(1)?-1:1,dy=dirs.includes(-n)?1:-1;
    pic(key,cx(v)+size*.358*dx,cy(v)+size*.358*dy,size*.219*scale);
  }
  function channel(p,i){
    if(!p.length)return;
    const ok=connected(p,i);
    water(p,i);
    for(let j=1;j<p.length;j++){
      const v=p[j];if(ends[v]||v===lamp||v===bridge)continue;
      const scale=reduce?1:clamp((time-(arrival[v]??-1))*6,.1,1);
      if(ok&&win===null)garden(v,p,j,scale,j%3===1?"crop"+stage:["pink","flower","bud"][i%3]);
      else if(ok)continue;else if(j===p.length-1)pic("pool",cx(v),cy(v),size*.42);
      else garden(v,p,j,scale,"bud");
    }
  }
  function paint(){
    if(dead)return;
    g.setTransform(ratio,0,0,ratio,0,0);
    if(error||!paths){
      g.fillStyle="#422616";g.fillRect(0,0,W,H);pic("land"+stage,270,372,W,H);
      pic("paper",270,372,465,91);label(error||S[18]+" "+Math.floor(100*loaded/names.length)+"%",270,372,22,398,art.paper?.naturalWidth?"#432312":"white");return;
    }
    if(!cached)background();
    g.drawImage(back,0,0,W,H);
    const s=stats(),all=s.complete===pairs.length,age=win===null?-1:time-win,
      pulse=reduce?.5:.5+.5*Math.sin(time*4);
    for(const x of [92,270,448])pic("paper",x,40,174,72);
    [[S[0],s.complete+" / "+pairs.length],[S[2],(turn+1)+" / 3"],[S[1],Math.floor(s.filled*100/s.total)+"%"]].forEach(([a,b],i)=>{
      label(a,92+i*178,26,16,137);label(b,92+i*178,51,24,132,"#23543e");
    });
    pic("paper",270,106,524,60);
    if(drag){
      const v=paths[drag.i][0];label(ends[v].text,270,106,33,446,undefined,true,true);
    }else if(review&&until>time){
      label(review[0],155,106,27,186,undefined,true,true);label("↔",270,106,23,35);
      label(review[1],385,106,27,186,undefined,true,true);
    }else{
      const msg=age>=0?S[14]:until>time&&guide?S[12]:all?(bridge>=0&&s.filled===s.total-1&&paths.filter(p=>p.includes(bridge)).length<2?S[23]:S[6]):until>time&&notice?notice:S[7];
      label(msg,270,106,20,457,undefined,false,true);
    }
    g.save();
    if(bad&&!reduce)g.translate(Math.sin(time*92)*Math.max(0,1-(time-bad.t)*3)*5,0);
    for(let v=0;v<n*n;v++){
      if(v===rock){pic("rock",cx(v),cy(v),size*.96);continue}
      if(s.water.has(v)||paths.some(p=>p.includes(v))){
        g.fillStyle="#66442a";g.fillRect(cx(v)-size*.495,cy(v)-size*.495,size*.99,size*.99);
        g.globalAlpha=.2;pic("wet",cx(v),cy(v),size*.98);g.globalAlpha=1;
      }
      else if(all){
        g.globalAlpha=.32+pulse*.32;g.fillStyle="#ffcf48";g.fillRect(cx(v)-size*.45,cy(v)-size*.45,size*.9,size*.9);g.globalAlpha=1;
        pic("drop",cx(v),cy(v),size*(.32+pulse*.12));
      }
    }
    paths.forEach(channel);
    if(bridge>=0){
      const x=cx(bridge),y=cy(bridge);
      pic("bridge",x,y,size);
      for(const horizontal of [false,true]){
        const i=paths.findIndex(p=>{const j=p.indexOf(bridge);return j>0&&(Math.abs(p[j-1]-bridge)===1)===horizontal});
        if(i<0)continue;
        const p=paths[i],j=p.indexOf(bridge),part=p.slice(j-1,j+2);
        g.save();g.beginPath();g.rect(x-size*.5,y-size*.5,size,size);g.clip();
        if(horizontal)line(part,"#3a2215",size*.62);water(part,i,.9);g.restore();
      }
    }
    if(lamp>=0)pic(paths[marked].includes(lamp)?"lamp":"off",cx(lamp),cy(lamp),size*.71);
    ends.forEach(({i,text},v)=>{
      const x=cx(v),y=cy(v),r=size*.45;
      pic("well",x,y,size*.98);
      if(known.has(i)||drag?.i===i){
        g.beginPath();g.roundRect(x-r,y-r,2*r,2*r,size*.16);
        g.lineWidth=size*.075;g.strokeStyle=known.has(i)?colors[i]:"#62deff";g.stroke();
      }
      label(text,x,y,Math.min(35,size*.4),size*.699,"#331c0c",true,true);
      if(i===marked)pic("lamp",x+r*.65,y-r*.79,size*.43);
    });
    for(const e of walls){
      const a=Math.floor(e/64),b=e%64;
      g.save();g.translate((cx(a)+cx(b))/2,(cy(a)+cy(b))/2);
      if(b-a===1)g.rotate(Math.PI/2);
      g.shadowBlur=4;g.shadowColor="#331300";g.shadowOffsetY=2;pic("wall",0,0,size*.99,size*.64);g.restore();
    }
    if(bad){
      const u=(time-bad.t)*2.4;
      if(u>=1)bad=null;
      else{g.globalAlpha=1-u;line(bad.path.slice(0,Math.ceil(bad.path.length*(1-u))+1),"#ef394a",size*.28);g.globalAlpha=1}
    }
    if(guide&&time-guide.t<2.7){
      line(guide.p,"#6c4317",size*.16);line(guide.p,"#ffe678",size*.105);
      for(const v of guide.p)pic("star",cx(v),cy(v)-size*.25,size*(.24+.09*pulse));
    }
    ends.forEach(({i},v)=>{
      if(!known.has(i))return;
      const marks=1+i%5;
      for(let m=0;m<marks;m++)pic(i<5?"seed":"star",cx(v)+(m-(marks-1)/2)*size*.115,cy(v)+size*.373,size*.105);
    });
    if(!reduce)for(const f of splash){
      const u=(time-f.t)*2.5;
      if(u>=1)continue;
      g.globalAlpha=1-u;pic("splash",cx(f.v),cy(f.v)-u*27,size*.58);g.globalAlpha=1;
    }
    if(age>=0){
      for(let v=0;v<n*n;v++){
        const u=reduce?1:clamp((age-(col(v)+row(v))*.052)*4,0,1);
        if(v===rock||u<=0)continue;
        if(!ends[v]&&v!==bridge&&v!==lamp){
          const p=paths.find(a=>a.includes(v));
          if(p)garden(v,p,p.indexOf(v),1+.14*u,"crop"+stage);
        }
      }
    }
    g.restore();
    for(let i=0;i<3;i++){
      const x=94+176*i;pic("paper",x,700,174,70);
      pic(["undo","reset","hint"][i],x-47,700,47);label(S[3+i],x+23,700,19,94);
    }
    if(age>=1.36){
      g.fillStyle="#1a190f91";g.fillRect(0,0,W,H);
      pic("paper",270,386,456,315);pic("ribbon",270,261,485,87);
      label(S[turn===2?15:14],270,261,31,332,"white");
      for(let i=0;i<stars;i++)pic("star",270+(i-(stars-1)/2)*82,349,79);
      label(S[21]+"  "+score,270,422,28,324);
      pic("ribbon",270,493,340,70);label(S[turn===2?17:16],270,493,24,218,"white");
    }
  }
  function on(kind,fn,el=c){el.addEventListener(kind,fn,{signal:ev.signal})}
  function point(e){
    const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
    return {x,y,id:x<X||x>=X+span||y<Y||y>=Y+span?-1:Math.floor((x-X)/size)+n*Math.floor((y-Y)/size)};
  }
  // Subdivide every pointer sample. A wall or occupied end stops the stroke.
  function follow(e){
    if(!drag||drag.pointer!==e.pointerId||paused)return;
    const a=drag.x,b=drag.y,{x,y}=point(e),dx=x-a,dy=y-b;
    drag.x=x;drag.y=y;
    const steps=Math.max(1,Math.ceil(8*Math.max(Math.abs(dx),Math.abs(dy))/size));
    for(let j=1;j<=steps&&drag;j++){
      const u=Math.floor((a+dx*j/steps-X)/size),v=Math.floor((b+dy*j/steps-Y)/size);
      if(u<0||v<0||u>=n||v>=n)continue;
      const id=v*n+u,from=paths[drag.i].at(-1);
      if(id===from)continue;
      if(!adjacent(from,id)){
        if(Math.abs(u-col(from))!==1||Math.abs(v-row(from))!==1)continue;
        const h=from+u-col(from),z=v*n+col(from);
        const mid=[h,z].find(m=>!ends[m]&&m!==rock&&!walls.has(edge(from,m))&&!walls.has(edge(m,id)));
        if(mid==null||!advance(mid))continue;
      }
      advance(id);
    }
  }
  on("pointerdown",e=>{
    if(dead||paused||!paths||error||drag||e.button!==0)return;
    if(!opts.sound&&window.AudioContext){
      audio ||= new AudioContext();if(audio.state==="suspended")audio.resume();
    }
    const {x,y,id}=point(e);
    if(win!==null){
      if(time-win<1.36||Math.abs(y-493)>39||Math.abs(x-270)>173)return;
      if(turn===2){
        if(!done)return;
        done=false;turn=score=wrong=hints=clean=0;prev=null;raf=requestAnimationFrame(loop);
      }else turn++;
      setup();return;
    }
    if(y>661){action(clamp(Math.floor(x/180),0,2));return}
    if(id>=0&&begin(id,e.pointerId,x,y))c.setPointerCapture(e.pointerId);
  });
  on("pointermove",e=>{
    if(!drag)return;
    for(const a of e.getCoalescedEvents?.()||[])follow(a);
    follow(e);
  });
  on("pointerup",e=>{if(drag?.pointer===e.pointerId){follow(e);release()}});
  for(const name of ["lostpointercapture","pointercancel"])on(name,e=>{if(e.pointerId===drag?.pointer)release()});
  function resize(){
    c.width=Math.max(1,Math.round(c.clientWidth*window.devicePixelRatio));ratio=c.width/W;
    c.height=Math.round(H*ratio);cached=false;paint();
  }
  function loop(ms){
    if(dead||paused||done)return;
    time+=Math.min(.09,(ms-(prev??ms))/1000);prev=ms;
    while(splash.length&&time-splash[0].t>.42)splash.shift();
    paint();
    if(win!==null&&turn===2&&time-win>=1.36){
      done=true;sound("over");opts.onGameOver?.({win:true,stars,score,boards:3,perfect:clean});return;
    }
    raf=requestAnimationFrame(loop);
  }
  const observer=new ResizeObserver(resize);observer.observe(c);on("resize",resize,window);resize();
  for(const name of names){
    const a=art[name]=new Image();
    a.onload=()=>{if(dead)return;if(++loaded===names.length){setup();if(!paused)raf=requestAnimationFrame(loop)}paint()};
    a.onerror=()=>{error=S[19];paint()};
    a.src=(name.startsWith("land")?(opts.worldBase??"img/world/"):(opts.assetBase??"img/flow/")).replace(/\/?$/,"/")+name+".webp";
  }
  return {
    pause(){if(dead||paused)return;paused=true;release();cancelAnimationFrame(raf);audio?.suspend()},
    resume(){if(!paused||dead)return;paused=false;prev=null;audio?.resume();if(paths&&!done)raf=requestAnimationFrame(loop)},
    destroy(){if(dead)return;dead=true;ev.abort();cancelAnimationFrame(raf);observer.disconnect();audio?.close();for(const a of Object.values(art))a.onload=a.onerror=null;c.remove()}
  };
}
