# Money Quest — international routes: terrain for every station pair

Each row is one leg between two stations. "Terrain" lists what the scene shows along that leg, with km measured from the leg's first station. SEA BRIDGE and UNDERSEA TUNNEL are the only water stretches; everything else is land. The game builds each line's scenery from exactly this list, and the last column checks it against the route line drawn on the map (land or sea, sampled every 2 km).

**Check result:** 1348 of 1355 legs match the map (no stretch of 4 km or more where map and scene disagree; a boundary can sit 1–3 km off where the line grazes the shore).

## W01 · Euro-Atlantic (17,000 km, 35 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Surat | 293 | city 0–14 · plains 14–39 · SEA BRIDGE 39–41 · plains 41–288 · city 288–293 | ✓ matches |
| 2 | Surat → Vadodara / Ahmedabad | 155 | city 0–7 · plains 7–141 · city 141–155 | ✓ matches |
| 3 | Vadodara / Ahmedabad → Udaipur / Ajmer | 325 | city 0–15 · hills 15–195 · desert 195–320 · city 320–325 | ✓ matches |
| 4 | Udaipur / Ajmer → Jaipur | 391 | city 0–7 · desert 7–377 · city 377–391 | ✓ matches |
| 5 | Jaipur → New Delhi | 277 | city 0–14 · plains 14–263 · city 263–277 | ✓ matches |
| 6 | New Delhi → Amritsar / Ludhiana | 477 | city 0–14 · Punjab farmland 14–472 · city 472–477 | ✓ matches |
| 7 | Amritsar / Ludhiana → Lahore | 60 | city 0–7 · Punjab farmland 7–46 · city 46–60 | ✓ matches |
| 8 | Lahore → Islamabad / Rawalpindi | 333 | city 0–15 · plateau 15–320 · city 320–333 | ✓ matches |
| 9 | Islamabad / Rawalpindi → Multan / Bahawalpur | 492 | city 0–14 · Punjab farmland 14–487 · city 487–492 | ✓ matches |
| 10 | Multan / Bahawalpur → Quetta | 611 | city 0–6 · mountains 6–605 · city 605–611 | ✓ matches |
| 11 | Quetta → Zahedan | 744 | city 0–7 · plateau 7–739 · city 739–744 | ✓ matches |
| 12 | Zahedan → Tehran | 1,402 | city 0–7 · plateau 7–1390 · city 1390–1402 | ✓ matches |
| 13 | Tehran → Bandar Abbas | 1,403 | city 0–16 · plateau 16–631 · mountains 631–1403 | ✓ matches |
| 14 | Bandar Abbas → Dubai / Abu Dhabi | 275 | mountains 0–7 · UNDERSEA TUNNEL 7–268 · city 268–275 | ✓ matches |
| 15 | Dubai / Abu Dhabi → Doha | 420 | city 0–14 · Gulf desert coast 14–94 · SEA BRIDGE 94–99 · Gulf desert coast 99–262 · SEA BRIDGE 262–292 · Gulf desert coast 292–361 · SEA BRIDGE 361–363 · Gulf desert coast 363–406 · city 406–420 | ✓ matches |
| 16 | Doha → Kuwait City | 676 | city 0–14 · Gulf desert coast 14–78 · SEA BRIDGE 78–94 · Gulf desert coast 94–663 · city 663–676 | ✓ matches |
| 17 | Kuwait City → Baghdad / Basra | 657 | city 0–15 · river valley 15–32 · SEA BRIDGE 32–37 · river valley 37–643 · city 643–657 | ✓ matches |
| 18 | Baghdad / Basra → Mosul / Erbil | 429 | city 0–14 · river valley 14–258 · plateau 258–424 · city 424–429 | ✓ matches |
| 19 | Mosul / Erbil → Diyarbakır / Gaziantep | 434 | city 0–6 · mountains 6–428 · city 428–434 | ✓ matches |
| 20 | Diyarbakır / Gaziantep → Ankara | 846 | city 0–7 · plateau 7–834 · city 834–846 | ✓ matches |
| 21 | Ankara → Istanbul | 426 | city 0–17 · plateau 17–395 · European countryside 395–412 · SEA BRIDGE 412–426 | ✓ matches |
| 22 | Istanbul → Sofia | 630 | SEA BRIDGE 0–3 · European countryside 3–378 · alpine 378–618 · city 618–630 | ✓ matches |
| 23 | Sofia → Belgrade | 408 | city 0–15 · alpine 15–164 · European countryside 164–396 · city 396–408 | ✓ matches |
| 24 | Belgrade → Budapest | 378 | city 0–14 · European countryside 14–364 · city 364–378 | ✓ matches |
| 25 | Budapest → Vienna | 253 | city 0–14 · European countryside 14–239 · city 239–253 | ✓ matches |
| 26 | Vienna → Munich | 480 | city 0–16 · alpine 16–467 · city 467–480 | ✓ matches |
| 27 | Munich → Frankfurt / Stuttgart | 358 | city 0–14 · European countryside 14–353 · city 353–358 | ✓ matches |
| 28 | Frankfurt / Stuttgart → Berlin | 500 | city 0–7 · European countryside 7–486 · city 486–500 | ✓ matches |
| 29 | Berlin → Cologne / Brussels | 563 | city 0–14 · European countryside 14–549 · city 549–563 | ✓ matches |
| 30 | Cologne / Brussels → Paris | 475 | city 0–14 · European countryside 14–461 · city 461–475 | ✓ matches |
| 31 | Paris → London | 400 | city 0–14 · European countryside 14–181 · UNDERSEA TUNNEL 181–300 · European countryside 300–386 · city 386–400 | ✓ matches |
| 32 | London → Birmingham / Manchester | 192 | city 0–14 · European countryside 14–187 · city 187–192 | ✓ matches |
| 33 | Birmingham / Manchester → Glasgow / Edinburgh | 546 | city 0–8 · alpine 8–546 | ✓ matches |
| 34 | Glasgow / Edinburgh → Belfast / Dublin | 204 | European countryside 0–56 · UNDERSEA TUNNEL 56–197 · city 197–204 | ✓ matches |
| 35 | Belfast / Dublin → Dunmore Head | 487 | city 0–17 · European countryside 17–382 · SEA BRIDGE 382–386 · European countryside 386–436 · SEA BRIDGE 436–441 · European countryside 441–475 · city 475–487 | ✓ matches |

## W02 · Afro-Cape (24,905 km, 38 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Surat | 293 | city 0–14 · plains 14–39 · SEA BRIDGE 39–41 · plains 41–288 · city 288–293 | ✓ matches |
| 2 | Surat → Vadodara / Ahmedabad | 155 | city 0–7 · plains 7–141 · city 141–155 | ✓ matches |
| 3 | Vadodara / Ahmedabad → Udaipur / Ajmer | 325 | city 0–15 · hills 15–195 · desert 195–320 · city 320–325 | ✓ matches |
| 4 | Udaipur / Ajmer → Jaipur | 391 | city 0–7 · desert 7–377 · city 377–391 | ✓ matches |
| 5 | Jaipur → New Delhi | 277 | city 0–14 · plains 14–263 · city 263–277 | ✓ matches |
| 6 | New Delhi → Amritsar / Ludhiana | 477 | city 0–14 · Punjab farmland 14–472 · city 472–477 | ✓ matches |
| 7 | Amritsar / Ludhiana → Lahore | 60 | city 0–7 · Punjab farmland 7–46 · city 46–60 | ✓ matches |
| 8 | Lahore → Islamabad / Rawalpindi | 333 | city 0–15 · plateau 15–320 · city 320–333 | ✓ matches |
| 9 | Islamabad / Rawalpindi → Multan / Bahawalpur | 492 | city 0–14 · Punjab farmland 14–487 · city 487–492 | ✓ matches |
| 10 | Multan / Bahawalpur → Quetta | 611 | city 0–6 · mountains 6–605 · city 605–611 | ✓ matches |
| 11 | Quetta → Zahedan | 744 | city 0–7 · plateau 7–739 · city 739–744 | ✓ matches |
| 12 | Zahedan → Tehran | 1,402 | city 0–7 · plateau 7–1390 · city 1390–1402 | ✓ matches |
| 13 | Tehran → Bandar Abbas | 1,403 | city 0–16 · plateau 16–631 · mountains 631–1403 | ✓ matches |
| 14 | Bandar Abbas → Dubai / Abu Dhabi | 275 | mountains 0–7 · UNDERSEA TUNNEL 7–268 · city 268–275 | ✓ matches |
| 15 | Dubai / Abu Dhabi → Doha | 420 | city 0–14 · Gulf desert coast 14–94 · SEA BRIDGE 94–99 · Gulf desert coast 99–262 · SEA BRIDGE 262–292 · Gulf desert coast 292–361 · SEA BRIDGE 361–363 · Gulf desert coast 363–406 · city 406–420 | ✓ matches |
| 16 | Doha → Kuwait City | 676 | city 0–14 · Gulf desert coast 14–78 · SEA BRIDGE 78–94 · Gulf desert coast 94–663 · city 663–676 | ✓ matches |
| 17 | Kuwait City → Riyadh | 632 | city 0–14 · sand dunes 14–618 · city 618–632 | ✓ matches |
| 18 | Riyadh → Jeddah / Makkah | 1,081 | city 0–15 · sand dunes 15–595 · mountains 595–1068 · city 1068–1081 | ✓ matches |
| 19 | Jeddah / Makkah → Amman / Aqaba | 1,531 | city 0–15 · sand dunes 15–919 · mountains 919–1518 · city 1518–1531 | ✓ matches |
| 20 | Amman / Aqaba → Jerusalem / Tel Aviv | 90 | city 0–15 · mountains 15–38 · Mediterranean 38–78 · city 78–90 | ✓ matches |
| 21 | Jerusalem / Tel Aviv → Cairo | 501 | city 0–14 · sand dunes 14–377 · river valley 377–487 · city 487–501 | ✓ matches |
| 22 | Cairo → Luxor / Aswan | 593 | city 0–14 · river valley 14–588 · city 588–593 | ✓ matches |
| 23 | Luxor / Aswan → Khartoum | 1,337 | city 0–7 · sand dunes 7–1323 · city 1323–1337 | ✓ matches |
| 24 | Khartoum → Juba | 1,487 | city 0–15 · tropical forest 15–1475 · city 1475–1487 | ✓ matches |
| 25 | Juba → Kampala / Entebbe | 605 | city 0–14 · savanna 14–591 · city 591–605 | ✓ matches |
| 26 | Kampala / Entebbe → Nairobi | 707 | city 0–14 · mountains 14–693 · city 693–707 | ✓ matches |
| 27 | Nairobi → Mombasa | 520 | city 0–14 · savanna 14–515 · city 515–520 | ✓ matches |
| 28 | Mombasa → Dodoma | 583 | city 0–7 · savanna 7–569 · city 569–583 | ✓ matches |
| 29 | Dodoma → Dar es Salaam | 472 | city 0–15 · savanna 15–237 · tropical forest 237–460 · city 460–472 | ✓ matches |
| 30 | Dar es Salaam → Mbeya | 946 | city 0–14 · mountains 14–940 · city 940–946 | ✓ matches |
| 31 | Mbeya → Lusaka | 1,075 | city 0–7 · savanna 7–1061 · city 1061–1075 | ✓ matches |
| 32 | Lusaka → Harare | 470 | city 0–14 · savanna 14–456 · city 456–470 | ✓ matches |
| 33 | Harare → Gaborone | 1,090 | city 0–14 · Kalahari 14–1076 · city 1076–1090 | ✓ matches |
| 34 | Gaborone → Pretoria / Johannesburg | 307 | city 0–14 · Kalahari 14–124 · savanna 124–293 · city 293–307 | ✓ matches |
| 35 | Pretoria / Johannesburg → Durban | 749 | city 0–14 · mountains 14–735 · city 735–749 | ✓ matches |
| 36 | Durban → East London / Gqeberha | 542 | city 0–14 · savanna 14–537 · city 537–542 | ✓ matches |
| 37 | East London / Gqeberha → Cape Town | 1,045 | city 0–7 · savanna 7–524 · Mediterranean 524–1031 · city 1031–1045 | ✓ matches |
| 38 | Cape Town → Cape Agulhas | 208 | city 0–14 · Mediterranean 14–194 · city 194–208 | ✓ matches |

## W03 · Indo-Pacific (17,406 km, 27 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Pune | 152 | city 0–17 · hills 17–139 · city 139–152 | ✓ matches |
| 2 | Pune → Nagpur | 732 | city 0–14 · Deccan 14–718 · city 718–732 | ✓ matches |
| 3 | Nagpur → Raipur / Bilaspur | 322 | city 0–15 · East Asian farmland 15–317 · city 317–322 | ✓ matches |
| 4 | Raipur / Bilaspur → Kolkata | 865 | city 0–7 · East Asian farmland 7–853 · city 853–865 | ✓ matches |
| 5 | Kolkata → Guwahati | 640 | city 0–15 · East Asian farmland 15–628 · city 628–640 | ✓ matches |
| 6 | Guwahati → Imphal / Dimapur | 345 | city 0–16 · hills 16–340 · city 340–345 | ✓ matches |
| 7 | Imphal / Dimapur → Mandalay | 469 | city 0–7 · tropical forest 7–235 · rice paddies 235–457 · city 457–469 | ✓ matches |
| 8 | Mandalay → Naypyidaw | 289 | city 0–14 · rice paddies 14–275 · city 275–289 | ✓ matches |
| 9 | Naypyidaw → Yangon | 379 | city 0–14 · rice paddies 14–365 · city 365–379 | ✓ matches |
| 10 | Yangon → Bangkok | 692 | city 0–15 · tropical forest 15–209 · rice paddies 209–679 · city 679–692 | ✓ matches |
| 11 | Bangkok → Kuala Lumpur | 1,485 | city 0–16 · tropical forest 16–1471 · city 1471–1485 | ✓ matches |
| 12 | Kuala Lumpur → Singapore | 375 | city 0–15 · tropical forest 15–363 · city 363–375 | ✓ matches |
| 13 | Singapore → Ho Chi Minh City | 1,296 | city 0–14 · rice paddies 14–91 · UNDERSEA TUNNEL 91–1136 · rice paddies 1136–1172 · SEA BRIDGE 1172–1186 · rice paddies 1186–1282 · city 1282–1296 | ✓ matches |
| 14 | Ho Chi Minh City → Da Nang / Huế | 714 | city 0–14 · rice paddies 14–709 · city 709–714 | ✓ matches |
| 15 | Da Nang / Huế → Hanoi | 716 | city 0–6 · rice paddies 6–283 · SEA BRIDGE 283–289 · rice paddies 289–465 · SEA BRIDGE 465–467 · rice paddies 467–703 · city 703–716 | ✓ matches |
| 16 | Hanoi → Nanning / Guangzhou | 417 | city 0–15 · rice paddies 15–209 · mountains 209–412 · city 412–417 | ✓ matches |
| 17 | Nanning / Guangzhou → Hong Kong / Shenzhen | 712 | city 0–7 · rice paddies 7–596 · SEA BRIDGE 596–604 · rice paddies 604–699 · city 699–712 | ✓ matches |
| 18 | Hong Kong / Shenzhen → Shanghai | 1,448 | city 0–14 · rice paddies 14–1434 · city 1434–1448 | ✓ matches |
| 19 | Shanghai → Beijing | 1,259 | city 0–14 · rice paddies 14–138 · SEA BRIDGE 138–140 · rice paddies 140–1245 · city 1245–1259 | ✓ matches |
| 20 | Beijing → Shenyang / Dalian | 741 | city 0–14 · rice paddies 14–736 · city 736–741 | ✓ matches |
| 21 | Shenyang / Dalian → Pyongyang / Seoul | 462 | city 0–8 · alpine 8–232 · rice paddies 232–449 · city 449–462 | ✓ matches |
| 22 | Pyongyang / Seoul → Busan | 614 | city 0–14 · rice paddies 14–614 | ✓ matches |
| 23 | Busan → Fukuoka / Kitakyushu | 235 | rice paddies 0–6 · UNDERSEA TUNNEL 6–226 · city 226–235 | ✓ matches |
| 24 | Fukuoka / Kitakyushu → Osaka / Kyoto / Nagoya | 573 | city 0–14 · rice paddies 14–71 · UNDERSEA TUNNEL 71–157 · rice paddies 157–217 · SEA BRIDGE 217–237 · rice paddies 237–560 · city 560–573 | ✓ matches |
| 25 | Osaka / Kyoto / Nagoya → Tokyo | 467 | city 0–14 · rice paddies 14–143 · SEA BRIDGE 143–160 · rice paddies 160–453 · city 453–467 | ✓ matches |
| 26 | Tokyo → Sendai | 388 | city 0–15 · alpine 15–194 · taiga forest 194–383 · city 383–388 | ✓ matches |
| 27 | Sendai → Sapporo | 619 | city 0–7 · taiga forest 7–403 · UNDERSEA TUNNEL 403–552 · taiga forest 552–605 · city 605–619 | ✓ matches |

## W04 · Pan-American and Antarctic (53,481 km, 40 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Pune | 152 | city 0–17 · hills 17–139 · city 139–152 | ✓ matches |
| 2 | Pune → Nagpur | 732 | city 0–14 · Deccan 14–718 · city 718–732 | ✓ matches |
| 3 | Nagpur → Prayagraj / Varanasi | 654 | city 0–14 · plains 14–640 · city 640–654 | ✓ matches |
| 4 | Prayagraj / Varanasi → Gorakhpur | 249 | city 0–14 · plains 14–244 · city 244–249 | ✓ matches |
| 5 | Gorakhpur → Kathmandu | 309 | city 0–6 · mountains 6–295 · city 295–309 | ✓ matches |
| 6 | Kathmandu → Lhasa | 807 | city 0–16 · mountains 16–405 · plateau 405–794 · city 794–807 | ✓ matches |
| 7 | Lhasa → Golmud | 1,034 | city 0–15 · plateau 15–1029 · city 1029–1034 | ✓ matches |
| 8 | Golmud → Xining / Lanzhou | 752 | city 0–7 · plateau 7–452 · steppe 452–740 · city 740–752 | ✓ matches |
| 9 | Xining / Lanzhou → Beijing | 1,564 | city 0–14 · rice paddies 14–1550 · city 1550–1564 | ✓ matches |
| 10 | Beijing → Harbin | 1,243 | city 0–14 · steppe 14–1229 · city 1229–1243 | ✓ matches |
| 11 | Harbin → Yakutsk | 2,143 | city 0–14 · taiga forest 14–2129 · city 2129–2143 | ✓ matches |
| 12 | Yakutsk → Magadan | 1,535 | city 0–16 · taiga forest 16–616 · mountains 616–1530 · city 1530–1535 | ✓ matches |
| 13 | Magadan → Nome | 2,687 | city 0–7 · taiga forest 7–1686 · SEA BRIDGE 1686–1688 · taiga forest 1688–1832 · SEA BRIDGE 1832–1863 · taiga forest 1863–2080 · SEA BRIDGE 2080–2082 · taiga forest 2082–2275 · SEA BRIDGE 2275–2277 · taiga forest 2277–2674 · city 2674–2687 | ✓ matches |
| 14 | Nome → Anchorage | 1,115 | city 0–16 · taiga forest 16–241 · SEA BRIDGE 241–243 · taiga forest 243–559 · mountains 559–1102 · city 1102–1115 | ✓ matches |
| 15 | Anchorage → Whitehorse | 1,015 | city 0–15 · taiga forest 15–610 · mountains 610–1010 · city 1010–1015 | ✓ matches |
| 16 | Whitehorse → Vancouver / Surrey | 2,039 | city 0–6 · mountains 6–1227 · alpine 1227–1889 · SEA BRIDGE 1889–1892 · alpine 1892–1997 · SEA BRIDGE 1997–2008 · alpine 2008–2018 · SEA BRIDGE 2018–2036 · city 2036–2039 | ✓ matches |
| 17 | Vancouver / Surrey → Seattle / Portland | 263 | city 0–14 · alpine 14–249 · city 249–263 | ✓ matches |
| 18 | Seattle / Portland → San Francisco Bay / San Jose | 1,396 | city 0–15 · alpine 15–558 · prairie 558–1323 · SEA BRIDGE 1323–1338 · prairie 1338–1386 · city 1386–1396 | ✓ matches |
| 19 | San Francisco Bay / San Jose → Los Angeles | 656 | city 0–15 · mountains 15–232 · Mediterranean 232–644 · city 644–656 | ✓ matches |
| 20 | Los Angeles → Phoenix / Tucson | 678 | city 0–14 · mesa 14–673 · city 673–678 | ✓ matches |
| 21 | Phoenix / Tucson → Dallas / Fort Worth | 1,679 | city 0–7 · prairie 7–1665 · city 1665–1679 | ✓ matches |
| 22 | Dallas / Fort Worth → Houston | 427 | city 0–14 · prairie 14–413 · city 413–427 | ✓ matches |
| 23 | Houston → New Orleans / Atlanta | 604 | city 0–14 · prairie 14–176 · SEA BRIDGE 176–178 · prairie 178–599 · city 599–604 | ✓ matches |
| 24 | New Orleans / Atlanta → Washington DC / Baltimore | 1,833 | city 0–7 · prairie 7–35 · SEA BRIDGE 35–50 · prairie 50–1819 · city 1819–1833 | ✓ matches |
| 25 | Washington DC / Baltimore → New York / Edison | 386 | city 0–14 · prairie 14–372 · SEA BRIDGE 372–384 · city 384–386 | ✓ matches |
| 26 | New York / Edison → Mexico City | 4,185 | city 0–14 · SEA BRIDGE 14–16 · prairie 16–44 · SEA BRIDGE 44–53 · prairie 53–59 · SEA BRIDGE 59–64 · prairie 64–2894 · SEA BRIDGE 2894–2896 · prairie 2896–2931 · mountains 2931–4173 · city 4173–4185 | ✓ matches |
| 27 | Mexico City → Guadalajara / Puebla | 577 | city 0–15 · plateau 15–572 · city 572–577 | ✓ matches |
| 28 | Guadalajara / Puebla → Guatemala City / San Salvador | 2,122 | city 0–6 · mountains 6–2108 · city 2108–2122 | ✓ matches |
| 29 | Guatemala City / San Salvador → Panama City | 1,688 | city 0–14 · tropical forest 14–1674 · city 1674–1688 | ✓ matches |
| 30 | Panama City → Medellín / Bogotá | 703 | city 0–15 · tropical forest 15–355 · mountains 355–690 · city 690–703 | ✓ matches |
| 31 | Medellín / Bogotá → Quito | 1,096 | city 0–14 · mountains 14–1082 · city 1082–1096 | ✓ matches |
| 32 | Quito → Lima | 1,714 | city 0–15 · mountains 15–858 · sand dunes 858–1701 · city 1701–1714 | ✓ matches |
| 33 | Lima → La Paz / El Alto | 1,509 | city 0–14 · mountains 14–1495 · city 1495–1509 | ✓ matches |
| 34 | La Paz / El Alto → Santiago | 2,412 | city 0–15 · sand dunes 15–1448 · mountains 1448–2399 · city 2399–2412 | ✓ matches |
| 35 | Santiago → Buenos Aires | 1,344 | city 0–14 · prairie 14–1330 · city 1330–1344 | ✓ matches |
| 36 | Buenos Aires → Bahía Blanca | 678 | city 0–14 · steppe 14–673 · city 673–678 | ✓ matches |
| 37 | Bahía Blanca → Ushuaia | 2,270 | city 0–12 · steppe 12–1589 · alpine 1589–1629 · SEA BRIDGE 1629–1631 · alpine 1631–1949 · SEA BRIDGE 1949–1960 · alpine 1960–2270 | ✓ matches |
| 38 | Ushuaia → Esperanza (South Shetland) | 1,206 | alpine 0–2 · UNDERSEA TUNNEL 2–27 · polar ice 27–59 · UNDERSEA TUNNEL 59–1185 · polar ice 1185–1200 · city 1200–1206 | ✓ matches |
| 39 | Esperanza (South Shetland) → South Pole logistics node | 3,395 | city 0–9 · polar ice 9–314 · SEA BRIDGE 314–322 · polar ice 322–354 · SEA BRIDGE 354–368 · polar ice 368–1760 · UNDERSEA TUNNEL 1760–1997 · polar ice 1997–2155 · UNDERSEA TUNNEL 2155–2315 · polar ice 2315–3382 · city 3382–3395 | ✓ matches |
| 40 | South Pole logistics node → Bharati Research Station | 2,630 | city 0–14 · polar ice 14–2616 · city 2616–2630 | ✓ matches |

## W05 · Trans-Tasman (19,796 km, 28 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Pune | 152 | city 0–17 · hills 17–139 · city 139–152 | ✓ matches |
| 2 | Pune → Nagpur | 732 | city 0–14 · Deccan 14–718 · city 718–732 | ✓ matches |
| 3 | Nagpur → Raipur / Bilaspur | 322 | city 0–15 · East Asian farmland 15–317 · city 317–322 | ✓ matches |
| 4 | Raipur / Bilaspur → Kolkata | 865 | city 0–7 · East Asian farmland 7–853 · city 853–865 | ✓ matches |
| 5 | Kolkata → Guwahati | 640 | city 0–15 · East Asian farmland 15–628 · city 628–640 | ✓ matches |
| 6 | Guwahati → Imphal / Dimapur | 345 | city 0–16 · hills 16–340 · city 340–345 | ✓ matches |
| 7 | Imphal / Dimapur → Mandalay | 469 | city 0–7 · tropical forest 7–235 · rice paddies 235–457 · city 457–469 | ✓ matches |
| 8 | Mandalay → Naypyidaw | 289 | city 0–14 · rice paddies 14–275 · city 275–289 | ✓ matches |
| 9 | Naypyidaw → Yangon | 379 | city 0–14 · rice paddies 14–365 · city 365–379 | ✓ matches |
| 10 | Yangon → Bangkok | 692 | city 0–15 · tropical forest 15–209 · rice paddies 209–679 · city 679–692 | ✓ matches |
| 11 | Bangkok → Kuala Lumpur | 1,485 | city 0–16 · tropical forest 16–1471 · city 1471–1485 | ✓ matches |
| 12 | Kuala Lumpur → Singapore | 375 | city 0–15 · tropical forest 15–375 | ✓ matches |
| 13 | Singapore → Jakarta | 1,113 | tropical forest 0–5 · UNDERSEA TUNNEL 5–506 · tropical forest 506–513 · SEA BRIDGE 513–561 · tropical forest 561–779 · UNDERSEA TUNNEL 779–1096 · tropical forest 1096–1113 | ✓ matches |
| 14 | Jakarta → Surabaya / Denpasar | 762 | rice paddies 0–245 · SEA BRIDGE 245–247 · rice paddies 247–762 | ✓ matches |
| 15 | Surabaya / Denpasar → Kupang / Dili | 1,453 | tropical forest 0–27 · SEA BRIDGE 27–38 · tropical forest 38–261 · UNDERSEA TUNNEL 261–268 · SEA BRIDGE 268–336 · tropical forest 336–420 · SEA BRIDGE 420–477 · tropical forest 477–552 · SEA BRIDGE 552–575 · tropical forest 575–728 · UNDERSEA TUNNEL 728–969 · tropical forest 969–979 · UNDERSEA TUNNEL 979–1451 · city 1451–1453 | ✓ matches |
| 16 | Kupang / Dili → Darwin | 965 | city 0–14 · tropical forest 14–47 · UNDERSEA TUNNEL 47–965 | ✓ matches |
| 17 | Darwin → Katherine / Tennant Creek | 320 | city 0–14 · outback 14–315 · city 315–320 | ✓ matches |
| 18 | Katherine / Tennant Creek → Alice Springs | 1,228 | city 0–7 · outback 7–1214 · city 1214–1228 | ✓ matches |
| 19 | Alice Springs → Adelaide | 1,568 | city 0–14 · outback 14–941 · prairie 941–1554 · city 1554–1568 | ✓ matches |
| 20 | Adelaide → Melbourne | 771 | city 0–14 · prairie 14–757 · city 757–771 | ✓ matches |
| 21 | Melbourne → Canberra | 630 | city 0–16 · alpine 16–617 · city 617–630 | ✓ matches |
| 22 | Canberra → Sydney | 333 | city 0–16 · alpine 16–333 | ✓ matches |
| 23 | Sydney → Auckland | 2,242 | alpine 0–10 · UNDERSEA TUNNEL 10–2211 · alpine 2211–2242 | ✓ matches |
| 24 | Auckland → Hamilton / Rotorua / Taupō | 154 | alpine 0–36 · SEA BRIDGE 36–40 · alpine 40–151 · city 151–154 | ✓ matches |
| 25 | Hamilton / Rotorua / Taupō → Wellington | 529 | city 0–8 · alpine 8–529 | ✓ matches |
| 26 | Wellington → Christchurch | 357 | European countryside 0–8 · SEA BRIDGE 8–10 · UNDERSEA TUNNEL 10–22 · SEA BRIDGE 22–44 · European countryside 44–323 · SEA BRIDGE 323–325 · European countryside 325–346 · SEA BRIDGE 346–348 · city 348–357 | ✓ matches |
| 27 | Christchurch → Dunedin | 419 | city 0–15 · alpine 15–58 · SEA BRIDGE 58–68 · alpine 68–414 · city 414–419 | ✓ matches |
| 28 | Dunedin → Invercargill / Bluff | 207 | city 0–7 · European countryside 7–193 · city 193–207 | ✓ matches |

## W06 · Silk Road (9,873 km, 18 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Surat | 293 | city 0–14 · plains 14–39 · SEA BRIDGE 39–41 · plains 41–288 · city 288–293 | ✓ matches |
| 2 | Surat → Vadodara / Ahmedabad | 155 | city 0–7 · plains 7–141 · city 141–155 | ✓ matches |
| 3 | Vadodara / Ahmedabad → Udaipur / Ajmer | 325 | city 0–15 · hills 15–195 · desert 195–320 · city 320–325 | ✓ matches |
| 4 | Udaipur / Ajmer → Jaipur | 391 | city 0–7 · desert 7–377 · city 377–391 | ✓ matches |
| 5 | Jaipur → New Delhi | 277 | city 0–14 · plains 14–263 · city 263–277 | ✓ matches |
| 6 | New Delhi → Amritsar / Ludhiana | 477 | city 0–14 · Punjab farmland 14–472 · city 472–477 | ✓ matches |
| 7 | Amritsar / Ludhiana → Lahore | 60 | city 0–7 · Punjab farmland 7–46 · city 46–60 | ✓ matches |
| 8 | Lahore → Islamabad | 333 | city 0–15 · plateau 15–320 · city 320–333 | ✓ matches |
| 9 | Islamabad → Kabul | 513 | city 0–14 · mountains 14–499 · city 499–513 | ✓ matches |
| 10 | Kabul → Dushanbe | 625 | city 0–14 · mountains 14–611 · city 611–625 | ✓ matches |
| 11 | Dushanbe → Tashkent | 383 | city 0–15 · mountains 15–117 · steppe 117–371 · city 371–383 | ✓ matches |
| 12 | Tashkent → Bishkek / Almaty | 592 | city 0–15 · alpine 15–239 · steppe 239–580 · city 580–592 | ✓ matches |
| 13 | Bishkek / Almaty → Astana | 1,125 | city 0–14 · steppe 14–1111 · city 1111–1125 | ✓ matches |
| 14 | Astana → Yekaterinburg / Chelyabinsk | 1,116 | city 0–14 · steppe 14–558 · taiga forest 558–1102 · city 1102–1116 | ✓ matches |
| 15 | Yekaterinburg / Chelyabinsk → Moscow | 1,672 | city 0–14 · taiga forest 14–1658 · city 1658–1672 | ✓ matches |
| 16 | Moscow → St. Petersburg | 746 | city 0–14 · taiga forest 14–732 · city 732–746 | ✓ matches |
| 17 | St. Petersburg → Helsinki | 342 | city 0–15 · taiga forest 15–244 · SEA BRIDGE 244–246 · taiga forest 246–342 | ✓ matches |
| 18 | Helsinki → Stockholm | 448 | taiga forest 0–113 · SEA BRIDGE 113–179 · UNDERSEA TUNNEL 179–419 · taiga forest 419–434 · city 434–448 | ✓ matches |

## W07 · West African Atlantic (29,317 km, 34 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Surat | 293 | city 0–14 · plains 14–39 · SEA BRIDGE 39–41 · plains 41–288 · city 288–293 | ✓ matches |
| 2 | Surat → Vadodara / Ahmedabad | 155 | city 0–7 · plains 7–141 · city 141–155 | ✓ matches |
| 3 | Vadodara / Ahmedabad → Udaipur / Ajmer | 325 | city 0–15 · hills 15–195 · desert 195–320 · city 320–325 | ✓ matches |
| 4 | Udaipur / Ajmer → Jaipur | 391 | city 0–7 · desert 7–377 · city 377–391 | ✓ matches |
| 5 | Jaipur → New Delhi | 277 | city 0–14 · plains 14–263 · city 263–277 | ✓ matches |
| 6 | New Delhi → Amritsar / Ludhiana | 477 | city 0–14 · Punjab farmland 14–472 · city 472–477 | ✓ matches |
| 7 | Amritsar / Ludhiana → Lahore | 60 | city 0–7 · Punjab farmland 7–46 · city 46–60 | ✓ matches |
| 8 | Lahore → Islamabad / Rawalpindi | 333 | city 0–15 · plateau 15–320 · city 320–333 | ✓ matches |
| 9 | Islamabad / Rawalpindi → Multan / Bahawalpur | 492 | city 0–14 · Punjab farmland 14–487 · city 487–492 | ✓ matches |
| 10 | Multan / Bahawalpur → Quetta | 611 | city 0–6 · mountains 6–605 · city 605–611 | ✓ matches |
| 11 | Quetta → Zahedan | 744 | city 0–7 · plateau 7–739 · city 739–744 | ✓ matches |
| 12 | Zahedan → Tehran | 1,402 | city 0–7 · plateau 7–1390 · city 1390–1402 | ✓ matches |
| 13 | Tehran → Bandar Abbas | 1,403 | city 0–16 · plateau 16–631 · mountains 631–1403 | ✓ matches |
| 14 | Bandar Abbas → Dubai / Abu Dhabi | 275 | mountains 0–7 · UNDERSEA TUNNEL 7–268 · city 268–275 | ✓ matches |
| 15 | Dubai / Abu Dhabi → Doha | 420 | city 0–14 · Gulf desert coast 14–94 · SEA BRIDGE 94–99 · Gulf desert coast 99–262 · SEA BRIDGE 262–292 · Gulf desert coast 292–361 · SEA BRIDGE 361–363 · Gulf desert coast 363–406 · city 406–420 | ✓ matches |
| 16 | Doha → Kuwait City | 676 | city 0–14 · Gulf desert coast 14–78 · SEA BRIDGE 78–94 · Gulf desert coast 94–663 · city 663–676 | ✓ matches |
| 17 | Kuwait City → Riyadh | 632 | city 0–14 · sand dunes 14–618 · city 618–632 | ✓ matches |
| 18 | Riyadh → Jeddah / Makkah | 1,081 | city 0–15 · sand dunes 15–595 · mountains 595–1068 · city 1068–1081 | ✓ matches |
| 19 | Jeddah / Makkah → Amman / Aqaba | 1,531 | city 0–15 · sand dunes 15–919 · mountains 919–1518 · city 1518–1531 | ✓ matches |
| 20 | Amman / Aqaba → Jerusalem / Tel Aviv | 90 | city 0–15 · mountains 15–38 · Mediterranean 38–78 · city 78–90 | ✓ matches |
| 21 | Jerusalem / Tel Aviv → Cairo | 501 | city 0–14 · sand dunes 14–377 · river valley 377–487 · city 487–501 | ✓ matches |
| 22 | Cairo → Tripoli | 2,052 | city 0–16 · sand dunes 16–1233 · Mediterranean 1233–2039 · city 2039–2052 | ✓ matches |
| 23 | Tripoli → Tunis | 608 | city 0–14 · Mediterranean 14–17 · SEA BRIDGE 17–48 · Mediterranean 48–316 · SEA BRIDGE 316–343 · Mediterranean 343–595 · city 595–608 | ✓ matches |
| 24 | Tunis → Algiers | 803 | city 0–15 · mountains 15–322 · Mediterranean 322–791 · city 791–803 | ✓ matches |
| 25 | Algiers → Rabat / Casablanca | 1,118 | city 0–14 · Mediterranean 14–1104 · city 1104–1118 | ✓ matches |
| 26 | Rabat / Casablanca → Dakar | 2,828 | city 0–14 · sand dunes 14–2814 · city 2814–2828 | ✓ matches |
| 27 | Dakar → Bamako / Conakry | 1,238 | city 0–12 · SEA BRIDGE 12–40 · savanna 40–1224 · city 1224–1238 | ✓ matches |
| 28 | Bamako / Conakry → Abidjan | 1,151 | city 0–15 · tropical forest 15–1139 · city 1139–1151 | ✓ matches |
| 29 | Abidjan → Accra | 529 | city 0–15 · tropical forest 15–517 · city 517–529 | ✓ matches |
| 30 | Accra → Lagos / Abuja | 481 | city 0–14 · savanna 14–467 · city 467–481 | ✓ matches |
| 31 | Lagos / Abuja → Douala / Yaoundé | 949 | city 0–20 · SEA BRIDGE 20–29 · tropical forest 29–937 · city 937–949 | ✓ matches |
| 32 | Douala / Yaoundé → Kinshasa / Brazzaville | 1,406 | city 0–15 · tropical forest 15–1394 · city 1394–1406 | ✓ matches |
| 33 | Kinshasa / Brazzaville → Luanda | 635 | city 0–14 · savanna 14–621 · city 621–635 | ✓ matches |
| 34 | Luanda → Cape Town | 3,350 | city 0–14 · sand dunes 14–2012 · Mediterranean 2012–3336 · city 3336–3345 · SEA BRIDGE 3345–3350 | ✓ matches |

## W08 · Indian Ocean island chain (10,529 km, 11 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Goa | 499 | city 0–15 · coastal land 15–488 · city 488–497 · SEA BRIDGE 497–499 | ✓ matches |
| 2 | Goa → Mangaluru | 361 | city 0–14 · coastal land 14–356 · city 356–361 | ✓ matches |
| 3 | Mangaluru → Kochi | 457 | city 0–7 · Kerala backwaters 7–446 · city 446–453 · SEA BRIDGE 453–457 | ✓ matches |
| 4 | Kochi → Colombo | 607 | SEA BRIDGE 0–4 · city 4–15 · Kerala backwaters 15–299 · SEA BRIDGE 299–335 · UNDERSEA TUNNEL 335–354 · Kerala backwaters 354–366 · tropical forest 366–370 · SEA BRIDGE 370–372 · tropical forest 372–607 | ✓ matches |
| 5 | Colombo → Malé | 803 | tropical forest 0–4 · UNDERSEA TUNNEL 4–483 · SEA BRIDGE 483–803 | ✓ matches |
| 6 | Malé → Victoria (Seychelles) | 2,321 | SEA BRIDGE 0–2 · savanna 2–6 · SEA BRIDGE 6–8 · UNDERSEA TUNNEL 8–2317 · savanna 2317–2321 | ✓ matches |
| 7 | Victoria (Seychelles) → Port Louis | 1,812 | savanna 0–8 · UNDERSEA TUNNEL 8–1812 | ✓ matches |
| 8 | Port Louis → Saint-Denis (Réunion) | 242 | savanna 0–8 · UNDERSEA TUNNEL 8–11 · SEA BRIDGE 11–238 · savanna 238–242 | ✓ matches |
| 9 | Saint-Denis (Réunion) → Antananarivo | 948 | savanna 0–7 · UNDERSEA TUNNEL 7–767 · savanna 767–935 · city 935–948 | ✓ matches |
| 10 | Antananarivo → Maputo | 1,938 | city 0–16 · savanna 16–472 · UNDERSEA TUNNEL 472–1931 · city 1931–1938 | ✓ matches |
| 11 | Maputo → Durban | 541 | city 0–14 · savanna 14–527 · city 527–541 | ✓ matches |

## W09 · Trans-Pacific (43,444 km, 32 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Pune | 152 | city 0–17 · hills 17–139 · city 139–152 | ✓ matches |
| 2 | Pune → Nagpur | 732 | city 0–14 · Deccan 14–718 · city 718–732 | ✓ matches |
| 3 | Nagpur → Raipur / Bilaspur | 322 | city 0–15 · East Asian farmland 15–317 · city 317–322 | ✓ matches |
| 4 | Raipur / Bilaspur → Kolkata | 865 | city 0–7 · East Asian farmland 7–853 · city 853–865 | ✓ matches |
| 5 | Kolkata → Guwahati | 640 | city 0–15 · East Asian farmland 15–628 · city 628–640 | ✓ matches |
| 6 | Guwahati → Imphal / Dimapur | 345 | city 0–16 · hills 16–340 · city 340–345 | ✓ matches |
| 7 | Imphal / Dimapur → Mandalay | 469 | city 0–7 · tropical forest 7–235 · rice paddies 235–457 · city 457–469 | ✓ matches |
| 8 | Mandalay → Naypyidaw | 289 | city 0–14 · rice paddies 14–275 · city 275–289 | ✓ matches |
| 9 | Naypyidaw → Yangon | 379 | city 0–14 · rice paddies 14–365 · city 365–379 | ✓ matches |
| 10 | Yangon → Bangkok | 692 | city 0–15 · tropical forest 15–209 · rice paddies 209–679 · city 679–692 | ✓ matches |
| 11 | Bangkok → Kuala Lumpur | 1,485 | city 0–16 · tropical forest 16–1471 · city 1471–1485 | ✓ matches |
| 12 | Kuala Lumpur → Singapore | 375 | city 0–15 · tropical forest 15–375 | ✓ matches |
| 13 | Singapore → Jakarta | 1,113 | tropical forest 0–5 · UNDERSEA TUNNEL 5–506 · tropical forest 506–513 · SEA BRIDGE 513–561 · tropical forest 561–779 · UNDERSEA TUNNEL 779–1096 · tropical forest 1096–1113 | ✓ matches |
| 14 | Jakarta → Surabaya / Denpasar | 762 | rice paddies 0–245 · SEA BRIDGE 245–247 · rice paddies 247–762 | ✓ matches |
| 15 | Surabaya / Denpasar → Kupang / Dili | 1,453 | tropical forest 0–27 · SEA BRIDGE 27–38 · tropical forest 38–261 · UNDERSEA TUNNEL 261–268 · SEA BRIDGE 268–336 · tropical forest 336–420 · SEA BRIDGE 420–477 · tropical forest 477–552 · SEA BRIDGE 552–575 · tropical forest 575–728 · UNDERSEA TUNNEL 728–969 · tropical forest 969–979 · UNDERSEA TUNNEL 979–1451 · city 1451–1453 | ✓ matches |
| 16 | Kupang / Dili → Darwin | 965 | city 0–14 · tropical forest 14–47 · UNDERSEA TUNNEL 47–965 | ✓ matches |
| 17 | Darwin → Katherine / Tennant Creek | 320 | city 0–14 · outback 14–315 · city 315–320 | ✓ matches |
| 18 | Katherine / Tennant Creek → Alice Springs | 1,228 | city 0–7 · outback 7–1214 · city 1214–1228 | ✓ matches |
| 19 | Alice Springs → Adelaide | 1,568 | city 0–14 · outback 14–941 · prairie 941–1554 · city 1554–1568 | ✓ matches |
| 20 | Adelaide → Melbourne | 771 | city 0–14 · prairie 14–757 · city 757–771 | ✓ matches |
| 21 | Melbourne → Canberra | 630 | city 0–16 · alpine 16–617 · city 617–630 | ✓ matches |
| 22 | Canberra → Sydney | 333 | city 0–16 · alpine 16–333 | ✓ matches |
| 23 | Sydney → Auckland | 2,242 | alpine 0–10 · UNDERSEA TUNNEL 10–2211 · alpine 2211–2242 | ✓ matches |
| 24 | Auckland → Papeete (Pacific crossing) | 4,257 | alpine 0–62 · SEA BRIDGE 62–64 · UNDERSEA TUNNEL 64–80 · alpine 80–107 · UNDERSEA TUNNEL 107–4249 · alpine 4249–4257 | ✓ matches |
| 25 | Papeete (Pacific crossing) → Santiago | 8,421 | Mediterranean 0–36 · UNDERSEA TUNNEL 36–8323 · Mediterranean 8323–8408 · city 8408–8421 | ✓ matches |
| 26 | Santiago → Lima | 2,910 | city 0–15 · sand dunes 15–2900 · city 2900–2910 | ✓ matches |
| 27 | Lima → Guayaquil / Quito | 1,390 | city 0–15 · sand dunes 15–695 · tropical forest 695–1374 · SEA BRIDGE 1374–1385 · city 1385–1390 | ✓ matches |
| 28 | Guayaquil / Quito → Panama City | 1,550 | city 0–15 · tropical forest 15–776 · SEA BRIDGE 776–780 · tropical forest 780–1538 · city 1538–1550 | ✓ matches |
| 29 | Panama City → Mexico City | 3,156 | city 0–15 · tropical forest 15–1895 · mountains 1895–3143 · city 3143–3156 | ✓ matches |
| 30 | Mexico City → Guadalajara / Tijuana | 544 | city 0–14 · mesa 14–539 · city 539–544 | ✓ matches |
| 31 | Guadalajara / Tijuana → San Diego / Los Angeles | 2,260 | city 0–7 · Mediterranean 7–2246 · city 2246–2260 | ✓ matches |
| 32 | San Diego / Los Angeles → San Francisco Bay / San Jose | 826 | city 0–14 · Mediterranean 14–414 · prairie 414–812 · city 812–826 | ✓ matches |

## W10 · Scandinavian Arctic (19,847 km, 33 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Surat | 293 | city 0–14 · plains 14–39 · SEA BRIDGE 39–41 · plains 41–288 · city 288–293 | ✓ matches |
| 2 | Surat → Vadodara / Ahmedabad | 155 | city 0–7 · plains 7–141 · city 141–155 | ✓ matches |
| 3 | Vadodara / Ahmedabad → Udaipur / Ajmer | 325 | city 0–15 · hills 15–195 · desert 195–320 · city 320–325 | ✓ matches |
| 4 | Udaipur / Ajmer → Jaipur | 391 | city 0–7 · desert 7–377 · city 377–391 | ✓ matches |
| 5 | Jaipur → New Delhi | 277 | city 0–14 · plains 14–263 · city 263–277 | ✓ matches |
| 6 | New Delhi → Amritsar / Ludhiana | 477 | city 0–14 · Punjab farmland 14–472 · city 472–477 | ✓ matches |
| 7 | Amritsar / Ludhiana → Lahore | 60 | city 0–7 · Punjab farmland 7–46 · city 46–60 | ✓ matches |
| 8 | Lahore → Islamabad / Rawalpindi | 333 | city 0–15 · plateau 15–320 · city 320–333 | ✓ matches |
| 9 | Islamabad / Rawalpindi → Multan / Bahawalpur | 492 | city 0–14 · Punjab farmland 14–487 · city 487–492 | ✓ matches |
| 10 | Multan / Bahawalpur → Quetta | 611 | city 0–6 · mountains 6–605 · city 605–611 | ✓ matches |
| 11 | Quetta → Zahedan | 744 | city 0–7 · plateau 7–739 · city 739–744 | ✓ matches |
| 12 | Zahedan → Tehran | 1,402 | city 0–7 · plateau 7–1390 · city 1390–1402 | ✓ matches |
| 13 | Tehran → Bandar Abbas | 1,403 | city 0–16 · plateau 16–631 · mountains 631–1403 | ✓ matches |
| 14 | Bandar Abbas → Dubai / Abu Dhabi | 275 | mountains 0–7 · UNDERSEA TUNNEL 7–268 · city 268–275 | ✓ matches |
| 15 | Dubai / Abu Dhabi → Doha | 420 | city 0–14 · Gulf desert coast 14–94 · SEA BRIDGE 94–99 · Gulf desert coast 99–262 · SEA BRIDGE 262–292 · Gulf desert coast 292–361 · SEA BRIDGE 361–363 · Gulf desert coast 363–406 · city 406–420 | ✓ matches |
| 16 | Doha → Kuwait City | 676 | city 0–14 · Gulf desert coast 14–78 · SEA BRIDGE 78–94 · Gulf desert coast 94–663 · city 663–676 | ✓ matches |
| 17 | Kuwait City → Baghdad / Basra | 657 | city 0–15 · river valley 15–32 · SEA BRIDGE 32–37 · river valley 37–643 · city 643–657 | ✓ matches |
| 18 | Baghdad / Basra → Mosul / Erbil | 429 | city 0–14 · river valley 14–258 · plateau 258–424 · city 424–429 | ✓ matches |
| 19 | Mosul / Erbil → Diyarbakır / Gaziantep | 434 | city 0–6 · mountains 6–428 · city 428–434 | ✓ matches |
| 20 | Diyarbakır / Gaziantep → Ankara | 846 | city 0–7 · plateau 7–834 · city 834–846 | ✓ matches |
| 21 | Ankara → Istanbul | 426 | city 0–17 · plateau 17–395 · European countryside 395–412 · SEA BRIDGE 412–426 | ✓ matches |
| 22 | Istanbul → Sofia | 630 | SEA BRIDGE 0–3 · European countryside 3–378 · alpine 378–618 · city 618–630 | ✓ matches |
| 23 | Sofia → Belgrade | 408 | city 0–15 · alpine 15–164 · European countryside 164–396 · city 396–408 | ✓ matches |
| 24 | Belgrade → Budapest | 378 | city 0–14 · European countryside 14–364 · city 364–378 | ✓ matches |
| 25 | Budapest → Vienna | 253 | city 0–14 · European countryside 14–239 · city 239–253 | ✓ matches |
| 26 | Vienna → Berlin | 618 | city 0–14 · European countryside 14–604 · city 604–618 | ✓ matches |
| 27 | Berlin → Copenhagen | 406 | city 0–14 · European countryside 14–248 · UNDERSEA TUNNEL 248–287 · SEA BRIDGE 287–406 | ✓ matches |
| 28 | Copenhagen → Oslo | 629 | alpine 0–56 · SEA BRIDGE 56–64 · alpine 64–617 · city 617–629 | ✓ matches |
| 29 | Oslo → Stockholm | 492 | city 0–14 · taiga forest 14–478 · city 478–492 | ✓ matches |
| 30 | Stockholm → Helsinki | 443 | city 0–16 · taiga forest 16–31 · SEA BRIDGE 31–222 · UNDERSEA TUNNEL 222–333 · taiga forest 333–430 · city 430–443 | ✓ matches |
| 31 | Helsinki → Tromsø / Narvik | 1,270 | city 0–15 · taiga forest 15–388 · SEA BRIDGE 388–390 · taiga forest 390–398 · SEA BRIDGE 398–405 · taiga forest 405–635 · polar ice 635–814 · SEA BRIDGE 814–816 · UNDERSEA TUNNEL 816–915 · polar ice 915–918 · SEA BRIDGE 918–961 · polar ice 961–965 · SEA BRIDGE 965–973 · polar ice 973–1210 · SEA BRIDGE 1210–1215 · polar ice 1215–1241 · SEA BRIDGE 1241–1250 · polar ice 1250–1256 · city 1256–1270 | ✓ matches |
| 32 | Tromsø / Narvik → Murmansk | 642 | city 0–12 · SEA BRIDGE 12–21 · polar ice 21–56 · SEA BRIDGE 56–61 · polar ice 61–82 · SEA BRIDGE 82–87 · polar ice 87–642 | ✓ matches |
| 33 | Murmansk → Reykjavik | 2,552 | polar ice 0–634 · SEA BRIDGE 634–643 · polar ice 643–700 · SEA BRIDGE 700–706 · polar ice 706–2539 · city 2539–2552 | ✓ matches |

## W11 · South Atlantic (34,784 km, 43 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Surat | 293 | city 0–14 · plains 14–39 · SEA BRIDGE 39–41 · plains 41–288 · city 288–293 | ✓ matches |
| 2 | Surat → Vadodara / Ahmedabad | 155 | city 0–7 · plains 7–141 · city 141–155 | ✓ matches |
| 3 | Vadodara / Ahmedabad → Udaipur / Ajmer | 325 | city 0–15 · hills 15–195 · desert 195–320 · city 320–325 | ✓ matches |
| 4 | Udaipur / Ajmer → Jaipur | 391 | city 0–7 · desert 7–377 · city 377–391 | ✓ matches |
| 5 | Jaipur → New Delhi | 277 | city 0–14 · plains 14–263 · city 263–277 | ✓ matches |
| 6 | New Delhi → Amritsar / Ludhiana | 477 | city 0–14 · Punjab farmland 14–472 · city 472–477 | ✓ matches |
| 7 | Amritsar / Ludhiana → Lahore | 60 | city 0–7 · Punjab farmland 7–46 · city 46–60 | ✓ matches |
| 8 | Lahore → Islamabad / Rawalpindi | 333 | city 0–15 · plateau 15–320 · city 320–333 | ✓ matches |
| 9 | Islamabad / Rawalpindi → Multan / Bahawalpur | 492 | city 0–14 · Punjab farmland 14–487 · city 487–492 | ✓ matches |
| 10 | Multan / Bahawalpur → Quetta | 611 | city 0–6 · mountains 6–605 · city 605–611 | ✓ matches |
| 11 | Quetta → Zahedan | 744 | city 0–7 · plateau 7–739 · city 739–744 | ✓ matches |
| 12 | Zahedan → Tehran | 1,402 | city 0–7 · plateau 7–1390 · city 1390–1402 | ✓ matches |
| 13 | Tehran → Bandar Abbas | 1,403 | city 0–16 · plateau 16–631 · mountains 631–1403 | ✓ matches |
| 14 | Bandar Abbas → Dubai / Abu Dhabi | 275 | mountains 0–7 · UNDERSEA TUNNEL 7–268 · city 268–275 | ✓ matches |
| 15 | Dubai / Abu Dhabi → Doha | 420 | city 0–14 · Gulf desert coast 14–94 · SEA BRIDGE 94–99 · Gulf desert coast 99–262 · SEA BRIDGE 262–292 · Gulf desert coast 292–361 · SEA BRIDGE 361–363 · Gulf desert coast 363–406 · city 406–420 | ✓ matches |
| 16 | Doha → Kuwait City | 676 | city 0–14 · Gulf desert coast 14–78 · SEA BRIDGE 78–94 · Gulf desert coast 94–663 · city 663–676 | ✓ matches |
| 17 | Kuwait City → Riyadh | 632 | city 0–14 · sand dunes 14–618 · city 618–632 | ✓ matches |
| 18 | Riyadh → Jeddah / Makkah | 1,081 | city 0–15 · sand dunes 15–595 · mountains 595–1068 · city 1068–1081 | ✓ matches |
| 19 | Jeddah / Makkah → Amman / Aqaba | 1,531 | city 0–15 · sand dunes 15–919 · mountains 919–1518 · city 1518–1531 | ✓ matches |
| 20 | Amman / Aqaba → Jerusalem / Tel Aviv | 90 | city 0–15 · mountains 15–38 · Mediterranean 38–78 · city 78–90 | ✓ matches |
| 21 | Jerusalem / Tel Aviv → Cairo | 501 | city 0–14 · sand dunes 14–377 · river valley 377–487 · city 487–501 | ✓ matches |
| 22 | Cairo → Luxor / Aswan | 593 | city 0–14 · river valley 14–588 · city 588–593 | ✓ matches |
| 23 | Luxor / Aswan → Khartoum | 1,337 | city 0–7 · sand dunes 7–1323 · city 1323–1337 | ✓ matches |
| 24 | Khartoum → Juba | 1,487 | city 0–15 · tropical forest 15–1475 · city 1475–1487 | ✓ matches |
| 25 | Juba → Kampala / Entebbe | 605 | city 0–14 · savanna 14–591 · city 591–605 | ✓ matches |
| 26 | Kampala / Entebbe → Nairobi | 707 | city 0–14 · mountains 14–693 · city 693–707 | ✓ matches |
| 27 | Nairobi → Mombasa | 520 | city 0–14 · savanna 14–515 · city 515–520 | ✓ matches |
| 28 | Mombasa → Dodoma | 583 | city 0–7 · savanna 7–569 · city 569–583 | ✓ matches |
| 29 | Dodoma → Dar es Salaam | 472 | city 0–15 · savanna 15–237 · tropical forest 237–460 · city 460–472 | ✓ matches |
| 30 | Dar es Salaam → Mbeya | 946 | city 0–14 · mountains 14–940 · city 940–946 | ✓ matches |
| 31 | Mbeya → Lusaka | 1,075 | city 0–7 · savanna 7–1061 · city 1061–1075 | ✓ matches |
| 32 | Lusaka → Harare | 470 | city 0–14 · savanna 14–456 · city 456–470 | ✓ matches |
| 33 | Harare → Gaborone | 1,090 | city 0–14 · Kalahari 14–1076 · city 1076–1090 | ✓ matches |
| 34 | Gaborone → Pretoria / Johannesburg | 307 | city 0–14 · Kalahari 14–124 · savanna 124–293 · city 293–307 | ✓ matches |
| 35 | Pretoria / Johannesburg → Durban | 749 | city 0–14 · mountains 14–735 · city 735–749 | ✓ matches |
| 36 | Durban → East London / Gqeberha | 542 | city 0–14 · savanna 14–537 · city 537–542 | ✓ matches |
| 37 | East London / Gqeberha → Cape Town | 1,045 | city 0–7 · savanna 7–524 · Mediterranean 524–1045 | ✓ matches |
| 38 | Cape Town → St Helena (Atlantic support) | 3,256 | Mediterranean 0–2 · UNDERSEA TUNNEL 2–3254 · tropical forest 3254–3256 | ✓ matches |
| 39 | St Helena (Atlantic support) → Rio de Janeiro | 4,278 | tropical forest 0–13 · UNDERSEA TUNNEL 13–4141 · tropical forest 4141–4250 · SEA BRIDGE 4250–4276 · city 4276–4278 | ✓ matches |
| 40 | Rio de Janeiro → São Paulo | 450 | city 0–15 · tropical forest 15–438 · city 438–450 | ✓ matches |
| 41 | São Paulo → Curitiba / Porto Alegre | 401 | city 0–14 · prairie 14–396 · city 396–401 | ✓ matches |
| 42 | Curitiba / Porto Alegre → Montevideo | 1,467 | city 0–7 · prairie 7–1453 · city 1453–1467 | ✓ matches |
| 43 | Montevideo → Buenos Aires | 235 | city 0–15 · prairie 15–161 · SEA BRIDGE 161–176 · prairie 176–222 · city 222–235 | ✓ matches |

## W12 · Gujarat–Karachi–Gulf coastal (4,990 km, 15 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Surat / Hazira | 293 | city 0–14 · plains 14–39 · SEA BRIDGE 39–41 · plains 41–279 · city 279–293 | ✓ matches |
| 2 | Surat / Hazira → Bharuch / Vadodara | 73 | city 0–15 · plains 15–68 · city 68–73 | ✓ matches |
| 3 | Bharuch / Vadodara → Ahmedabad / Gandhinagar | 179 | city 0–8 · SEA BRIDGE 8–12 · plains 12–166 · city 166–179 | ✓ matches |
| 4 | Ahmedabad / Gandhinagar → Jamnagar / Dwarka / Porbandar | 312 | city 0–14 · desert 14–307 · city 307–312 | ✓ matches |
| 5 | Jamnagar / Dwarka / Porbandar → Mandvi / Bhuj | 97 | city 0–7 · UNDERSEA TUNNEL 7–83 · city 83–97 | ✓ matches |
| 6 | Mandvi / Bhuj → Karachi | 388 | city 0–14 · desert 14–146 · SEA BRIDGE 146–154 · desert 154–234 · Gulf desert coast 234–374 · city 374–388 | ✓ matches |
| 7 | Karachi → Hyderabad (Sindh) / Thatta | 176 | city 0–14 · river valley 14–171 · city 171–176 | ✓ matches |
| 8 | Hyderabad (Sindh) / Thatta → Gwadar | 786 | city 0–8 · sand dunes 8–245 · SEA BRIDGE 245–280 · sand dunes 280–394 · mountains 394–781 · city 781–786 | ✓ matches |
| 9 | Gwadar → Muscat | 494 | city 0–7 · UNDERSEA TUNNEL 7–483 · city 483–494 | ✓ matches |
| 10 | Muscat → Dubai / Abu Dhabi | 431 | city 0–15 · Gulf desert coast 15–417 · city 417–431 | ✓ matches |
| 11 | Dubai / Abu Dhabi → Doha | 421 | city 0–14 · Gulf desert coast 14–94 · SEA BRIDGE 94–100 · Gulf desert coast 100–263 · SEA BRIDGE 263–292 · Gulf desert coast 292–362 · SEA BRIDGE 362–363 · Gulf desert coast 363–407 · city 407–421 | ✓ matches |
| 12 | Doha → Manama | 149 | city 0–17 · Gulf desert coast 17–99 · SEA BRIDGE 99–149 | ✓ matches |
| 13 | Manama → Kuwait City | 512 | UNDERSEA TUNNEL 0–488 · river valley 488–498 · city 498–512 | ✓ matches |
| 14 | Kuwait City → Basra | 150 | city 0–15 · river valley 15–137 · city 137–150 | ✓ matches |
| 15 | Basra → Baghdad | 529 | city 0–14 · river valley 14–515 · city 515–529 | ✓ matches |

## W13 · Gulf–Red Sea coastal (7,058 km, 15 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Surat / Hazira | 293 | city 0–14 · plains 14–39 · SEA BRIDGE 39–41 · plains 41–279 · city 279–293 | ✓ matches |
| 2 | Surat / Hazira → Bharuch / Vadodara | 73 | city 0–15 · plains 15–68 · city 68–73 | ✓ matches |
| 3 | Bharuch / Vadodara → Ahmedabad / Gandhinagar | 179 | city 0–8 · SEA BRIDGE 8–12 · plains 12–166 · city 166–179 | ✓ matches |
| 4 | Ahmedabad / Gandhinagar → Jamnagar / Dwarka / Porbandar | 312 | city 0–14 · desert 14–307 · city 307–312 | ✓ matches |
| 5 | Jamnagar / Dwarka / Porbandar → Mandvi / Bhuj | 97 | city 0–7 · UNDERSEA TUNNEL 7–83 · city 83–97 | ✓ matches |
| 6 | Mandvi / Bhuj → Karachi | 388 | city 0–14 · desert 14–146 · SEA BRIDGE 146–154 · desert 154–234 · Gulf desert coast 234–374 · city 374–388 | ✓ matches |
| 7 | Karachi → Hyderabad (Sindh) / Thatta | 176 | city 0–14 · river valley 14–171 · city 171–176 | ✓ matches |
| 8 | Hyderabad (Sindh) / Thatta → Gwadar | 786 | city 0–8 · sand dunes 8–245 · SEA BRIDGE 245–280 · sand dunes 280–394 · mountains 394–781 · city 781–786 | ✓ matches |
| 9 | Gwadar → Muscat | 494 | city 0–7 · UNDERSEA TUNNEL 7–483 · city 483–494 | ✓ matches |
| 10 | Muscat → Dubai / Abu Dhabi | 431 | city 0–15 · Gulf desert coast 15–417 · city 417–431 | ✓ matches |
| 11 | Dubai / Abu Dhabi → Riyadh | 1,023 | city 0–15 · sand dunes 15–1010 · city 1010–1023 | ✓ matches |
| 12 | Riyadh → Jeddah / Makkah | 1,091 | city 0–15 · sand dunes 15–547 · mountains 547–1078 · city 1078–1091 | ✓ matches |
| 13 | Jeddah / Makkah → Yanbu / Medina | 367 | city 0–15 · sand dunes 15–363 · city 363–367 | ✓ matches |
| 14 | Yanbu / Medina → Port Sudan | 553 | city 0–4 · UNDERSEA TUNNEL 4–531 · sand dunes 531–553 | ✓ matches |
| 15 | Port Sudan → Khartoum | 795 | sand dunes 0–781 · city 781–795 | ✓ matches |

## W14 · Coastal World Loop (1,57,937 km, 241 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Goa | 499 | city 0–15 · coastal land 15–488 · city 488–497 · SEA BRIDGE 497–499 | ✓ matches |
| 2 | Goa → Mangaluru | 361 | city 0–14 · coastal land 14–356 · city 356–361 | ✓ matches |
| 3 | Mangaluru → Kozhikode | 262 | city 0–7 · Kerala backwaters 7–257 · city 257–262 | ✓ matches |
| 4 | Kozhikode → Kochi | 196 | city 0–7 · Kerala backwaters 7–186 · city 186–192 · SEA BRIDGE 192–196 | ✓ matches |
| 5 | Kochi → Thiruvananthapuram | 217 | city 0–15 · Kerala backwaters 15–52 · SEA BRIDGE 52–54 · Kerala backwaters 54–207 · city 207–217 | ✓ matches |
| 6 | Thiruvananthapuram → Colombo | 438 | city 0–14 · tropical forest 14–100 · UNDERSEA TUNNEL 100–102 · SEA BRIDGE 102–131 · UNDERSEA TUNNEL 131–436 · city 436–438 | ✓ matches |
| 7 | Colombo → Chennai | 784 | city 0–15 · South Indian plains 15–327 · UNDERSEA TUNNEL 327–331 · South Indian plains 331–355 · UNDERSEA TUNNEL 355–424 · South Indian plains 424–771 · city 771–784 | ✓ matches |
| 8 | Chennai → Nellore | 182 | city 0–15 · South Indian plains 15–178 · city 178–182 | ✓ matches |
| 9 | Nellore → Visakhapatnam | 609 | city 0–7 · East Asian farmland 7–218 · SEA BRIDGE 218–220 · East Asian farmland 220–596 · city 596–609 | ✓ matches |
| 10 | Visakhapatnam → Bhubaneswar | 487 | city 0–15 · East Asian farmland 15–383 · SEA BRIDGE 383–387 · East Asian farmland 387–475 · city 475–487 | ✓ matches |
| 11 | Bhubaneswar → Kolkata | 444 | city 0–17 · East Asian farmland 17–430 · city 430–444 | ✓ matches |
| 12 | Kolkata → Dhaka | 306 | city 0–15 · East Asian farmland 15–294 · city 294–306 | ✓ matches |
| 13 | Dhaka → Chittagong | 261 | city 0–14 · East Asian farmland 14–256 · city 256–261 | ✓ matches |
| 14 | Chittagong → Yangon | 940 | city 0–10 · SEA BRIDGE 10–20 · hills 20–376 · rice paddies 376–928 · city 928–940 | ✓ matches |
| 15 | Yangon → Bangkok | 681 | city 0–16 · rice paddies 16–668 · city 668–681 | ✓ matches |
| 16 | Bangkok → Kuala Lumpur | 1,485 | city 0–16 · tropical forest 16–1471 · city 1471–1485 | ✓ matches |
| 17 | Kuala Lumpur → Singapore | 386 | city 0–15 · tropical forest 15–386 | ✓ matches |
| 18 | Singapore → Jakarta | 1,094 | tropical forest 0–5 · UNDERSEA TUNNEL 5–495 · SEA BRIDGE 495–497 · tropical forest 497–504 · SEA BRIDGE 504–552 · tropical forest 552–766 · UNDERSEA TUNNEL 766–1077 · tropical forest 1077–1080 · city 1080–1094 | ✓ matches |
| 19 | Jakarta → Semarang | 476 | city 0–14 · rice paddies 14–471 · city 471–476 | ✓ matches |
| 20 | Semarang → Surabaya | 305 | city 0–7 · rice paddies 7–291 · city 291–305 | ✓ matches |
| 21 | Surabaya → Denpasar | 363 | city 0–14 · rice paddies 14–32 · SEA BRIDGE 32–35 · rice paddies 35–249 · SEA BRIDGE 249–257 · rice paddies 257–350 · city 350–363 | ✓ matches |
| 22 | Denpasar → Kupang | 1,063 | city 0–11 · UNDERSEA TUNNEL 11–14 · SEA BRIDGE 14–90 · tropical forest 90–164 · SEA BRIDGE 164–200 · tropical forest 200–261 · UNDERSEA TUNNEL 261–263 · SEA BRIDGE 263–502 · tropical forest 502–633 · UNDERSEA TUNNEL 633–1061 · tropical forest 1061–1063 | ✓ matches |
| 23 | Kupang → Dili | 335 | tropical forest | ✓ matches |
| 24 | Dili → Darwin | 795 | tropical forest 0–95 · UNDERSEA TUNNEL 95–795 | ✓ matches |
| 25 | Darwin → Broome | 1,306 | city 0–15 · outback 15–339 · SEA BRIDGE 339–341 · outback 341–369 · SEA BRIDGE 369–382 · outback 382–1146 · SEA BRIDGE 1146–1149 · outback 1149–1300 · city 1300–1306 | ✓ matches |
| 26 | Broome → Perth | 1,985 | city 0–5 · SEA BRIDGE 5–52 · outback 52–1971 · city 1971–1985 | ✓ matches |
| 27 | Perth → Mandurah | 77 | city 0–14 · Mediterranean 14–72 · city 72–77 | ✓ matches |
| 28 | Mandurah → Adelaide | 2,511 | city 0–9 · outback 9–1552 · SEA BRIDGE 1552–1555 · outback 1555–2239 · SEA BRIDGE 2239–2248 · outback 2248–2498 · city 2498–2511 | ✓ matches |
| 29 | Adelaide → Geelong | 740 | city 0–14 · prairie 14–735 · city 735–740 | ✓ matches |
| 30 | Geelong → Melbourne | 76 | city 0–7 · prairie 7–76 | ✓ matches |
| 31 | Melbourne → Dunedin | 2,448 | alpine 0–199 · UNDERSEA TUNNEL 199–2155 · alpine 2155–2435 · city 2435–2448 | ✓ matches |
| 32 | Dunedin → Christchurch | 366 | city 0–16 · European countryside 16–309 · SEA BRIDGE 309–317 · European countryside 317–366 | ✓ matches |
| 33 | Christchurch → Wellington | 402 | alpine 0–13 · UNDERSEA TUNNEL 13–15 · alpine 15–38 · UNDERSEA TUNNEL 38–40 · alpine 40–355 · SEA BRIDGE 355–395 · city 395–402 | ✓ matches |
| 34 | Wellington → Auckland | 666 | city 0–15 · alpine 15–666 | ✓ matches |
| 35 | Auckland → Wollongong | 2,285 | Mediterranean 0–34 · UNDERSEA TUNNEL 34–2285 | ✓ matches |
| 36 | Wollongong → Sydney | 82 | city 0–7 · Mediterranean 7–63 · SEA BRIDGE 63–68 · city 68–82 | ✓ matches |
| 37 | Sydney → Newcastle (NSW) | 138 | city 0–15 · Mediterranean 15–133 · city 133–138 | ✓ matches |
| 38 | Newcastle (NSW) → Gold Coast | 670 | city 0–7 · Mediterranean 7–665 · city 665–670 | ✓ matches |
| 39 | Gold Coast → Brisbane | 84 | city 0–7 · Mediterranean 7–70 · city 70–84 | ✓ matches |
| 40 | Brisbane → Townsville | 1,388 | city 0–15 · tropical forest 15–1383 · city 1383–1388 | ✓ matches |
| 41 | Townsville → Cairns | 354 | city 0–7 · tropical forest 7–354 | ✓ matches |
| 42 | Cairns → Port Moresby | 968 | tropical forest 0–5 · UNDERSEA TUNNEL 5–957 · tropical forest 957–968 | ✓ matches |
| 43 | Port Moresby → Davao | 3,411 | tropical forest 0–1549 · UNDERSEA TUNNEL 1549–3278 · tropical forest 3278–3398 · city 3398–3411 | ✓ matches |
| 44 | Davao → Cebu | 456 | city 0–14 · tropical forest 14–206 · UNDERSEA TUNNEL 206–456 | ✓ matches |
| 45 | Cebu → Manila | 671 | tropical forest 0–35 · UNDERSEA TUNNEL 35–38 · SEA BRIDGE 38–178 · tropical forest 178–190 · SEA BRIDGE 190–270 · UNDERSEA TUNNEL 270–554 · tropical forest 554–671 | ✓ matches |
| 46 | Manila → Ho Chi Minh City | 1,721 | rice paddies 0–112 · UNDERSEA TUNNEL 112–1432 · rice paddies 1432–1708 · city 1708–1721 | ✓ matches |
| 47 | Ho Chi Minh City → Da Nang | 739 | city 0–15 · coastal land 15–734 · city 734–739 | ✓ matches |
| 48 | Da Nang → Huế | 97 | city 0–7 · coastal land 7–92 · city 92–97 | ✓ matches |
| 49 | Huế → Hanoi | 637 | city 0–6 · rice paddies 6–624 · city 624–637 | ✓ matches |
| 50 | Hanoi → Guangzhou | 942 | city 0–14 · rice paddies 14–341 · SEA BRIDGE 341–358 · rice paddies 358–928 · city 928–942 | ✓ matches |
| 51 | Guangzhou → Hong Kong | 159 | city 0–15 · coastal land 15–146 · city 146–159 | ✓ matches |
| 52 | Hong Kong → Xiamen | 569 | city 0–14 · coastal land 14–569 | ✓ matches |
| 53 | Xiamen → Taipei | 403 | coastal land 0–4 · UNDERSEA TUNNEL 4–57 · coastal land 57–77 · UNDERSEA TUNNEL 77–339 · coastal land 339–403 | ✓ matches |
| 54 | Taipei → Shanghai | 756 | rice paddies 0–33 · UNDERSEA TUNNEL 33–397 · rice paddies 397–423 · UNDERSEA TUNNEL 423–449 · rice paddies 449–497 · SEA BRIDGE 497–506 · rice paddies 506–625 · UNDERSEA TUNNEL 625–706 · rice paddies 706–743 · city 743–756 | ✓ matches |
| 55 | Shanghai → Qingdao | 668 | city 0–15 · coastal land 15–87 · SEA BRIDGE 87–89 · coastal land 89–651 · SEA BRIDGE 651–653 · coastal land 653–662 · city 662–668 | ✓ matches |
| 56 | Qingdao → Tianjin | 531 | city 0–7 · rice paddies 7–20 · SEA BRIDGE 20–22 · rice paddies 22–518 · city 518–531 | ✓ matches |
| 57 | Tianjin → Dalian | 433 | city 0–14 · coastal land 14–166 · UNDERSEA TUNNEL 166–398 · coastal land 398–428 · city 428–433 | ✓ matches |
| 58 | Dalian → Pyongyang | 467 | city 0–6 · hills 6–401 · SEA BRIDGE 401–403 · hills 403–453 · city 453–467 | ✓ matches |
| 59 | Pyongyang → Seoul | 253 | city 0–15 · hills 15–240 · city 240–253 | ✓ matches |
| 60 | Seoul → Busan | 424 | city 0–16 · hills 16–424 | ✓ matches |
| 61 | Busan → Fukuoka | 245 | hills 0–7 · UNDERSEA TUNNEL 7–236 · city 236–245 | ✓ matches |
| 62 | Fukuoka → Osaka | 630 | city 0–15 · hills 15–78 · UNDERSEA TUNNEL 78–173 · hills 173–238 · SEA BRIDGE 238–261 · hills 261–618 · city 618–630 | ✓ matches |
| 63 | Osaka → Nagoya | 182 | city 0–16 · hills 16–169 · city 169–182 | ✓ matches |
| 64 | Nagoya → Tokyo | 335 | city 0–16 · hills 16–322 · city 322–335 | ✓ matches |
| 65 | Tokyo → Sendai | 374 | city 0–15 · coastal land 15–374 | ✓ matches |
| 66 | Sendai → Sapporo | 667 | hills 0–435 · UNDERSEA TUNNEL 435–595 · hills 595–667 | ✓ matches |
| 67 | Sapporo → Vladivostok | 841 | taiga forest 0–79 · UNDERSEA TUNNEL 79–563 · taiga forest 563–827 · city 827–841 | ✓ matches |
| 68 | Vladivostok → Khabarovsk | 761 | city 0–15 · taiga forest 15–756 · city 756–761 | ✓ matches |
| 69 | Khabarovsk → Magadan | 1,864 | city 0–6 · taiga forest 6–1119 · polar ice 1119–1864 | ✓ matches |
| 70 | Magadan → Nome | 2,542 | polar ice 0–1595 · SEA BRIDGE 1595–1597 · polar ice 1597–1733 · SEA BRIDGE 1733–1763 · polar ice 1763–1968 · SEA BRIDGE 1968–1970 · polar ice 1970–2152 · SEA BRIDGE 2152–2155 · polar ice 2155–2536 · city 2536–2542 | ⚠ 4 km differ |
| 71 | Nome → Anchorage | 1,020 | city 0–6 · taiga forest 6–220 · SEA BRIDGE 220–222 · taiga forest 222–1008 · city 1008–1020 | ✓ matches |
| 72 | Anchorage → Vancouver | 2,736 | city 0–17 · alpine 17–136 · SEA BRIDGE 136–138 · alpine 138–1369 · coastal land 1369–2723 · city 2723–2736 | ✓ matches |
| 73 | Vancouver → Seattle | 237 | city 0–15 · coastal land 15–224 · city 224–237 | ✓ matches |
| 74 | Seattle → Portland | 286 | city 0–15 · coastal land 15–281 · city 281–286 | ✓ matches |
| 75 | Portland → San Francisco Bay | 1,083 | city 0–7 · coastal land 7–1012 · SEA BRIDGE 1012–1027 · coastal land 1027–1071 · city 1071–1083 | ✓ matches |
| 76 | San Francisco Bay → Los Angeles | 636 | city 0–15 · coastal land 15–624 · city 624–636 | ✓ matches |
| 77 | Los Angeles → San Diego | 218 | city 0–14 · coastal land 14–213 · city 213–218 | ✓ matches |
| 78 | San Diego → Tijuana | 32 | city 0–7 · coastal land 7–27 · city 27–32 | ✓ matches |
| 79 | Tijuana → Hermosillo | 820 | city 0–7 · sand dunes 7–458 · SEA BRIDGE 458–469 · sand dunes 469–816 · city 816–820 | ✓ matches |
| 80 | Hermosillo → Mazatlán | 965 | city 0–7 · coastal land 7–960 · city 960–965 | ✓ matches |
| 81 | Mazatlán → Acapulco | 1,207 | city 0–7 · coastal land 7–1202 · city 1202–1207 | ✓ matches |
| 82 | Acapulco → Guatemala City | 1,437 | city 0–8 · mountains 8–1424 · city 1424–1437 | ✓ matches |
| 83 | Guatemala City → San Salvador | 244 | city 0–14 · mountains 14–230 · city 230–244 | ✓ matches |
| 84 | San Salvador → Managua | 459 | city 0–16 · tropical forest 16–243 · SEA BRIDGE 243–278 · tropical forest 278–446 · city 446–459 | ✓ matches |
| 85 | Managua → San José | 423 | city 0–15 · tropical forest 15–411 · city 411–423 | ✓ matches |
| 86 | San José → Panama City | 639 | city 0–14 · tropical forest 14–268 · SEA BRIDGE 268–299 · tropical forest 299–625 · city 625–639 | ✓ matches |
| 87 | Panama City → Buenaventura | 788 | city 0–16 · tropical forest 16–193 · SEA BRIDGE 193–197 · tropical forest 197–784 · city 784–788 | ✓ matches |
| 88 | Buenaventura → Guayaquil | 932 | city 0–7 · tropical forest 7–920 · city 920–932 | ✓ matches |
| 89 | Guayaquil → Trujillo | 788 | city 0–14 · SEA BRIDGE 14–16 · sand dunes 16–70 · SEA BRIDGE 70–86 · sand dunes 86–783 · city 783–788 | ✓ matches |
| 90 | Trujillo → Lima | 577 | city 0–7 · sand dunes 7–563 · city 563–577 | ✓ matches |
| 91 | Lima → Arica | 1,198 | city 0–14 · sand dunes 14–1193 · city 1193–1198 | ✓ matches |
| 92 | Arica → Antofagasta | 679 | city 0–7 · sand dunes 7–674 · city 674–679 | ✓ matches |
| 93 | Antofagasta → Valparaíso | 1,241 | city 0–7 · Mediterranean 7–1236 · city 1236–1241 | ✓ matches |
| 94 | Valparaíso → Santiago | 117 | city 0–7 · Mediterranean 7–103 · city 103–117 | ✓ matches |
| 95 | Santiago → Puerto Montt | 1,234 | city 0–14 · alpine 14–1229 · city 1229–1234 | ✓ matches |
| 96 | Puerto Montt → Punta Arenas | 1,662 | city 0–7 · alpine 7–17 · SEA BRIDGE 17–52 · alpine 52–998 · polar ice 998–1662 | ✓ matches |
| 97 | Punta Arenas → Ushuaia | 282 | polar ice 0–2 · UNDERSEA TUNNEL 2–95 · polar ice 95–280 · city 280–282 | ✓ matches |
| 98 | Ushuaia → Bahía Blanca | 2,176 | city 0–7 · prairie 7–299 · SEA BRIDGE 299–310 · prairie 310–615 · SEA BRIDGE 615–617 · prairie 617–2172 · city 2172–2176 | ✓ matches |
| 99 | Bahía Blanca → La Plata | 674 | city 0–7 · prairie 7–669 · city 669–674 | ✓ matches |
| 100 | La Plata → Buenos Aires | 63 | city 0–7 · prairie 7–50 · city 50–63 | ✓ matches |
| 101 | Buenos Aires → Montevideo | 235 | city 0–15 · prairie 15–61 · SEA BRIDGE 61–76 · prairie 76–223 · city 223–235 | ✓ matches |
| 102 | Montevideo → Porto Alegre | 840 | city 0–14 · prairie 14–825 · SEA BRIDGE 825–833 · city 833–840 | ✓ matches |
| 103 | Porto Alegre → Curitiba | 711 | city 0–16 · hills 16–706 · city 706–711 | ✓ matches |
| 104 | Curitiba → São Paulo | 441 | city 0–8 · hills 8–428 · city 428–441 | ✓ matches |
| 105 | São Paulo → Rio de Janeiro | 440 | city 0–15 · coastal land 15–426 · city 426–440 | ✓ matches |
| 106 | Rio de Janeiro → Vitória | 500 | city 0–15 · coastal land 15–495 · city 495–500 | ✓ matches |
| 107 | Vitória → Salvador | 1,026 | city 0–6 · coastal land 6–1012 · city 1012–1026 | ✓ matches |
| 108 | Salvador → Recife | 823 | city 0–15 · coastal land 15–811 · city 811–823 | ✓ matches |
| 109 | Recife → Fortaleza | 766 | city 0–15 · coastal land 15–754 · city 754–766 | ✓ matches |
| 110 | Fortaleza → São Luís | 798 | city 0–15 · coastal land 15–766 · SEA BRIDGE 766–775 · coastal land 775–793 · city 793–798 | ✓ matches |
| 111 | São Luís → Belém | 601 | city 0–8 · tropical forest 8–590 · city 590–601 | ✓ matches |
| 112 | Belém → Paramaribo | 1,378 | city 0–11 · SEA BRIDGE 11–19 · tropical forest 19–130 · SEA BRIDGE 130–149 · tropical forest 149–435 · SEA BRIDGE 435–450 · tropical forest 450–1374 · city 1374–1378 | ✓ matches |
| 113 | Paramaribo → Georgetown | 430 | city 0–6 · tropical forest 6–86 · SEA BRIDGE 86–94 · tropical forest 94–241 · SEA BRIDGE 241–247 · tropical forest 247–430 | ✓ matches |
| 114 | Georgetown → Port of Spain | 664 | tropical forest 0–26 · SEA BRIDGE 26–41 · tropical forest 41–410 · SEA BRIDGE 410–420 · tropical forest 420–576 · SEA BRIDGE 576–608 · tropical forest 608–650 · city 650–664 | ✓ matches |
| 115 | Port of Spain → Caracas | 825 | city 0–16 · mountains 16–85 · UNDERSEA TUNNEL 85–110 · mountains 110–813 · city 813–825 | ✓ matches |
| 116 | Caracas → Maracaibo | 648 | city 0–15 · tropical forest 15–633 · SEA BRIDGE 633–646 · city 646–648 | ✓ matches |
| 117 | Maracaibo → Barranquilla | 434 | city 0–7 · tropical forest 7–369 · SEA BRIDGE 369–384 · tropical forest 384–429 · city 429–434 | ✓ matches |
| 118 | Barranquilla → Cartagena | 122 | city 0–7 · tropical forest 7–122 | ✓ matches |
| 119 | Cartagena → Santo Domingo | 1,169 | tropical forest 0–61 · UNDERSEA TUNNEL 61–1152 · tropical forest 1152–1156 · city 1156–1169 | ✓ matches |
| 120 | Santo Domingo → Kingston | 826 | city 0–14 · tropical forest 14–506 · UNDERSEA TUNNEL 506–765 · tropical forest 765–812 · city 812–826 | ✓ matches |
| 121 | Kingston → Havana | 925 | city 0–15 · tropical forest 15–100 · SEA BRIDGE 100–195 · UNDERSEA TUNNEL 195–243 · tropical forest 243–925 | ✓ matches |
| 122 | Havana → Cancún | 573 | tropical forest 0–252 · UNDERSEA TUNNEL 252–569 · city 569–573 | ✓ matches |
| 123 | Cancún → Veracruz | 1,212 | city 0–7 · coastal land 7–1206 · city 1206–1212 | ✓ matches |
| 124 | Veracruz → Houston | 1,440 | city 0–6 · coastal land 6–467 · SEA BRIDGE 467–477 · coastal land 477–1251 · SEA BRIDGE 1251–1254 · coastal land 1254–1426 · city 1426–1440 | ✓ matches |
| 125 | Houston → New Orleans | 624 | city 0–15 · coastal land 15–182 · SEA BRIDGE 182–184 · coastal land 184–612 · city 612–624 | ✓ matches |
| 126 | New Orleans → Tampa | 943 | city 0–16 · coastal land 16–43 · SEA BRIDGE 43–50 · coastal land 50–226 · SEA BRIDGE 226–229 · coastal land 229–937 · city 937–943 | ✓ matches |
| 127 | Tampa → Miami | 405 | city 0–7 · coastal land 7–393 · city 393–405 | ✓ matches |
| 128 | Miami → Jacksonville | 623 | city 0–14 · prairie 14–618 · city 618–623 | ✓ matches |
| 129 | Jacksonville → Charleston | 375 | city 0–7 · prairie 7–273 · SEA BRIDGE 273–279 · prairie 279–369 · city 369–375 | ✓ matches |
| 130 | Charleston → Norfolk | 662 | city 0–7 · prairie 7–657 · city 657–662 | ✓ matches |
| 131 | Norfolk → Washington DC | 282 | city 0–9 · SEA BRIDGE 9–23 · prairie 23–60 · SEA BRIDGE 60–69 · prairie 69–160 · SEA BRIDGE 160–167 · prairie 167–204 · SEA BRIDGE 204–224 · prairie 224–268 · city 268–282 | ✓ matches |
| 132 | Washington DC → Baltimore | 66 | city 0–14 · prairie 14–61 · city 61–66 | ✓ matches |
| 133 | Baltimore → Philadelphia | 169 | city 0–7 · prairie 7–155 · city 155–169 | ✓ matches |
| 134 | Philadelphia → New York | 153 | city 0–15 · prairie 15–139 · SEA BRIDGE 139–151 · city 151–153 | ✓ matches |
| 135 | New York → New Haven | 134 | city 0–14 · prairie 14–28 · UNDERSEA TUNNEL 28–122 · prairie 122–129 · city 129–134 | ✓ matches |
| 136 | New Haven → Boston | 261 | city 0–8 · alpine 8–248 · city 248–261 | ✓ matches |
| 137 | Boston → Portland (Maine) | 214 | city 0–15 · alpine 15–209 · city 209–214 | ✓ matches |
| 138 | Portland (Maine) → Halifax | 642 | city 0–7 · taiga forest 7–481 · SEA BRIDGE 481–483 · taiga forest 483–501 · SEA BRIDGE 501–504 · taiga forest 504–547 · SEA BRIDGE 547–550 · taiga forest 550–642 | ✓ matches |
| 139 | Halifax → St. John's | 1,034 | taiga forest 0–2 · SEA BRIDGE 2–18 · taiga forest 18–213 · UNDERSEA TUNNEL 213–220 · SEA BRIDGE 220–276 · UNDERSEA TUNNEL 276–285 · taiga forest 285–304 · UNDERSEA TUNNEL 304–754 · taiga forest 754–844 · SEA BRIDGE 844–846 · taiga forest 846–893 · SEA BRIDGE 893–933 · taiga forest 933–998 · SEA BRIDGE 998–1016 · taiga forest 1016–1034 | ✓ matches |
| 140 | St. John's → Nuuk (Greenland support) | 1,984 | taiga forest 0–9 · UNDERSEA TUNNEL 9–1980 · polar ice 1980–1984 | ✓ matches |
| 141 | Nuuk (Greenland support) → Reykjavik | 1,534 | polar ice 0–554 · UNDERSEA TUNNEL 554–1534 | ✓ matches |
| 142 | Reykjavik → Bergen | 1,607 | alpine 0–289 · UNDERSEA TUNNEL 289–1598 · alpine 1598–1603 · city 1603–1607 | ✓ matches |
| 143 | Bergen → Oslo | 412 | city 0–10 · alpine 10–71 · SEA BRIDGE 71–78 · alpine 78–399 · city 399–412 | ✓ matches |
| 144 | Oslo → Gothenburg | 300 | city 0–14 · European countryside 14–300 | ✓ matches |
| 145 | Gothenburg → Copenhagen | 264 | European countryside 0–145 · SEA BRIDGE 145–148 · European countryside 148–185 · SEA BRIDGE 185–188 · European countryside 188–210 · SEA BRIDGE 210–216 · European countryside 216–252 · city 252–264 | ✓ matches |
| 146 | Copenhagen → Hamburg | 342 | city 0–12 · SEA BRIDGE 12–38 · European countryside 38–105 · UNDERSEA TUNNEL 105–208 · European countryside 208–328 · city 328–342 | ✓ matches |
| 147 | Hamburg → Amsterdam | 431 | city 0–14 · European countryside 14–417 · city 417–431 | ✓ matches |
| 148 | Amsterdam → Rotterdam | 68 | city 0–14 · European countryside 14–63 · city 63–68 | ✓ matches |
| 149 | Rotterdam → Brussels | 140 | city 0–7 · European countryside 7–140 | ✓ matches |
| 150 | Brussels → London | 372 | European countryside 0–157 · UNDERSEA TUNNEL 157–247 · European countryside 247–358 · city 358–372 | ✓ matches |
| 151 | London → Birmingham | 192 | city 0–14 · European countryside 14–187 · city 187–192 | ✓ matches |
| 152 | Birmingham → Leeds | 174 | city 0–7 · European countryside 7–169 · city 169–174 | ✓ matches |
| 153 | Leeds → Newcastle | 155 | city 0–7 · European countryside 7–150 · city 150–155 | ✓ matches |
| 154 | Newcastle → Edinburgh | 172 | city 0–7 · European countryside 7–158 · city 158–172 | ✓ matches |
| 155 | Edinburgh → Glasgow | 79 | city 0–14 · European countryside 14–79 | ✓ matches |
| 156 | Glasgow → Belfast | 201 | European countryside 0–55 · UNDERSEA TUNNEL 55–196 · city 196–201 | ✓ matches |
| 157 | Belfast → Dublin | 166 | city 0–7 · European countryside 7–166 | ✓ matches |
| 158 | Dublin → Cardiff | 327 | European countryside 0–18 · UNDERSEA TUNNEL 18–197 · European countryside 197–314 · city 314–327 | ✓ matches |
| 159 | Cardiff → Bristol | 48 | city 0–7 · SEA BRIDGE 7–30 · European countryside 30–43 · city 43–48 | ✓ matches |
| 160 | Bristol → Plymouth | 190 | city 0–7 · European countryside 7–190 | ✓ matches |
| 161 | Plymouth → Brest | 247 | European countryside 0–7 · UNDERSEA TUNNEL 7–223 · European countryside 223–243 · city 243–247 | ✓ matches |
| 162 | Brest → Nantes | 302 | city 0–7 · European countryside 7–297 · city 297–302 | ✓ matches |
| 163 | Nantes → Bordeaux | 324 | city 0–7 · European countryside 7–299 · SEA BRIDGE 299–301 · European countryside 301–310 · city 310–324 | ⚠ 4 km differ |
| 164 | Bordeaux → Bilbao | 347 | city 0–14 · alpine 14–342 · city 342–347 | ✓ matches |
| 165 | Bilbao → Porto | 619 | city 0–7 · Mediterranean 7–614 · city 614–619 | ✓ matches |
| 166 | Porto → Lisbon | 324 | city 0–7 · Mediterranean 7–310 · city 310–324 | ✓ matches |
| 167 | Lisbon → Seville | 370 | city 0–14 · Mediterranean 14–365 · city 365–370 | ✓ matches |
| 168 | Seville → Cádiz | 118 | city 0–8 · Mediterranean 8–113 · city 113–118 | ✓ matches |
| 169 | Cádiz → Gibraltar | 111 | city 0–7 · Mediterranean 7–106 · city 106–111 | ✓ matches |
| 170 | Gibraltar → Málaga | 125 | city 0–6 · Mediterranean 6–119 · city 119–125 | ✓ matches |
| 171 | Málaga → Valencia | 551 | city 0–7 · Mediterranean 7–546 · city 546–551 | ✓ matches |
| 172 | Valencia → Barcelona | 358 | city 0–6 · Mediterranean 6–198 · SEA BRIDGE 198–219 · Mediterranean 219–345 · city 345–358 | ✓ matches |
| 173 | Barcelona → Marseille | 399 | city 0–15 · Mediterranean 15–386 · city 386–399 | ✓ matches |
| 174 | Marseille → Genoa | 367 | city 0–14 · Mediterranean 14–363 · city 363–367 | ✓ matches |
| 175 | Genoa → Rome | 474 | city 0–7 · Mediterranean 7–460 · city 460–474 | ✓ matches |
| 176 | Rome → Naples | 223 | city 0–14 · Mediterranean 14–223 | ✓ matches |
| 177 | Naples → Palermo | 362 | Mediterranean 0–12 · SEA BRIDGE 12–74 · UNDERSEA TUNNEL 74–355 · Mediterranean 355–362 | ✓ matches |
| 178 | Palermo → Athens | 1,007 | Mediterranean 0–16 · UNDERSEA TUNNEL 16–173 · Mediterranean 173–217 · SEA BRIDGE 217–224 · Mediterranean 224–279 · UNDERSEA TUNNEL 279–772 · Mediterranean 772–901 · SEA BRIDGE 901–934 · Mediterranean 934–974 · SEA BRIDGE 974–998 · city 998–1007 | ✓ matches |
| 179 | Athens → Thessaloniki | 359 | city 0–16 · Mediterranean 16–137 · SEA BRIDGE 137–141 · Mediterranean 141–354 · city 354–359 | ✓ matches |
| 180 | Thessaloniki → Istanbul | 601 | city 0–7 · Mediterranean 7–587 · city 587–601 | ✓ matches |
| 181 | Istanbul → Izmir | 387 | SEA BRIDGE 0–10 · city 10–15 · Mediterranean 15–72 · SEA BRIDGE 72–75 · Mediterranean 75–382 · city 382–387 | ✓ matches |
| 182 | Izmir → Antalya | 420 | city 0–7 · Mediterranean 7–415 · city 415–420 | ✓ matches |
| 183 | Antalya → Adana | 485 | city 0–7 · Mediterranean 7–480 · city 480–485 | ✓ matches |
| 184 | Adana → Beirut | 409 | city 0–6 · Mediterranean 6–62 · SEA BRIDGE 62–71 · Mediterranean 71–322 · SEA BRIDGE 322–343 · Mediterranean 343–396 · city 396–409 | ✓ matches |
| 185 | Beirut → Tel Aviv | 249 | city 0–14 · Mediterranean 14–235 · city 235–249 | ✓ matches |
| 186 | Tel Aviv → Alexandria | 555 | city 0–14 · sand dunes 14–222 · river valley 222–361 · SEA BRIDGE 361–375 · river valley 375–541 · city 541–555 | ✓ matches |
| 187 | Alexandria → Benghazi | 1,104 | city 0–14 · sand dunes 14–1099 · city 1099–1104 | ✓ matches |
| 188 | Benghazi → Tripoli | 770 | city 0–6 · sand dunes 6–756 · city 756–770 | ✓ matches |
| 189 | Tripoli → Tunis | 608 | city 0–14 · Mediterranean 14–17 · SEA BRIDGE 17–48 · Mediterranean 48–316 · SEA BRIDGE 316–343 · Mediterranean 343–595 · city 595–608 | ✓ matches |
| 190 | Tunis → Algiers | 748 | city 0–14 · Mediterranean 14–734 · city 734–748 | ✓ matches |
| 191 | Algiers → Rabat | 1,117 | city 0–14 · Mediterranean 14–1103 · city 1103–1117 | ✓ matches |
| 192 | Rabat → Casablanca | 101 | city 0–14 · Mediterranean 14–87 · city 87–101 | ✓ matches |
| 193 | Casablanca → Agadir | 470 | city 0–14 · sand dunes 14–465 · city 465–470 | ✓ matches |
| 194 | Agadir → Nouakchott | 1,788 | city 0–7 · sand dunes 7–1774 · city 1774–1788 | ✓ matches |
| 195 | Nouakchott → Dakar | 480 | city 0–15 · savanna 15–467 · city 467–480 | ✓ matches |
| 196 | Dakar → Conakry | 882 | city 0–16 · tropical forest 16–279 · SEA BRIDGE 279–281 · tropical forest 281–877 · city 877–882 | ✓ matches |
| 197 | Conakry → Freetown | 168 | city 0–6 · tropical forest 6–162 · city 162–168 | ✓ matches |
| 198 | Freetown → Monrovia | 452 | city 0–7 · tropical forest 7–447 · city 447–452 | ✓ matches |
| 199 | Monrovia → Abidjan | 948 | city 0–7 · tropical forest 7–936 · city 936–948 | ✓ matches |
| 200 | Abidjan → Accra | 529 | city 0–15 · tropical forest 15–517 · city 517–529 | ✓ matches |
| 201 | Accra → Lagos | 510 | city 0–17 · tropical forest 17–498 · city 498–510 | ✓ matches |
| 202 | Lagos → Douala | 949 | city 0–20 · SEA BRIDGE 20–29 · tropical forest 29–937 · city 937–949 | ✓ matches |
| 203 | Douala → Libreville | 506 | city 0–14 · tropical forest 14–456 · SEA BRIDGE 456–477 · tropical forest 477–501 · city 501–506 | ✓ matches |
| 204 | Libreville → Luanda | 1,311 | city 0–7 · savanna 7–825 · SEA BRIDGE 825–827 · savanna 827–915 · SEA BRIDGE 915–921 · savanna 921–1298 · city 1298–1311 | ✓ matches |
| 205 | Luanda → Lobito | 462 | city 0–15 · savanna 15–458 · city 458–462 | ✓ matches |
| 206 | Lobito → Walvis Bay | 1,397 | city 0–7 · sand dunes 7–1362 · SEA BRIDGE 1362–1378 · sand dunes 1378–1392 · city 1392–1397 | ✓ matches |
| 207 | Walvis Bay → Cape Town | 1,507 | city 0–7 · sand dunes 7–1492 · SEA BRIDGE 1492–1507 | ✓ matches |
| 208 | Cape Town → Gqeberha | 781 | city 0–14 · savanna 14–715 · SEA BRIDGE 715–729 · savanna 729–776 · city 776–781 | ✓ matches |
| 209 | Gqeberha → East London | 282 | city 0–7 · savanna 7–280 · city 280–282 | ✓ matches |
| 210 | East London → Durban | 541 | city 0–7 · savanna 7–527 · city 527–541 | ✓ matches |
| 211 | Durban → Maputo | 541 | city 0–14 · savanna 14–541 | ✓ matches |
| 212 | Maputo → Antananarivo | 1,974 | savanna 0–9 · UNDERSEA TUNNEL 9–1496 · plateau 1496–1974 | ✓ matches |
| 213 | Antananarivo → Saint-Denis (Réunion) | 894 | plateau 0–173 · UNDERSEA TUNNEL 173–890 · plateau 890–894 | ✓ matches |
| 214 | Saint-Denis (Réunion) → Port Louis | 237 | plateau 0–6 · UNDERSEA TUNNEL 6–231 · plateau 231–237 | ✓ matches |
| 215 | Port Louis → Dar es Salaam | 2,569 | plateau 0–2 · UNDERSEA TUNNEL 2–959 · savanna 959–1294 · UNDERSEA TUNNEL 1294–2523 · savanna 2523–2569 | ✓ matches |
| 216 | Dar es Salaam → Mombasa | 366 | savanna 0–352 · city 352–366 | ✓ matches |
| 217 | Mombasa → Mogadishu | 1,089 | city 0–18 · savanna 18–316 · SEA BRIDGE 316–323 · savanna 323–1078 · city 1078–1089 | ✓ matches |
| 218 | Mogadishu → Djibouti | 1,283 | city 0–14 · sand dunes 14–1269 · city 1269–1283 | ✓ matches |
| 219 | Djibouti → Massawa | 708 | city 0–15 · sand dunes 15–702 · city 702–708 | ✓ matches |
| 220 | Massawa → Port Sudan | 596 | city 0–7 · sand dunes 7–596 | ✓ matches |
| 221 | Port Sudan → Jeddah | 336 | sand dunes 0–11 · UNDERSEA TUNNEL 11–327 · city 327–336 | ✓ matches |
| 222 | Jeddah → Hodeidah | 995 | city 0–16 · sand dunes 16–991 · city 991–995 | ✓ matches |
| 223 | Hodeidah → Aden | 374 | city 0–7 · sand dunes 7–360 · city 360–374 | ✓ matches |
| 224 | Aden → Salalah | 1,275 | city 0–16 · sand dunes 16–1270 · city 1270–1275 | ✓ matches |
| 225 | Salalah → Muscat | 1,013 | city 0–7 · sand dunes 7–999 · city 999–1013 | ✓ matches |
| 226 | Muscat → Dubai | 431 | city 0–15 · Gulf desert coast 15–417 · city 417–431 | ✓ matches |
| 227 | Dubai → Abu Dhabi | 144 | city 0–17 · Gulf desert coast 17–132 · city 132–144 | ✓ matches |
| 228 | Abu Dhabi → Doha | 339 | city 0–15 · Gulf desert coast 15–199 · SEA BRIDGE 199–211 · Gulf desert coast 211–282 · SEA BRIDGE 282–283 · Gulf desert coast 283–326 · city 326–339 | ✓ matches |
| 229 | Doha → Manama | 149 | city 0–17 · Gulf desert coast 17–99 · SEA BRIDGE 99–149 | ✓ matches |
| 230 | Manama → Kuwait City | 512 | UNDERSEA TUNNEL 0–488 · river valley 488–498 · city 498–512 | ✓ matches |
| 231 | Kuwait City → Basra | 150 | city 0–15 · river valley 15–146 · city 146–150 | ✓ matches |
| 232 | Basra → Bandar Abbas | 1,068 | city 0–7 · Gulf desert coast 7–1064 · city 1064–1068 | ✓ matches |
| 233 | Bandar Abbas → Chabahar | 571 | city 0–7 · sand dunes 7–567 · city 567–571 | ✓ matches |
| 234 | Chabahar → Gwadar | 201 | city 0–7 · sand dunes 7–196 · city 196–201 | ✓ matches |
| 235 | Gwadar → Karachi | 559 | city 0–6 · sand dunes 6–545 · city 545–559 | ✓ matches |
| 236 | Karachi → Bhuj | 383 | city 0–14 · desert 14–249 · SEA BRIDGE 249–251 · desert 251–378 · city 378–383 | ⚠ 4 km differ |
| 237 | Bhuj → Jamnagar | 111 | city 0–6 · desert 6–55 · SEA BRIDGE 55–67 · desert 67–106 · city 106–111 | ✓ matches |
| 238 | Jamnagar → Rajkot | 93 | city 0–7 · desert 7–88 · city 88–93 | ✓ matches |
| 239 | Rajkot → Ahmedabad | 234 | city 0–7 · plains 7–220 · city 220–234 | ✓ matches |
| 240 | Ahmedabad → Surat | 245 | city 0–15 · plains 15–168 · SEA BRIDGE 168–170 · plains 170–232 · city 232–245 | ✓ matches |
| 241 | Surat → Mumbai BKC | 275 | city 0–16 · plains 16–243 · SEA BRIDGE 243–245 · plains 245–261 · city 261–275 | ✓ matches |

## W15 · Inland World Loop (1,37,556 km, 261 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Pune | 138 | city 0–15 · Deccan 15–124 · city 124–138 | ✓ matches |
| 2 | Pune → Solapur | 280 | city 0–14 · Deccan 14–275 · city 275–280 | ✓ matches |
| 3 | Solapur → Bengaluru | 651 | city 0–7 · Deccan 7–637 · city 637–651 | ✓ matches |
| 4 | Bengaluru → Hyderabad | 591 | city 0–14 · Deccan 14–577 · city 577–591 | ✓ matches |
| 5 | Hyderabad → Warangal | 157 | city 0–14 · Deccan 14–152 · city 152–157 | ✓ matches |
| 6 | Warangal → Nagpur | 422 | city 0–7 · Deccan 7–408 · city 408–422 | ✓ matches |
| 7 | Nagpur → Raipur | 311 | city 0–14 · Deccan 14–297 · city 297–311 | ✓ matches |
| 8 | Raipur → Jabalpur | 322 | city 0–14 · plains 14–308 · city 308–322 | ✓ matches |
| 9 | Jabalpur → Bhopal | 311 | city 0–14 · plains 14–297 · city 297–311 | ✓ matches |
| 10 | Bhopal → Indore | 200 | city 0–14 · plains 14–186 · city 186–200 | ✓ matches |
| 11 | Indore → Jhansi | 484 | city 0–14 · plains 14–479 · city 479–484 | ✓ matches |
| 12 | Jhansi → Gwalior | 111 | city 0–7 · plains 7–106 · city 106–111 | ✓ matches |
| 13 | Gwalior → Agra | 127 | city 0–7 · plains 7–113 · city 113–127 | ✓ matches |
| 14 | Agra → Delhi / NCR | 210 | city 0–14 · plains 14–196 · city 196–210 | ✓ matches |
| 15 | Delhi / NCR → Faisalabad | 596 | city 0–14 · Punjab farmland 14–591 · city 591–596 | ✓ matches |
| 16 | Faisalabad → Kabul | 703 | city 0–6 · mountains 6–689 · city 689–703 | ✓ matches |
| 17 | Kabul → Peshawar | 317 | city 0–14 · mountains 14–303 · city 303–317 | ✓ matches |
| 18 | Peshawar → Rawalpindi / Islamabad | 199 | city 0–14 · mountains 14–185 · city 185–199 | ✓ matches |
| 19 | Rawalpindi / Islamabad → Lahore | 305 | city 0–14 · Punjab farmland 14–291 · city 291–305 | ✓ matches |
| 20 | Lahore → Amritsar | 60 | city 0–14 · Punjab farmland 14–46 · city 46–60 | ✓ matches |
| 21 | Amritsar → Jalandhar | 89 | city 0–14 · Punjab farmland 14–84 · city 84–89 | ✓ matches |
| 22 | Jalandhar → Ludhiana | 65 | city 0–7 · Punjab farmland 7–60 · city 60–65 | ✓ matches |
| 23 | Ludhiana → Chandigarh | 106 | city 0–7 · Punjab farmland 7–92 · city 92–106 | ✓ matches |
| 24 | Chandigarh → Dehradun | 166 | city 0–15 · hills 15–153 · city 153–166 | ✓ matches |
| 25 | Dehradun → Meerut | 180 | city 0–14 · plains 14–175 · city 175–180 | ✓ matches |
| 26 | Meerut → Bareilly | 213 | city 0–7 · plains 7–208 · city 208–213 | ✓ matches |
| 27 | Bareilly → Kanpur | 273 | city 0–7 · plains 7–268 · city 268–273 | ✓ matches |
| 28 | Kanpur → Lucknow | 90 | city 0–7 · plains 7–76 · city 76–90 | ✓ matches |
| 29 | Lucknow → Prayagraj | 213 | city 0–14 · plains 14–208 · city 208–213 | ✓ matches |
| 30 | Prayagraj → Varanasi | 134 | city 0–7 · plains 7–120 · city 120–134 | ✓ matches |
| 31 | Varanasi → Patna | 259 | city 0–14 · plains 14–245 · city 245–259 | ✓ matches |
| 32 | Patna → Muzaffarpur | 76 | city 0–14 · plains 14–71 · city 71–76 | ✓ matches |
| 33 | Muzaffarpur → Kathmandu | 231 | city 0–8 · hills 8–218 · city 218–231 | ✓ matches |
| 34 | Kathmandu → Guwahati | 779 | city 0–14 · rice paddies 14–765 · city 765–779 | ✓ matches |
| 35 | Guwahati → Mandalay | 757 | city 0–14 · rice paddies 14–743 · city 743–757 | ✓ matches |
| 36 | Mandalay → Naypyidaw | 288 | city 0–14 · rice paddies 14–274 · city 274–288 | ✓ matches |
| 37 | Naypyidaw → Kunming | 1,124 | city 0–15 · plateau 15–1112 · city 1112–1124 | ✓ matches |
| 38 | Kunming → Chengdu | 743 | city 0–14 · rice paddies 14–729 · city 729–743 | ✓ matches |
| 39 | Chengdu → Chongqing | 369 | city 0–14 · mountains 14–355 · city 355–369 | ✓ matches |
| 40 | Chongqing → Wuhan | 892 | city 0–14 · rice paddies 14–878 · city 878–892 | ✓ matches |
| 41 | Wuhan → Zhengzhou | 550 | city 0–14 · rice paddies 14–536 · city 536–550 | ✓ matches |
| 42 | Zhengzhou → Xi'an | 540 | city 0–15 · plateau 15–528 · city 528–540 | ✓ matches |
| 43 | Xi'an → Lanzhou | 703 | city 0–14 · mountains 14–689 · city 689–703 | ✓ matches |
| 44 | Lanzhou → Xining | 272 | city 0–14 · mountains 14–266 · city 266–272 | ✓ matches |
| 45 | Xining → Hami | 1,164 | city 0–7 · sand dunes 7–1159 · city 1159–1164 | ✓ matches |
| 46 | Hami → Turpan | 416 | city 0–7 · sand dunes 7–411 · city 411–416 | ✓ matches |
| 47 | Turpan → Urumqi | 189 | city 0–7 · sand dunes 7–175 · city 175–189 | ✓ matches |
| 48 | Urumqi → Almaty | 1,213 | city 0–14 · mountains 14–1199 · city 1199–1213 | ✓ matches |
| 49 | Almaty → Bishkek | 268 | city 0–14 · mountains 14–254 · city 254–268 | ✓ matches |
| 50 | Bishkek → Shymkent | 488 | city 0–14 · steppe 14–474 · city 474–488 | ✓ matches |
| 51 | Shymkent → Tashkent | 139 | city 0–14 · steppe 14–125 · city 125–139 | ✓ matches |
| 52 | Tashkent → Dushanbe | 430 | city 0–14 · mountains 14–416 · city 416–430 | ✓ matches |
| 53 | Dushanbe → Samarkand | 234 | city 0–14 · steppe 14–220 · city 220–234 | ✓ matches |
| 54 | Samarkand → Voronezh | 2,967 | city 0–14 · European countryside 14–2962 · city 2962–2967 | ✓ matches |
| 55 | Voronezh → Kharkiv | 330 | city 0–7 · European countryside 7–316 · city 316–330 | ✓ matches |
| 56 | Kharkiv → Dnipro | 224 | city 0–14 · European countryside 14–219 · city 219–224 | ✓ matches |
| 57 | Dnipro → Kyiv | 467 | city 0–7 · European countryside 7–453 · city 453–467 | ✓ matches |
| 58 | Kyiv → Chișinău | 473 | city 0–14 · European countryside 14–459 · city 459–473 | ✓ matches |
| 59 | Chișinău → Bucharest | 423 | city 0–14 · European countryside 14–409 · city 409–423 | ✓ matches |
| 60 | Bucharest → Sofia | 348 | city 0–14 · European countryside 14–334 · city 334–348 | ✓ matches |
| 61 | Sofia → Belgrade | 386 | city 0–14 · European countryside 14–372 · city 372–386 | ✓ matches |
| 62 | Belgrade → Sarajevo | 250 | city 0–15 · hills 15–237 · city 237–250 | ✓ matches |
| 63 | Sarajevo → Zagreb | 342 | city 0–14 · European countryside 14–328 · city 328–342 | ✓ matches |
| 64 | Zagreb → Munich | 570 | city 0–16 · alpine 16–557 · city 557–570 | ✓ matches |
| 65 | Munich → Milan | 471 | city 0–16 · alpine 16–458 · city 458–471 | ✓ matches |
| 66 | Milan → Madrid | 1,485 | city 0–15 · plateau 15–1473 · city 1473–1485 | ✓ matches |
| 67 | Madrid → Paris | 1,242 | city 0–14 · European countryside 14–1228 · city 1228–1242 | ✓ matches |
| 68 | Paris → Frankfurt | 564 | city 0–14 · European countryside 14–550 · city 550–564 | ✓ matches |
| 69 | Frankfurt → Berlin | 500 | city 0–14 · European countryside 14–486 · city 486–500 | ✓ matches |
| 70 | Berlin → Prague | 331 | city 0–14 · European countryside 14–317 · city 317–331 | ✓ matches |
| 71 | Prague → Brno | 217 | city 0–14 · European countryside 14–212 · city 212–217 | ✓ matches |
| 72 | Brno → Vienna | 151 | city 0–8 · alpine 8–138 · city 138–151 | ✓ matches |
| 73 | Vienna → Bratislava | 65 | city 0–14 · European countryside 14–51 · city 51–65 | ✓ matches |
| 74 | Bratislava → Budapest | 190 | city 0–14 · European countryside 14–176 · city 176–190 | ✓ matches |
| 75 | Budapest → Kraków | 345 | city 0–14 · European countryside 14–331 · city 331–345 | ✓ matches |
| 76 | Kraków → Katowice | 82 | city 0–14 · European countryside 14–77 · city 77–82 | ✓ matches |
| 77 | Katowice → Łódź | 200 | city 0–7 · European countryside 7–195 · city 195–200 | ✓ matches |
| 78 | Łódź → Warsaw | 139 | city 0–7 · European countryside 7–125 · city 125–139 | ✓ matches |
| 79 | Warsaw → Minsk | 561 | city 0–14 · European countryside 14–547 · city 547–561 | ✓ matches |
| 80 | Minsk → Vilnius | 203 | city 0–14 · European countryside 14–189 · city 189–203 | ✓ matches |
| 81 | Vilnius → Riga | 309 | city 0–14 · European countryside 14–295 · city 295–309 | ✓ matches |
| 82 | Riga → St. Petersburg | 579 | city 0–14 · taiga forest 14–565 · city 565–579 | ✓ matches |
| 83 | St. Petersburg → Smolensk | 687 | city 0–14 · European countryside 14–682 · city 682–687 | ✓ matches |
| 84 | Smolensk → Tula | 431 | city 0–7 · European countryside 7–426 · city 426–431 | ✓ matches |
| 85 | Tula → Moscow | 206 | city 0–7 · taiga forest 7–192 · city 192–206 | ✓ matches |
| 86 | Moscow → Nizhny Novgorod | 469 | city 0–14 · taiga forest 14–455 · city 455–469 | ✓ matches |
| 87 | Nizhny Novgorod → Kazan | 385 | city 0–14 · taiga forest 14–371 · city 371–385 | ✓ matches |
| 88 | Kazan → Perm | 586 | city 0–14 · taiga forest 14–581 · city 581–586 | ✓ matches |
| 89 | Perm → Yekaterinburg | 346 | city 0–7 · taiga forest 7–332 · city 332–346 | ✓ matches |
| 90 | Yekaterinburg → Chelyabinsk | 228 | city 0–14 · steppe 14–223 · city 223–228 | ✓ matches |
| 91 | Chelyabinsk → Tyumen | 399 | city 0–7 · taiga forest 7–394 · city 394–399 | ✓ matches |
| 92 | Tyumen → Astana | 906 | city 0–7 · steppe 7–892 · city 892–906 | ✓ matches |
| 93 | Astana → Omsk | 523 | city 0–14 · steppe 14–509 · city 509–523 | ✓ matches |
| 94 | Omsk → Novosibirsk | 719 | city 0–14 · taiga forest 14–705 · city 705–719 | ✓ matches |
| 95 | Novosibirsk → Krasnoyarsk | 750 | city 0–14 · taiga forest 14–736 · city 736–750 | ✓ matches |
| 96 | Krasnoyarsk → Irkutsk | 1,002 | city 0–14 · taiga forest 14–988 · city 988–1002 | ✓ matches |
| 97 | Irkutsk → Chita | 743 | city 0–14 · taiga forest 14–738 · city 738–743 | ✓ matches |
| 98 | Chita → Ulaanbaatar | 776 | city 0–7 · steppe 7–762 · city 762–776 | ✓ matches |
| 99 | Ulaanbaatar → Taiyuan | 1,506 | city 0–15 · plateau 15–1501 · city 1501–1506 | ✓ matches |
| 100 | Taiyuan → Shijiazhuang | 204 | city 0–7 · rice paddies 7–199 · city 199–204 | ✓ matches |
| 101 | Shijiazhuang → Beijing | 311 | city 0–7 · rice paddies 7–297 · city 297–311 | ✓ matches |
| 102 | Beijing → Shenyang | 741 | city 0–14 · rice paddies 14–727 · city 727–741 | ✓ matches |
| 103 | Shenyang → Changchun | 320 | city 0–14 · steppe 14–315 · city 315–320 | ✓ matches |
| 104 | Changchun → Harbin | 283 | city 0–7 · taiga forest 7–269 · city 269–283 | ✓ matches |
| 105 | Harbin → Qiqihar | 312 | city 0–14 · steppe 14–307 · city 307–312 | ✓ matches |
| 106 | Qiqihar → Khabarovsk | 991 | city 0–7 · taiga forest 7–977 · city 977–991 | ✓ matches |
| 107 | Khabarovsk → Yakutsk | 1,775 | city 0–14 · polar ice 14–1761 · city 1761–1775 | ✓ matches |
| 108 | Yakutsk → Magadan | 1,380 | city 0–14 · taiga forest 14–1380 | ✓ matches |
| 109 | Magadan → Nome | 2,542 | polar ice 0–1595 · SEA BRIDGE 1595–1597 · polar ice 1597–1733 · SEA BRIDGE 1733–1763 · polar ice 1763–1968 · SEA BRIDGE 1968–1970 · polar ice 1970–2152 · SEA BRIDGE 2152–2155 · polar ice 2155–2536 · city 2536–2542 | ⚠ 4 km differ |
| 110 | Nome → Fairbanks | 991 | city 0–7 · taiga forest 7–245 · SEA BRIDGE 245–247 · taiga forest 247–986 · city 986–991 | ✓ matches |
| 111 | Fairbanks → Anchorage | 493 | city 0–7 · taiga forest 7–446 · SEA BRIDGE 446–453 · taiga forest 453–480 · city 480–493 | ✓ matches |
| 112 | Anchorage → Whitehorse | 1,121 | city 0–14 · mountains 14–1115 · city 1115–1121 | ✓ matches |
| 113 | Whitehorse → Yellowknife | 1,272 | city 0–7 · polar ice 7–1267 · city 1267–1272 | ✓ matches |
| 114 | Yellowknife → Edmonton | 1,170 | city 0–7 · prairie 7–1156 · city 1156–1170 | ✓ matches |
| 115 | Edmonton → Calgary | 379 | city 0–16 · alpine 16–366 · city 366–379 | ✓ matches |
| 116 | Calgary → Saskatoon | 619 | city 0–14 · prairie 14–614 · city 614–619 | ✓ matches |
| 117 | Saskatoon → Regina | 277 | city 0–7 · prairie 7–272 · city 272–277 | ✓ matches |
| 118 | Regina → Winnipeg | 633 | city 0–7 · prairie 7–619 · city 619–633 | ✓ matches |
| 119 | Winnipeg → Thunder Bay | 705 | city 0–14 · taiga forest 14–700 · city 700–705 | ✓ matches |
| 120 | Thunder Bay → Sudbury | 774 | city 0–7 · taiga forest 7–769 · city 769–774 | ✓ matches |
| 121 | Sudbury → Quebec City | 881 | city 0–7 · taiga forest 7–876 · SEA BRIDGE 876–879 · city 879–881 | ✓ matches |
| 122 | Quebec City → Montreal | 275 | city 0–7 · prairie 7–263 · city 263–275 | ✓ matches |
| 123 | Montreal → Ottawa | 196 | city 0–15 · prairie 15–97 · SEA BRIDGE 97–101 · prairie 101–182 · city 182–196 | ✓ matches |
| 124 | Ottawa → Toronto | 416 | city 0–14 · prairie 14–402 · city 402–416 | ✓ matches |
| 125 | Toronto → Buffalo | 110 | city 0–14 · prairie 14–105 · city 105–110 | ✓ matches |
| 126 | Buffalo → Cleveland | 329 | city 0–7 · prairie 7–315 · city 315–329 | ✓ matches |
| 127 | Cleveland → Detroit | 171 | city 0–14 · prairie 14–157 · city 157–171 | ✓ matches |
| 128 | Detroit → Columbus | 311 | city 0–14 · prairie 14–306 · city 306–311 | ✓ matches |
| 129 | Columbus → Cincinnati | 190 | city 0–7 · prairie 7–185 · city 185–190 | ✓ matches |
| 130 | Cincinnati → Indianapolis | 189 | city 0–7 · prairie 7–175 · city 175–189 | ✓ matches |
| 131 | Indianapolis → Louisville | 204 | city 0–14 · prairie 14–199 · city 199–204 | ✓ matches |
| 132 | Louisville → Nashville | 294 | city 0–7 · prairie 7–280 · city 280–294 | ✓ matches |
| 133 | Nashville → Atlanta | 407 | city 0–14 · prairie 14–393 · city 393–407 | ✓ matches |
| 134 | Atlanta → Memphis | 640 | city 0–14 · prairie 14–635 · city 635–640 | ✓ matches |
| 135 | Memphis → St. Louis | 456 | city 0–7 · prairie 7–442 · city 442–456 | ✓ matches |
| 136 | St. Louis → Chicago | 498 | city 0–14 · prairie 14–484 · city 484–498 | ✓ matches |
| 137 | Chicago → Milwaukee | 155 | city 0–14 · prairie 14–150 · city 150–155 | ✓ matches |
| 138 | Milwaukee → Minneapolis | 566 | city 0–7 · prairie 7–552 · city 552–566 | ✓ matches |
| 139 | Minneapolis → Des Moines | 446 | city 0–14 · prairie 14–441 · city 441–446 | ✓ matches |
| 140 | Des Moines → Omaha | 232 | city 0–7 · prairie 7–227 · city 227–232 | ✓ matches |
| 141 | Omaha → Kansas City | 314 | city 0–7 · prairie 7–300 · city 300–314 | ✓ matches |
| 142 | Kansas City → Tulsa | 413 | city 0–14 · prairie 14–408 · city 408–413 | ✓ matches |
| 143 | Tulsa → Oklahoma City | 186 | city 0–7 · prairie 7–172 · city 172–186 | ✓ matches |
| 144 | Oklahoma City → Denver | 1,136 | city 0–14 · mountains 14–1122 · city 1122–1136 | ✓ matches |
| 145 | Denver → Salt Lake City | 834 | city 0–14 · mountains 14–820 · city 820–834 | ✓ matches |
| 146 | Salt Lake City → Phoenix | 960 | city 0–14 · sand dunes 14–946 · city 946–960 | ✓ matches |
| 147 | Phoenix → Albuquerque | 625 | city 0–14 · sand dunes 14–611 · city 611–625 | ✓ matches |
| 148 | Albuquerque → Fort Worth | 1,059 | city 0–14 · prairie 14–1054 · city 1054–1059 | ✓ matches |
| 149 | Fort Worth → Dallas | 58 | city 0–7 · prairie 7–44 · city 44–58 | ✓ matches |
| 150 | Dallas → Austin | 346 | city 0–14 · prairie 14–332 · city 332–346 | ✓ matches |
| 151 | Austin → San Antonio | 141 | city 0–14 · prairie 14–136 · city 136–141 | ✓ matches |
| 152 | San Antonio → Monterrey | 533 | city 0–7 · prairie 7–519 · city 519–533 | ✓ matches |
| 153 | Monterrey → Saltillo | 93 | city 0–15 · plateau 15–88 · city 88–93 | ✓ matches |
| 154 | Saltillo → San Luis Potosí | 454 | city 0–7 · plateau 7–449 · city 449–454 | ✓ matches |
| 155 | San Luis Potosí → Guadalajara | 370 | city 0–7 · plateau 7–358 · city 358–370 | ✓ matches |
| 156 | Guadalajara → León | 226 | city 0–15 · plateau 15–221 · city 221–226 | ✓ matches |
| 157 | León → Querétaro | 184 | city 0–7 · plateau 7–179 · city 179–184 | ✓ matches |
| 158 | Querétaro → Toluca | 205 | city 0–7 · plateau 7–200 · city 200–205 | ✓ matches |
| 159 | Toluca → Mexico City | 73 | city 0–7 · plateau 7–61 · city 61–73 | ✓ matches |
| 160 | Mexico City → Puebla | 132 | city 0–15 · plateau 15–127 · city 127–132 | ✓ matches |
| 161 | Puebla → Guatemala City | 1,337 | city 0–6 · mountains 6–1323 · city 1323–1337 | ✓ matches |
| 162 | Guatemala City → San Salvador | 243 | city 0–14 · mountains 14–229 · city 229–243 | ✓ matches |
| 163 | San Salvador → Tegucigalpa | 313 | city 0–14 · mountains 14–299 · city 299–313 | ✓ matches |
| 164 | Tegucigalpa → Managua | 301 | city 0–15 · tropical forest 15–289 · city 289–301 | ✓ matches |
| 165 | Managua → San José | 423 | city 0–15 · tropical forest 15–411 · city 411–423 | ✓ matches |
| 166 | San José → Panama City | 639 | city 0–14 · tropical forest 14–268 · SEA BRIDGE 268–299 · tropical forest 299–625 · city 625–639 | ✓ matches |
| 167 | Panama City → Medellín | 689 | city 0–17 · hills 17–677 · city 677–689 | ✓ matches |
| 168 | Medellín → Bogotá | 334 | city 0–14 · mountains 14–320 · city 320–334 | ✓ matches |
| 169 | Bogotá → Cali | 399 | city 0–16 · hills 16–386 · city 386–399 | ✓ matches |
| 170 | Cali → Quito | 640 | city 0–14 · mountains 14–626 · city 626–640 | ✓ matches |
| 171 | Quito → Cuenca | 432 | city 0–14 · mountains 14–426 · city 426–432 | ✓ matches |
| 172 | Cuenca → Cusco | 1,835 | city 0–8 · hills 8–1830 · city 1830–1835 | ✓ matches |
| 173 | Cusco → Arequipa | 453 | city 0–6 · mountains 6–447 · city 447–453 | ✓ matches |
| 174 | Arequipa → La Paz | 507 | city 0–6 · mountains 6–493 · city 493–507 | ✓ matches |
| 175 | La Paz → Cochabamba | 328 | city 0–14 · mountains 14–322 · city 322–328 | ✓ matches |
| 176 | Cochabamba → Sucre | 288 | city 0–6 · mountains 6–282 · city 282–288 | ✓ matches |
| 177 | Sucre → Santa Cruz | 326 | city 0–7 · tropical forest 7–314 · city 314–326 | ✓ matches |
| 178 | Santa Cruz → Asunción | 1,196 | city 0–14 · prairie 14–1182 · city 1182–1196 | ✓ matches |
| 179 | Asunción → Corrientes | 325 | city 0–14 · prairie 14–320 · city 320–325 | ✓ matches |
| 180 | Corrientes → Resistencia | 19 | city | ✓ matches |
| 181 | Resistencia → Córdoba | 788 | city 0–7 · prairie 7–774 · city 774–788 | ✓ matches |
| 182 | Córdoba → Mendoza | 654 | city 0–14 · mountains 14–640 · city 640–654 | ✓ matches |
| 183 | Mendoza → Rosario | 901 | city 0–14 · prairie 14–896 · city 896–901 | ✓ matches |
| 184 | Rosario → Buenos Aires | 329 | city 0–7 · prairie 7–315 · city 315–329 | ✓ matches |
| 185 | Buenos Aires → Montevideo | 243 | city 0–14 · prairie 14–63 · SEA BRIDGE 63–78 · prairie 78–229 · city 229–243 | ✓ matches |
| 186 | Montevideo → Porto Alegre | 840 | city 0–14 · prairie 14–825 · SEA BRIDGE 825–833 · city 833–840 | ✓ matches |
| 187 | Porto Alegre → Curitiba | 683 | city 0–15 · tropical forest 15–671 · city 671–683 | ✓ matches |
| 188 | Curitiba → São Paulo | 424 | city 0–15 · tropical forest 15–412 · city 412–424 | ✓ matches |
| 189 | São Paulo → Campinas | 105 | city 0–15 · tropical forest 15–100 · city 100–105 | ✓ matches |
| 190 | Campinas → Belo Horizonte | 579 | city 0–7 · plateau 7–567 · city 567–579 | ✓ matches |
| 191 | Belo Horizonte → Goiânia | 833 | city 0–15 · plateau 15–828 · city 828–833 | ✓ matches |
| 192 | Goiânia → Brasília | 223 | city 0–7 · plateau 7–211 · city 211–223 | ✓ matches |
| 193 | Brasília → Natal | 2,093 | city 0–14 · savanna 14–2093 | ✓ matches |
| 194 | Natal → Dakar | 3,125 | savanna 0–4 · UNDERSEA TUNNEL 4–3123 · savanna 3123–3125 | ✓ matches |
| 195 | Dakar → Bamako | 1,237 | savanna 0–12 · SEA BRIDGE 12–40 · savanna 40–1223 · city 1223–1237 | ✓ matches |
| 196 | Bamako → Ouagadougou | 831 | city 0–14 · savanna 14–817 · city 817–831 | ✓ matches |
| 197 | Ouagadougou → Niamey | 488 | city 0–14 · sand dunes 14–474 · city 474–488 | ✓ matches |
| 198 | Niamey → Kano | 844 | city 0–14 · savanna 14–830 · city 830–844 | ✓ matches |
| 199 | Kano → Abuja | 432 | city 0–15 · tropical forest 15–420 · city 420–432 | ✓ matches |
| 200 | Abuja → Yaoundé | 911 | city 0–15 · tropical forest 15–899 · city 899–911 | ✓ matches |
| 201 | Yaoundé → Brazzaville | 1,245 | city 0–15 · tropical forest 15–1233 · city 1233–1245 | ✓ matches |
| 202 | Brazzaville → Kinshasa | 24 | city 0–7 · tropical forest 7–19 · city 19–24 | ✓ matches |
| 203 | Kinshasa → Windhoek | 2,530 | city 0–15 · plateau 15–2518 · city 2518–2530 | ✓ matches |
| 204 | Windhoek → Gaborone | 1,162 | city 0–15 · plateau 15–1150 · city 1150–1162 | ✓ matches |
| 205 | Gaborone → Bloemfontein | 625 | city 0–15 · plateau 15–613 · city 613–625 | ✓ matches |
| 206 | Bloemfontein → Johannesburg | 465 | city 0–15 · plateau 15–453 · city 453–465 | ✓ matches |
| 207 | Johannesburg → Pretoria | 65 | city 0–15 · plateau 15–53 · city 53–65 | ✓ matches |
| 208 | Pretoria → Polokwane | 285 | city 0–14 · savanna 14–280 · city 280–285 | ✓ matches |
| 209 | Polokwane → Bulawayo | 503 | city 0–7 · savanna 7–498 · city 498–503 | ✓ matches |
| 210 | Bulawayo → Harare | 432 | city 0–7 · savanna 7–418 · city 418–432 | ✓ matches |
| 211 | Harare → Lusaka | 470 | city 0–14 · savanna 14–456 · city 456–470 | ✓ matches |
| 212 | Lusaka → Lubumbashi | 501 | city 0–14 · savanna 14–487 · city 487–501 | ✓ matches |
| 213 | Lubumbashi → Ndola | 226 | city 0–14 · savanna 14–221 · city 221–226 | ✓ matches |
| 214 | Ndola → Lilongwe | 670 | city 0–7 · savanna 7–656 · city 656–670 | ✓ matches |
| 215 | Lilongwe → Dodoma | 1,054 | city 0–14 · savanna 14–1040 · city 1040–1054 | ✓ matches |
| 216 | Dodoma → Nairobi | 776 | city 0–14 · mountains 14–762 · city 762–776 | ✓ matches |
| 217 | Nairobi → Bujumbura | 1,119 | city 0–16 · hills 16–1106 · city 1106–1119 | ✓ matches |
| 218 | Bujumbura → Kigali | 232 | city 0–16 · hills 16–219 · city 219–232 | ✓ matches |
| 219 | Kigali → Kampala | 473 | city 0–15 · tropical forest 15–461 · city 461–473 | ✓ matches |
| 220 | Kampala → Juba | 641 | city 0–15 · tropical forest 15–629 · city 629–641 | ✓ matches |
| 221 | Juba → Addis Ababa | 1,283 | city 0–14 · mountains 14–1269 · city 1269–1283 | ✓ matches |
| 222 | Addis Ababa → Khartoum | 1,161 | city 0–14 · sand dunes 14–1147 · city 1147–1161 | ✓ matches |
| 223 | Khartoum → Omdurman | 21 | city | ✓ matches |
| 224 | Omdurman → Aswan | 1,110 | city 0–7 · sand dunes 7–1105 · city 1105–1110 | ✓ matches |
| 225 | Aswan → Luxor | 212 | city 0–7 · river valley 7–207 · city 207–212 | ✓ matches |
| 226 | Luxor → Cairo | 594 | city 0–7 · river valley 7–580 · city 580–594 | ✓ matches |
| 227 | Cairo → Jerusalem / Ramallah | 531 | city 0–15 · plateau 15–519 · city 519–531 | ✓ matches |
| 228 | Jerusalem / Ramallah → Amman | 88 | city 0–15 · plateau 15–76 · city 76–88 | ✓ matches |
| 229 | Amman → Damascus | 208 | city 0–14 · European countryside 14–194 · city 194–208 | ✓ matches |
| 230 | Damascus → Konya | 743 | city 0–16 · plateau 16–737 · city 737–743 | ✓ matches |
| 231 | Konya → Istanbul | 543 | city 0–7 · European countryside 7–529 · city 529–532 · SEA BRIDGE 532–543 | ✓ matches |
| 232 | Istanbul → Ankara | 437 | SEA BRIDGE 0–17 · plateau 17–425 · city 425–437 | ✓ matches |
| 233 | Ankara → Adana | 460 | city 0–14 · European countryside 14–455 · city 455–460 | ✓ matches |
| 234 | Adana → Aleppo | 218 | city 0–7 · European countryside 7–75 · SEA BRIDGE 75–98 · European countryside 98–213 · city 213–218 | ✓ matches |
| 235 | Aleppo → Gaziantep | 139 | city 0–6 · mountains 6–133 · city 133–139 | ✓ matches |
| 236 | Gaziantep → Mosul | 612 | city 0–7 · river valley 7–607 · city 607–612 | ✓ matches |
| 237 | Mosul → Erbil | 95 | city 0–7 · river valley 7–81 · city 81–95 | ✓ matches |
| 238 | Erbil → Tabriz | 408 | city 0–14 · mountains 14–394 · city 394–408 | ✓ matches |
| 239 | Tabriz → Baghdad | 659 | city 0–14 · river valley 14–645 · city 645–659 | ✓ matches |
| 240 | Baghdad → Riyadh | 1,159 | city 0–14 · sand dunes 14–1159 | ✓ matches |
| 241 | Riyadh → Shiraz | 946 | plateau 0–465 · UNDERSEA TUNNEL 465–728 · plateau 728–932 · city 932–946 | ✓ matches |
| 242 | Shiraz → Isfahan | 439 | city 0–15 · plateau 15–427 · city 427–439 | ✓ matches |
| 243 | Isfahan → Qom | 291 | city 0–15 · plateau 15–286 · city 286–291 | ✓ matches |
| 244 | Qom → Tehran | 157 | city 0–7 · plateau 7–145 · city 145–157 | ✓ matches |
| 245 | Tehran → Ashgabat | 787 | city 0–14 · sand dunes 14–773 · city 773–787 | ✓ matches |
| 246 | Ashgabat → Mashhad | 271 | city 0–15 · plateau 15–259 · city 259–271 | ✓ matches |
| 247 | Mashhad → Herat | 448 | city 0–14 · mountains 14–434 · city 434–448 | ✓ matches |
| 248 | Herat → Kandahar | 624 | city 0–14 · mountains 14–618 · city 618–624 | ✓ matches |
| 249 | Kandahar → Quetta | 282 | city 0–6 · mountains 6–268 · city 268–282 | ✓ matches |
| 250 | Quetta → Zhob | 377 | city 0–14 · mountains 14–371 · city 371–377 | ✓ matches |
| 251 | Zhob → Dera Ismail Khan | 174 | city 0–7 · Punjab farmland 7–169 · city 169–174 | ✓ matches |
| 252 | Dera Ismail Khan → Multan | 230 | city 0–7 · Punjab farmland 7–216 · city 216–230 | ✓ matches |
| 253 | Multan → Hyderabad (Sindh) | 724 | city 0–14 · river valley 14–710 · city 710–724 | ✓ matches |
| 254 | Hyderabad (Sindh) → Jodhpur | 560 | city 0–14 · desert 14–555 · city 555–560 | ✓ matches |
| 255 | Jodhpur → Jaipur | 336 | city 0–7 · desert 7–322 · city 322–336 | ✓ matches |
| 256 | Jaipur → Kota | 228 | city 0–14 · desert 14–223 · city 223–228 | ✓ matches |
| 257 | Kota → Udaipur | 290 | city 0–8 · hills 8–277 · city 277–290 | ✓ matches |
| 258 | Udaipur → Ahmedabad | 248 | city 0–14 · plains 14–234 · city 234–248 | ✓ matches |
| 259 | Ahmedabad → Vadodara | 118 | city 0–14 · plains 14–113 · city 113–118 | ✓ matches |
| 260 | Vadodara → Surat | 156 | city 0–7 · plains 7–142 · city 142–156 | ✓ matches |
| 261 | Surat → Mumbai BKC | 276 | city 0–16 · plains 16–244 · SEA BRIDGE 244–246 · plains 246–262 · city 262–276 | ✓ matches |

## W16 · Double World Loop (2,91,841 km, 484 legs)

| # | From → To | km | Terrain along the leg | Map check |
|---|---|---:|---|---|
| 1 | Mumbai CSMT → Goa | 499 | city 0–15 · coastal land 15–488 · city 488–497 · SEA BRIDGE 497–499 | ✓ matches |
| 2 | Goa → Mangaluru | 361 | city 0–14 · coastal land 14–356 · city 356–361 | ✓ matches |
| 3 | Mangaluru → Kozhikode | 262 | city 0–7 · Kerala backwaters 7–257 · city 257–262 | ✓ matches |
| 4 | Kozhikode → Kochi | 196 | city 0–7 · Kerala backwaters 7–186 · city 186–192 · SEA BRIDGE 192–196 | ✓ matches |
| 5 | Kochi → Thiruvananthapuram | 217 | city 0–15 · Kerala backwaters 15–52 · SEA BRIDGE 52–54 · Kerala backwaters 54–207 · city 207–217 | ✓ matches |
| 6 | Thiruvananthapuram → Colombo | 438 | city 0–14 · tropical forest 14–100 · UNDERSEA TUNNEL 100–102 · SEA BRIDGE 102–131 · UNDERSEA TUNNEL 131–436 · city 436–438 | ✓ matches |
| 7 | Colombo → Chennai | 784 | city 0–15 · South Indian plains 15–327 · UNDERSEA TUNNEL 327–331 · South Indian plains 331–355 · UNDERSEA TUNNEL 355–424 · South Indian plains 424–771 · city 771–784 | ✓ matches |
| 8 | Chennai → Nellore | 182 | city 0–15 · South Indian plains 15–178 · city 178–182 | ✓ matches |
| 9 | Nellore → Visakhapatnam | 609 | city 0–7 · East Asian farmland 7–218 · SEA BRIDGE 218–220 · East Asian farmland 220–596 · city 596–609 | ✓ matches |
| 10 | Visakhapatnam → Bhubaneswar | 487 | city 0–15 · East Asian farmland 15–383 · SEA BRIDGE 383–387 · East Asian farmland 387–475 · city 475–487 | ✓ matches |
| 11 | Bhubaneswar → Kolkata | 444 | city 0–17 · East Asian farmland 17–430 · city 430–444 | ✓ matches |
| 12 | Kolkata → Dhaka | 306 | city 0–15 · East Asian farmland 15–294 · city 294–306 | ✓ matches |
| 13 | Dhaka → Chittagong | 261 | city 0–14 · East Asian farmland 14–256 · city 256–261 | ✓ matches |
| 14 | Chittagong → Yangon | 940 | city 0–10 · SEA BRIDGE 10–20 · hills 20–376 · rice paddies 376–928 · city 928–940 | ✓ matches |
| 15 | Yangon → Bangkok | 681 | city 0–16 · rice paddies 16–668 · city 668–681 | ✓ matches |
| 16 | Bangkok → Kuala Lumpur | 1,485 | city 0–16 · tropical forest 16–1471 · city 1471–1485 | ✓ matches |
| 17 | Kuala Lumpur → Singapore | 386 | city 0–15 · tropical forest 15–386 | ✓ matches |
| 18 | Singapore → Jakarta | 1,094 | tropical forest 0–5 · UNDERSEA TUNNEL 5–495 · SEA BRIDGE 495–497 · tropical forest 497–504 · SEA BRIDGE 504–552 · tropical forest 552–766 · UNDERSEA TUNNEL 766–1077 · tropical forest 1077–1080 · city 1080–1094 | ✓ matches |
| 19 | Jakarta → Semarang | 476 | city 0–14 · rice paddies 14–471 · city 471–476 | ✓ matches |
| 20 | Semarang → Surabaya | 305 | city 0–7 · rice paddies 7–291 · city 291–305 | ✓ matches |
| 21 | Surabaya → Denpasar | 363 | city 0–14 · rice paddies 14–32 · SEA BRIDGE 32–35 · rice paddies 35–249 · SEA BRIDGE 249–257 · rice paddies 257–350 · city 350–363 | ✓ matches |
| 22 | Denpasar → Kupang | 1,063 | city 0–11 · UNDERSEA TUNNEL 11–14 · SEA BRIDGE 14–90 · tropical forest 90–164 · SEA BRIDGE 164–200 · tropical forest 200–261 · UNDERSEA TUNNEL 261–263 · SEA BRIDGE 263–502 · tropical forest 502–633 · UNDERSEA TUNNEL 633–1061 · tropical forest 1061–1063 | ✓ matches |
| 23 | Kupang → Dili | 335 | tropical forest | ✓ matches |
| 24 | Dili → Darwin | 795 | tropical forest 0–95 · UNDERSEA TUNNEL 95–795 | ✓ matches |
| 25 | Darwin → Broome | 1,306 | city 0–15 · outback 15–339 · SEA BRIDGE 339–341 · outback 341–369 · SEA BRIDGE 369–382 · outback 382–1146 · SEA BRIDGE 1146–1149 · outback 1149–1300 · city 1300–1306 | ✓ matches |
| 26 | Broome → Perth | 1,985 | city 0–5 · SEA BRIDGE 5–52 · outback 52–1971 · city 1971–1985 | ✓ matches |
| 27 | Perth → Mandurah | 77 | city 0–14 · Mediterranean 14–72 · city 72–77 | ✓ matches |
| 28 | Mandurah → Adelaide | 2,511 | city 0–9 · outback 9–1552 · SEA BRIDGE 1552–1555 · outback 1555–2239 · SEA BRIDGE 2239–2248 · outback 2248–2498 · city 2498–2511 | ✓ matches |
| 29 | Adelaide → Geelong | 740 | city 0–14 · prairie 14–735 · city 735–740 | ✓ matches |
| 30 | Geelong → Melbourne | 76 | city 0–7 · prairie 7–76 | ✓ matches |
| 31 | Melbourne → Dunedin | 2,448 | alpine 0–199 · UNDERSEA TUNNEL 199–2155 · alpine 2155–2435 · city 2435–2448 | ✓ matches |
| 32 | Dunedin → Christchurch | 366 | city 0–16 · European countryside 16–309 · SEA BRIDGE 309–317 · European countryside 317–366 | ✓ matches |
| 33 | Christchurch → Wellington | 402 | alpine 0–13 · UNDERSEA TUNNEL 13–15 · alpine 15–38 · UNDERSEA TUNNEL 38–40 · alpine 40–355 · SEA BRIDGE 355–395 · city 395–402 | ✓ matches |
| 34 | Wellington → Auckland | 666 | city 0–15 · alpine 15–666 | ✓ matches |
| 35 | Auckland → Wollongong | 2,285 | Mediterranean 0–34 · UNDERSEA TUNNEL 34–2285 | ✓ matches |
| 36 | Wollongong → Sydney | 82 | city 0–7 · Mediterranean 7–63 · SEA BRIDGE 63–68 · city 68–82 | ✓ matches |
| 37 | Sydney → Newcastle (NSW) | 138 | city 0–15 · Mediterranean 15–133 · city 133–138 | ✓ matches |
| 38 | Newcastle (NSW) → Gold Coast | 670 | city 0–7 · Mediterranean 7–665 · city 665–670 | ✓ matches |
| 39 | Gold Coast → Brisbane | 84 | city 0–7 · Mediterranean 7–70 · city 70–84 | ✓ matches |
| 40 | Brisbane → Townsville | 1,388 | city 0–15 · tropical forest 15–1383 · city 1383–1388 | ✓ matches |
| 41 | Townsville → Cairns | 354 | city 0–7 · tropical forest 7–354 | ✓ matches |
| 42 | Cairns → Port Moresby | 968 | tropical forest 0–5 · UNDERSEA TUNNEL 5–957 · tropical forest 957–968 | ✓ matches |
| 43 | Port Moresby → Davao | 3,411 | tropical forest 0–1549 · UNDERSEA TUNNEL 1549–3278 · tropical forest 3278–3398 · city 3398–3411 | ✓ matches |
| 44 | Davao → Cebu | 456 | city 0–14 · tropical forest 14–206 · UNDERSEA TUNNEL 206–456 | ✓ matches |
| 45 | Cebu → Manila | 671 | tropical forest 0–35 · UNDERSEA TUNNEL 35–38 · SEA BRIDGE 38–178 · tropical forest 178–190 · SEA BRIDGE 190–270 · UNDERSEA TUNNEL 270–554 · tropical forest 554–671 | ✓ matches |
| 46 | Manila → Ho Chi Minh City | 1,721 | rice paddies 0–112 · UNDERSEA TUNNEL 112–1432 · rice paddies 1432–1708 · city 1708–1721 | ✓ matches |
| 47 | Ho Chi Minh City → Da Nang | 739 | city 0–15 · coastal land 15–734 · city 734–739 | ✓ matches |
| 48 | Da Nang → Huế | 97 | city 0–7 · coastal land 7–92 · city 92–97 | ✓ matches |
| 49 | Huế → Hanoi | 637 | city 0–6 · rice paddies 6–624 · city 624–637 | ✓ matches |
| 50 | Hanoi → Guangzhou | 942 | city 0–14 · rice paddies 14–341 · SEA BRIDGE 341–358 · rice paddies 358–928 · city 928–942 | ✓ matches |
| 51 | Guangzhou → Hong Kong | 159 | city 0–15 · coastal land 15–146 · city 146–159 | ✓ matches |
| 52 | Hong Kong → Xiamen | 569 | city 0–14 · coastal land 14–569 | ✓ matches |
| 53 | Xiamen → Taipei | 403 | coastal land 0–4 · UNDERSEA TUNNEL 4–57 · coastal land 57–77 · UNDERSEA TUNNEL 77–339 · coastal land 339–403 | ✓ matches |
| 54 | Taipei → Shanghai | 756 | rice paddies 0–33 · UNDERSEA TUNNEL 33–397 · rice paddies 397–423 · UNDERSEA TUNNEL 423–449 · rice paddies 449–497 · SEA BRIDGE 497–506 · rice paddies 506–625 · UNDERSEA TUNNEL 625–706 · rice paddies 706–743 · city 743–756 | ✓ matches |
| 55 | Shanghai → Qingdao | 668 | city 0–15 · coastal land 15–87 · SEA BRIDGE 87–89 · coastal land 89–651 · SEA BRIDGE 651–653 · coastal land 653–662 · city 662–668 | ✓ matches |
| 56 | Qingdao → Tianjin | 531 | city 0–7 · rice paddies 7–20 · SEA BRIDGE 20–22 · rice paddies 22–518 · city 518–531 | ✓ matches |
| 57 | Tianjin → Dalian | 433 | city 0–14 · coastal land 14–166 · UNDERSEA TUNNEL 166–398 · coastal land 398–428 · city 428–433 | ✓ matches |
| 58 | Dalian → Pyongyang | 467 | city 0–6 · hills 6–401 · SEA BRIDGE 401–403 · hills 403–453 · city 453–467 | ✓ matches |
| 59 | Pyongyang → Seoul | 253 | city 0–15 · hills 15–240 · city 240–253 | ✓ matches |
| 60 | Seoul → Busan | 424 | city 0–16 · hills 16–424 | ✓ matches |
| 61 | Busan → Fukuoka | 245 | hills 0–7 · UNDERSEA TUNNEL 7–236 · city 236–245 | ✓ matches |
| 62 | Fukuoka → Osaka | 630 | city 0–15 · hills 15–78 · UNDERSEA TUNNEL 78–173 · hills 173–238 · SEA BRIDGE 238–261 · hills 261–618 · city 618–630 | ✓ matches |
| 63 | Osaka → Nagoya | 182 | city 0–16 · hills 16–169 · city 169–182 | ✓ matches |
| 64 | Nagoya → Tokyo | 335 | city 0–16 · hills 16–322 · city 322–335 | ✓ matches |
| 65 | Tokyo → Sendai | 374 | city 0–15 · coastal land 15–374 | ✓ matches |
| 66 | Sendai → Sapporo | 667 | hills 0–435 · UNDERSEA TUNNEL 435–595 · hills 595–667 | ✓ matches |
| 67 | Sapporo → Vladivostok | 841 | taiga forest 0–79 · UNDERSEA TUNNEL 79–563 · taiga forest 563–827 · city 827–841 | ✓ matches |
| 68 | Vladivostok → Khabarovsk | 761 | city 0–15 · taiga forest 15–756 · city 756–761 | ✓ matches |
| 69 | Khabarovsk → Magadan | 1,864 | city 0–6 · taiga forest 6–1119 · polar ice 1119–1864 | ✓ matches |
| 70 | Magadan → Nome | 2,542 | polar ice 0–1595 · SEA BRIDGE 1595–1597 · polar ice 1597–1733 · SEA BRIDGE 1733–1763 · polar ice 1763–1968 · SEA BRIDGE 1968–1970 · polar ice 1970–2152 · SEA BRIDGE 2152–2155 · polar ice 2155–2536 · city 2536–2542 | ⚠ 4 km differ |
| 71 | Nome → Anchorage | 1,020 | city 0–6 · taiga forest 6–220 · SEA BRIDGE 220–222 · taiga forest 222–1008 · city 1008–1020 | ✓ matches |
| 72 | Anchorage → Vancouver | 2,736 | city 0–17 · alpine 17–136 · SEA BRIDGE 136–138 · alpine 138–1369 · coastal land 1369–2723 · city 2723–2736 | ✓ matches |
| 73 | Vancouver → Seattle | 237 | city 0–15 · coastal land 15–224 · city 224–237 | ✓ matches |
| 74 | Seattle → Portland | 286 | city 0–15 · coastal land 15–281 · city 281–286 | ✓ matches |
| 75 | Portland → San Francisco Bay | 1,083 | city 0–7 · coastal land 7–1012 · SEA BRIDGE 1012–1027 · coastal land 1027–1071 · city 1071–1083 | ✓ matches |
| 76 | San Francisco Bay → Los Angeles | 636 | city 0–15 · coastal land 15–624 · city 624–636 | ✓ matches |
| 77 | Los Angeles → San Diego | 218 | city 0–14 · coastal land 14–213 · city 213–218 | ✓ matches |
| 78 | San Diego → Tijuana | 32 | city 0–7 · coastal land 7–27 · city 27–32 | ✓ matches |
| 79 | Tijuana → Hermosillo | 820 | city 0–7 · sand dunes 7–458 · SEA BRIDGE 458–469 · sand dunes 469–816 · city 816–820 | ✓ matches |
| 80 | Hermosillo → Mazatlán | 965 | city 0–7 · coastal land 7–960 · city 960–965 | ✓ matches |
| 81 | Mazatlán → Acapulco | 1,207 | city 0–7 · coastal land 7–1202 · city 1202–1207 | ✓ matches |
| 82 | Acapulco → Guatemala City | 1,437 | city 0–8 · mountains 8–1424 · city 1424–1437 | ✓ matches |
| 83 | Guatemala City → San Salvador | 244 | city 0–14 · mountains 14–230 · city 230–244 | ✓ matches |
| 84 | San Salvador → Managua | 459 | city 0–16 · tropical forest 16–243 · SEA BRIDGE 243–278 · tropical forest 278–446 · city 446–459 | ✓ matches |
| 85 | Managua → San José | 423 | city 0–15 · tropical forest 15–411 · city 411–423 | ✓ matches |
| 86 | San José → Panama City | 639 | city 0–14 · tropical forest 14–268 · SEA BRIDGE 268–299 · tropical forest 299–625 · city 625–639 | ✓ matches |
| 87 | Panama City → Buenaventura | 788 | city 0–16 · tropical forest 16–193 · SEA BRIDGE 193–197 · tropical forest 197–784 · city 784–788 | ✓ matches |
| 88 | Buenaventura → Guayaquil | 932 | city 0–7 · tropical forest 7–920 · city 920–932 | ✓ matches |
| 89 | Guayaquil → Trujillo | 788 | city 0–14 · SEA BRIDGE 14–16 · sand dunes 16–70 · SEA BRIDGE 70–86 · sand dunes 86–783 · city 783–788 | ✓ matches |
| 90 | Trujillo → Lima | 577 | city 0–7 · sand dunes 7–563 · city 563–577 | ✓ matches |
| 91 | Lima → Arica | 1,198 | city 0–14 · sand dunes 14–1193 · city 1193–1198 | ✓ matches |
| 92 | Arica → Antofagasta | 679 | city 0–7 · sand dunes 7–674 · city 674–679 | ✓ matches |
| 93 | Antofagasta → Valparaíso | 1,241 | city 0–7 · Mediterranean 7–1236 · city 1236–1241 | ✓ matches |
| 94 | Valparaíso → Santiago | 117 | city 0–7 · Mediterranean 7–103 · city 103–117 | ✓ matches |
| 95 | Santiago → Puerto Montt | 1,234 | city 0–14 · alpine 14–1229 · city 1229–1234 | ✓ matches |
| 96 | Puerto Montt → Punta Arenas | 1,662 | city 0–7 · alpine 7–17 · SEA BRIDGE 17–52 · alpine 52–998 · polar ice 998–1662 | ✓ matches |
| 97 | Punta Arenas → Ushuaia | 282 | polar ice 0–2 · UNDERSEA TUNNEL 2–95 · polar ice 95–280 · city 280–282 | ✓ matches |
| 98 | Ushuaia → Bahía Blanca | 2,176 | city 0–7 · prairie 7–299 · SEA BRIDGE 299–310 · prairie 310–615 · SEA BRIDGE 615–617 · prairie 617–2172 · city 2172–2176 | ✓ matches |
| 99 | Bahía Blanca → La Plata | 674 | city 0–7 · prairie 7–669 · city 669–674 | ✓ matches |
| 100 | La Plata → Buenos Aires | 63 | city 0–7 · prairie 7–50 · city 50–63 | ✓ matches |
| 101 | Buenos Aires → Montevideo | 235 | city 0–15 · prairie 15–61 · SEA BRIDGE 61–76 · prairie 76–223 · city 223–235 | ✓ matches |
| 102 | Montevideo → Porto Alegre | 840 | city 0–14 · prairie 14–825 · SEA BRIDGE 825–833 · city 833–840 | ✓ matches |
| 103 | Porto Alegre → Curitiba | 711 | city 0–16 · hills 16–706 · city 706–711 | ✓ matches |
| 104 | Curitiba → São Paulo | 441 | city 0–8 · hills 8–428 · city 428–441 | ✓ matches |
| 105 | São Paulo → Rio de Janeiro | 440 | city 0–15 · coastal land 15–426 · city 426–440 | ✓ matches |
| 106 | Rio de Janeiro → Vitória | 500 | city 0–15 · coastal land 15–495 · city 495–500 | ✓ matches |
| 107 | Vitória → Salvador | 1,026 | city 0–6 · coastal land 6–1012 · city 1012–1026 | ✓ matches |
| 108 | Salvador → Recife | 823 | city 0–15 · coastal land 15–811 · city 811–823 | ✓ matches |
| 109 | Recife → Fortaleza | 766 | city 0–15 · coastal land 15–754 · city 754–766 | ✓ matches |
| 110 | Fortaleza → São Luís | 798 | city 0–15 · coastal land 15–766 · SEA BRIDGE 766–775 · coastal land 775–793 · city 793–798 | ✓ matches |
| 111 | São Luís → Belém | 601 | city 0–8 · tropical forest 8–590 · city 590–601 | ✓ matches |
| 112 | Belém → Paramaribo | 1,378 | city 0–11 · SEA BRIDGE 11–19 · tropical forest 19–130 · SEA BRIDGE 130–149 · tropical forest 149–435 · SEA BRIDGE 435–450 · tropical forest 450–1374 · city 1374–1378 | ✓ matches |
| 113 | Paramaribo → Georgetown | 430 | city 0–6 · tropical forest 6–86 · SEA BRIDGE 86–94 · tropical forest 94–241 · SEA BRIDGE 241–247 · tropical forest 247–430 | ✓ matches |
| 114 | Georgetown → Port of Spain | 664 | tropical forest 0–26 · SEA BRIDGE 26–41 · tropical forest 41–410 · SEA BRIDGE 410–420 · tropical forest 420–576 · SEA BRIDGE 576–608 · tropical forest 608–650 · city 650–664 | ✓ matches |
| 115 | Port of Spain → Caracas | 825 | city 0–16 · mountains 16–85 · UNDERSEA TUNNEL 85–110 · mountains 110–813 · city 813–825 | ✓ matches |
| 116 | Caracas → Maracaibo | 648 | city 0–15 · tropical forest 15–633 · SEA BRIDGE 633–646 · city 646–648 | ✓ matches |
| 117 | Maracaibo → Barranquilla | 434 | city 0–7 · tropical forest 7–369 · SEA BRIDGE 369–384 · tropical forest 384–429 · city 429–434 | ✓ matches |
| 118 | Barranquilla → Cartagena | 122 | city 0–7 · tropical forest 7–122 | ✓ matches |
| 119 | Cartagena → Santo Domingo | 1,169 | tropical forest 0–61 · UNDERSEA TUNNEL 61–1152 · tropical forest 1152–1156 · city 1156–1169 | ✓ matches |
| 120 | Santo Domingo → Kingston | 826 | city 0–14 · tropical forest 14–506 · UNDERSEA TUNNEL 506–765 · tropical forest 765–812 · city 812–826 | ✓ matches |
| 121 | Kingston → Havana | 925 | city 0–15 · tropical forest 15–100 · SEA BRIDGE 100–195 · UNDERSEA TUNNEL 195–243 · tropical forest 243–925 | ✓ matches |
| 122 | Havana → Cancún | 573 | tropical forest 0–252 · UNDERSEA TUNNEL 252–569 · city 569–573 | ✓ matches |
| 123 | Cancún → Veracruz | 1,212 | city 0–7 · coastal land 7–1206 · city 1206–1212 | ✓ matches |
| 124 | Veracruz → Houston | 1,440 | city 0–6 · coastal land 6–467 · SEA BRIDGE 467–477 · coastal land 477–1251 · SEA BRIDGE 1251–1254 · coastal land 1254–1426 · city 1426–1440 | ✓ matches |
| 125 | Houston → New Orleans | 624 | city 0–15 · coastal land 15–182 · SEA BRIDGE 182–184 · coastal land 184–612 · city 612–624 | ✓ matches |
| 126 | New Orleans → Tampa | 943 | city 0–16 · coastal land 16–43 · SEA BRIDGE 43–50 · coastal land 50–226 · SEA BRIDGE 226–229 · coastal land 229–937 · city 937–943 | ✓ matches |
| 127 | Tampa → Miami | 405 | city 0–7 · coastal land 7–393 · city 393–405 | ✓ matches |
| 128 | Miami → Jacksonville | 623 | city 0–14 · prairie 14–618 · city 618–623 | ✓ matches |
| 129 | Jacksonville → Charleston | 375 | city 0–7 · prairie 7–273 · SEA BRIDGE 273–279 · prairie 279–369 · city 369–375 | ✓ matches |
| 130 | Charleston → Norfolk | 662 | city 0–7 · prairie 7–657 · city 657–662 | ✓ matches |
| 131 | Norfolk → Washington DC | 282 | city 0–9 · SEA BRIDGE 9–23 · prairie 23–60 · SEA BRIDGE 60–69 · prairie 69–160 · SEA BRIDGE 160–167 · prairie 167–204 · SEA BRIDGE 204–224 · prairie 224–268 · city 268–282 | ✓ matches |
| 132 | Washington DC → Baltimore | 66 | city 0–14 · prairie 14–61 · city 61–66 | ✓ matches |
| 133 | Baltimore → Philadelphia | 169 | city 0–7 · prairie 7–155 · city 155–169 | ✓ matches |
| 134 | Philadelphia → New York | 153 | city 0–15 · prairie 15–139 · SEA BRIDGE 139–151 · city 151–153 | ✓ matches |
| 135 | New York → New Haven | 134 | city 0–14 · prairie 14–28 · UNDERSEA TUNNEL 28–122 · prairie 122–129 · city 129–134 | ✓ matches |
| 136 | New Haven → Boston | 261 | city 0–8 · alpine 8–248 · city 248–261 | ✓ matches |
| 137 | Boston → Portland (Maine) | 214 | city 0–15 · alpine 15–209 · city 209–214 | ✓ matches |
| 138 | Portland (Maine) → Halifax | 642 | city 0–7 · taiga forest 7–481 · SEA BRIDGE 481–483 · taiga forest 483–501 · SEA BRIDGE 501–504 · taiga forest 504–547 · SEA BRIDGE 547–550 · taiga forest 550–642 | ✓ matches |
| 139 | Halifax → St. John's | 1,034 | taiga forest 0–2 · SEA BRIDGE 2–18 · taiga forest 18–213 · UNDERSEA TUNNEL 213–220 · SEA BRIDGE 220–276 · UNDERSEA TUNNEL 276–285 · taiga forest 285–304 · UNDERSEA TUNNEL 304–754 · taiga forest 754–844 · SEA BRIDGE 844–846 · taiga forest 846–893 · SEA BRIDGE 893–933 · taiga forest 933–998 · SEA BRIDGE 998–1016 · taiga forest 1016–1034 | ✓ matches |
| 140 | St. John's → Nuuk (Greenland support) | 1,984 | taiga forest 0–9 · UNDERSEA TUNNEL 9–1980 · polar ice 1980–1984 | ✓ matches |
| 141 | Nuuk (Greenland support) → Reykjavik | 1,534 | polar ice 0–554 · UNDERSEA TUNNEL 554–1534 | ✓ matches |
| 142 | Reykjavik → Bergen | 1,607 | alpine 0–289 · UNDERSEA TUNNEL 289–1598 · alpine 1598–1603 · city 1603–1607 | ✓ matches |
| 143 | Bergen → Oslo | 412 | city 0–10 · alpine 10–71 · SEA BRIDGE 71–78 · alpine 78–399 · city 399–412 | ✓ matches |
| 144 | Oslo → Gothenburg | 300 | city 0–14 · European countryside 14–300 | ✓ matches |
| 145 | Gothenburg → Copenhagen | 264 | European countryside 0–145 · SEA BRIDGE 145–148 · European countryside 148–185 · SEA BRIDGE 185–188 · European countryside 188–210 · SEA BRIDGE 210–216 · European countryside 216–252 · city 252–264 | ✓ matches |
| 146 | Copenhagen → Hamburg | 342 | city 0–12 · SEA BRIDGE 12–38 · European countryside 38–105 · UNDERSEA TUNNEL 105–208 · European countryside 208–328 · city 328–342 | ✓ matches |
| 147 | Hamburg → Amsterdam | 431 | city 0–14 · European countryside 14–417 · city 417–431 | ✓ matches |
| 148 | Amsterdam → Rotterdam | 68 | city 0–14 · European countryside 14–63 · city 63–68 | ✓ matches |
| 149 | Rotterdam → Brussels | 140 | city 0–7 · European countryside 7–140 | ✓ matches |
| 150 | Brussels → London | 372 | European countryside 0–157 · UNDERSEA TUNNEL 157–247 · European countryside 247–358 · city 358–372 | ✓ matches |
| 151 | London → Birmingham | 192 | city 0–14 · European countryside 14–187 · city 187–192 | ✓ matches |
| 152 | Birmingham → Leeds | 174 | city 0–7 · European countryside 7–169 · city 169–174 | ✓ matches |
| 153 | Leeds → Newcastle | 155 | city 0–7 · European countryside 7–150 · city 150–155 | ✓ matches |
| 154 | Newcastle → Edinburgh | 172 | city 0–7 · European countryside 7–158 · city 158–172 | ✓ matches |
| 155 | Edinburgh → Glasgow | 79 | city 0–14 · European countryside 14–79 | ✓ matches |
| 156 | Glasgow → Belfast | 201 | European countryside 0–55 · UNDERSEA TUNNEL 55–196 · city 196–201 | ✓ matches |
| 157 | Belfast → Dublin | 166 | city 0–7 · European countryside 7–166 | ✓ matches |
| 158 | Dublin → Cardiff | 327 | European countryside 0–18 · UNDERSEA TUNNEL 18–197 · European countryside 197–314 · city 314–327 | ✓ matches |
| 159 | Cardiff → Bristol | 48 | city 0–7 · SEA BRIDGE 7–30 · European countryside 30–43 · city 43–48 | ✓ matches |
| 160 | Bristol → Plymouth | 190 | city 0–7 · European countryside 7–190 | ✓ matches |
| 161 | Plymouth → Brest | 247 | European countryside 0–7 · UNDERSEA TUNNEL 7–223 · European countryside 223–243 · city 243–247 | ✓ matches |
| 162 | Brest → Nantes | 302 | city 0–7 · European countryside 7–297 · city 297–302 | ✓ matches |
| 163 | Nantes → Bordeaux | 324 | city 0–7 · European countryside 7–299 · SEA BRIDGE 299–301 · European countryside 301–310 · city 310–324 | ⚠ 4 km differ |
| 164 | Bordeaux → Bilbao | 347 | city 0–14 · alpine 14–342 · city 342–347 | ✓ matches |
| 165 | Bilbao → Porto | 619 | city 0–7 · Mediterranean 7–614 · city 614–619 | ✓ matches |
| 166 | Porto → Lisbon | 324 | city 0–7 · Mediterranean 7–310 · city 310–324 | ✓ matches |
| 167 | Lisbon → Seville | 370 | city 0–14 · Mediterranean 14–365 · city 365–370 | ✓ matches |
| 168 | Seville → Cádiz | 118 | city 0–8 · Mediterranean 8–113 · city 113–118 | ✓ matches |
| 169 | Cádiz → Gibraltar | 111 | city 0–7 · Mediterranean 7–106 · city 106–111 | ✓ matches |
| 170 | Gibraltar → Málaga | 125 | city 0–6 · Mediterranean 6–119 · city 119–125 | ✓ matches |
| 171 | Málaga → Valencia | 551 | city 0–7 · Mediterranean 7–546 · city 546–551 | ✓ matches |
| 172 | Valencia → Barcelona | 358 | city 0–6 · Mediterranean 6–198 · SEA BRIDGE 198–219 · Mediterranean 219–345 · city 345–358 | ✓ matches |
| 173 | Barcelona → Marseille | 399 | city 0–15 · Mediterranean 15–386 · city 386–399 | ✓ matches |
| 174 | Marseille → Genoa | 367 | city 0–14 · Mediterranean 14–363 · city 363–367 | ✓ matches |
| 175 | Genoa → Rome | 474 | city 0–7 · Mediterranean 7–460 · city 460–474 | ✓ matches |
| 176 | Rome → Naples | 223 | city 0–14 · Mediterranean 14–223 | ✓ matches |
| 177 | Naples → Palermo | 362 | Mediterranean 0–12 · SEA BRIDGE 12–74 · UNDERSEA TUNNEL 74–355 · Mediterranean 355–362 | ✓ matches |
| 178 | Palermo → Athens | 1,007 | Mediterranean 0–16 · UNDERSEA TUNNEL 16–173 · Mediterranean 173–217 · SEA BRIDGE 217–224 · Mediterranean 224–279 · UNDERSEA TUNNEL 279–772 · Mediterranean 772–901 · SEA BRIDGE 901–934 · Mediterranean 934–974 · SEA BRIDGE 974–998 · city 998–1007 | ✓ matches |
| 179 | Athens → Thessaloniki | 359 | city 0–16 · Mediterranean 16–137 · SEA BRIDGE 137–141 · Mediterranean 141–354 · city 354–359 | ✓ matches |
| 180 | Thessaloniki → Istanbul | 601 | city 0–7 · Mediterranean 7–587 · city 587–601 | ✓ matches |
| 181 | Istanbul → Izmir | 387 | SEA BRIDGE 0–10 · city 10–15 · Mediterranean 15–72 · SEA BRIDGE 72–75 · Mediterranean 75–382 · city 382–387 | ✓ matches |
| 182 | Izmir → Antalya | 420 | city 0–7 · Mediterranean 7–415 · city 415–420 | ✓ matches |
| 183 | Antalya → Adana | 485 | city 0–7 · Mediterranean 7–480 · city 480–485 | ✓ matches |
| 184 | Adana → Beirut | 409 | city 0–6 · Mediterranean 6–62 · SEA BRIDGE 62–71 · Mediterranean 71–322 · SEA BRIDGE 322–343 · Mediterranean 343–396 · city 396–409 | ✓ matches |
| 185 | Beirut → Tel Aviv | 249 | city 0–14 · Mediterranean 14–235 · city 235–249 | ✓ matches |
| 186 | Tel Aviv → Alexandria | 555 | city 0–14 · sand dunes 14–222 · river valley 222–361 · SEA BRIDGE 361–375 · river valley 375–541 · city 541–555 | ✓ matches |
| 187 | Alexandria → Benghazi | 1,104 | city 0–14 · sand dunes 14–1099 · city 1099–1104 | ✓ matches |
| 188 | Benghazi → Tripoli | 770 | city 0–6 · sand dunes 6–756 · city 756–770 | ✓ matches |
| 189 | Tripoli → Tunis | 608 | city 0–14 · Mediterranean 14–17 · SEA BRIDGE 17–48 · Mediterranean 48–316 · SEA BRIDGE 316–343 · Mediterranean 343–595 · city 595–608 | ✓ matches |
| 190 | Tunis → Algiers | 748 | city 0–14 · Mediterranean 14–734 · city 734–748 | ✓ matches |
| 191 | Algiers → Rabat | 1,117 | city 0–14 · Mediterranean 14–1103 · city 1103–1117 | ✓ matches |
| 192 | Rabat → Casablanca | 101 | city 0–14 · Mediterranean 14–87 · city 87–101 | ✓ matches |
| 193 | Casablanca → Agadir | 470 | city 0–14 · sand dunes 14–465 · city 465–470 | ✓ matches |
| 194 | Agadir → Nouakchott | 1,788 | city 0–7 · sand dunes 7–1774 · city 1774–1788 | ✓ matches |
| 195 | Nouakchott → Dakar | 480 | city 0–15 · savanna 15–467 · city 467–480 | ✓ matches |
| 196 | Dakar → Conakry | 882 | city 0–16 · tropical forest 16–279 · SEA BRIDGE 279–281 · tropical forest 281–877 · city 877–882 | ✓ matches |
| 197 | Conakry → Freetown | 168 | city 0–6 · tropical forest 6–162 · city 162–168 | ✓ matches |
| 198 | Freetown → Monrovia | 452 | city 0–7 · tropical forest 7–447 · city 447–452 | ✓ matches |
| 199 | Monrovia → Abidjan | 948 | city 0–7 · tropical forest 7–936 · city 936–948 | ✓ matches |
| 200 | Abidjan → Accra | 529 | city 0–15 · tropical forest 15–517 · city 517–529 | ✓ matches |
| 201 | Accra → Lagos | 510 | city 0–17 · tropical forest 17–498 · city 498–510 | ✓ matches |
| 202 | Lagos → Douala | 949 | city 0–20 · SEA BRIDGE 20–29 · tropical forest 29–937 · city 937–949 | ✓ matches |
| 203 | Douala → Libreville | 506 | city 0–14 · tropical forest 14–456 · SEA BRIDGE 456–477 · tropical forest 477–501 · city 501–506 | ✓ matches |
| 204 | Libreville → Luanda | 1,311 | city 0–7 · savanna 7–825 · SEA BRIDGE 825–827 · savanna 827–915 · SEA BRIDGE 915–921 · savanna 921–1298 · city 1298–1311 | ✓ matches |
| 205 | Luanda → Lobito | 462 | city 0–15 · savanna 15–458 · city 458–462 | ✓ matches |
| 206 | Lobito → Walvis Bay | 1,397 | city 0–7 · sand dunes 7–1362 · SEA BRIDGE 1362–1378 · sand dunes 1378–1392 · city 1392–1397 | ✓ matches |
| 207 | Walvis Bay → Cape Town | 1,507 | city 0–7 · sand dunes 7–1492 · SEA BRIDGE 1492–1507 | ✓ matches |
| 208 | Cape Town → Gqeberha | 781 | city 0–14 · savanna 14–715 · SEA BRIDGE 715–729 · savanna 729–776 · city 776–781 | ✓ matches |
| 209 | Gqeberha → East London | 282 | city 0–7 · savanna 7–280 · city 280–282 | ✓ matches |
| 210 | East London → Durban | 541 | city 0–7 · savanna 7–527 · city 527–541 | ✓ matches |
| 211 | Durban → Maputo | 541 | city 0–14 · savanna 14–541 | ✓ matches |
| 212 | Maputo → Antananarivo | 1,974 | savanna 0–9 · UNDERSEA TUNNEL 9–1496 · plateau 1496–1974 | ✓ matches |
| 213 | Antananarivo → Saint-Denis (Réunion) | 894 | plateau 0–173 · UNDERSEA TUNNEL 173–890 · plateau 890–894 | ✓ matches |
| 214 | Saint-Denis (Réunion) → Port Louis | 237 | plateau 0–6 · UNDERSEA TUNNEL 6–231 · plateau 231–237 | ✓ matches |
| 215 | Port Louis → Dar es Salaam | 2,569 | plateau 0–2 · UNDERSEA TUNNEL 2–959 · savanna 959–1294 · UNDERSEA TUNNEL 1294–2523 · savanna 2523–2569 | ✓ matches |
| 216 | Dar es Salaam → Mombasa | 366 | savanna 0–352 · city 352–366 | ✓ matches |
| 217 | Mombasa → Mogadishu | 1,089 | city 0–18 · savanna 18–316 · SEA BRIDGE 316–323 · savanna 323–1078 · city 1078–1089 | ✓ matches |
| 218 | Mogadishu → Djibouti | 1,283 | city 0–14 · sand dunes 14–1269 · city 1269–1283 | ✓ matches |
| 219 | Djibouti → Massawa | 708 | city 0–15 · sand dunes 15–702 · city 702–708 | ✓ matches |
| 220 | Massawa → Port Sudan | 596 | city 0–7 · sand dunes 7–596 | ✓ matches |
| 221 | Port Sudan → Jeddah | 336 | sand dunes 0–11 · UNDERSEA TUNNEL 11–327 · city 327–336 | ✓ matches |
| 222 | Jeddah → Hodeidah | 995 | city 0–16 · sand dunes 16–991 · city 991–995 | ✓ matches |
| 223 | Hodeidah → Aden | 374 | city 0–7 · sand dunes 7–360 · city 360–374 | ✓ matches |
| 224 | Aden → Salalah | 1,275 | city 0–16 · sand dunes 16–1270 · city 1270–1275 | ✓ matches |
| 225 | Salalah → Muscat | 1,013 | city 0–7 · sand dunes 7–999 · city 999–1013 | ✓ matches |
| 226 | Muscat → Dubai | 431 | city 0–15 · Gulf desert coast 15–417 · city 417–431 | ✓ matches |
| 227 | Dubai → Abu Dhabi | 144 | city 0–17 · Gulf desert coast 17–132 · city 132–144 | ✓ matches |
| 228 | Abu Dhabi → Doha | 339 | city 0–15 · Gulf desert coast 15–199 · SEA BRIDGE 199–211 · Gulf desert coast 211–282 · SEA BRIDGE 282–283 · Gulf desert coast 283–326 · city 326–339 | ✓ matches |
| 229 | Doha → Manama | 149 | city 0–17 · Gulf desert coast 17–99 · SEA BRIDGE 99–149 | ✓ matches |
| 230 | Manama → Kuwait City | 512 | UNDERSEA TUNNEL 0–488 · river valley 488–498 · city 498–512 | ✓ matches |
| 231 | Kuwait City → Basra | 150 | city 0–15 · river valley 15–146 · city 146–150 | ✓ matches |
| 232 | Basra → Bandar Abbas | 1,068 | city 0–7 · Gulf desert coast 7–1064 · city 1064–1068 | ✓ matches |
| 233 | Bandar Abbas → Chabahar | 571 | city 0–7 · sand dunes 7–567 · city 567–571 | ✓ matches |
| 234 | Chabahar → Gwadar | 201 | city 0–7 · sand dunes 7–196 · city 196–201 | ✓ matches |
| 235 | Gwadar → Karachi | 559 | city 0–6 · sand dunes 6–545 · city 545–559 | ✓ matches |
| 236 | Karachi → Bhuj | 383 | city 0–14 · desert 14–249 · SEA BRIDGE 249–251 · desert 251–378 · city 378–383 | ⚠ 4 km differ |
| 237 | Bhuj → Jamnagar | 111 | city 0–6 · desert 6–55 · SEA BRIDGE 55–67 · desert 67–106 · city 106–111 | ✓ matches |
| 238 | Jamnagar → Rajkot | 93 | city 0–7 · desert 7–88 · city 88–93 | ✓ matches |
| 239 | Rajkot → Pune | 622 | city 0–6 · Deccan 6–147 · SEA BRIDGE 147–169 · Deccan 169–609 · city 609–622 | ✓ matches |
| 240 | Pune → Solapur | 280 | city 0–14 · Deccan 14–275 · city 275–280 | ✓ matches |
| 241 | Solapur → Bengaluru | 651 | city 0–7 · Deccan 7–637 · city 637–651 | ✓ matches |
| 242 | Bengaluru → Hyderabad | 591 | city 0–14 · Deccan 14–577 · city 577–591 | ✓ matches |
| 243 | Hyderabad → Warangal | 157 | city 0–14 · Deccan 14–152 · city 152–157 | ✓ matches |
| 244 | Warangal → Nagpur | 422 | city 0–7 · Deccan 7–408 · city 408–422 | ✓ matches |
| 245 | Nagpur → Raipur | 311 | city 0–14 · Deccan 14–297 · city 297–311 | ✓ matches |
| 246 | Raipur → Jabalpur | 322 | city 0–14 · plains 14–308 · city 308–322 | ✓ matches |
| 247 | Jabalpur → Bhopal | 311 | city 0–14 · plains 14–297 · city 297–311 | ✓ matches |
| 248 | Bhopal → Indore | 200 | city 0–14 · plains 14–186 · city 186–200 | ✓ matches |
| 249 | Indore → Jhansi | 484 | city 0–14 · plains 14–479 · city 479–484 | ✓ matches |
| 250 | Jhansi → Gwalior | 111 | city 0–7 · plains 7–106 · city 106–111 | ✓ matches |
| 251 | Gwalior → Agra | 127 | city 0–7 · plains 7–113 · city 113–127 | ✓ matches |
| 252 | Agra → Delhi / NCR | 210 | city 0–14 · plains 14–196 · city 196–210 | ✓ matches |
| 253 | Delhi / NCR → Faisalabad | 596 | city 0–14 · Punjab farmland 14–591 · city 591–596 | ✓ matches |
| 254 | Faisalabad → Kabul | 703 | city 0–6 · mountains 6–689 · city 689–703 | ✓ matches |
| 255 | Kabul → Peshawar | 317 | city 0–14 · mountains 14–303 · city 303–317 | ✓ matches |
| 256 | Peshawar → Rawalpindi / Islamabad | 199 | city 0–14 · mountains 14–185 · city 185–199 | ✓ matches |
| 257 | Rawalpindi / Islamabad → Lahore | 305 | city 0–14 · Punjab farmland 14–291 · city 291–305 | ✓ matches |
| 258 | Lahore → Amritsar | 60 | city 0–14 · Punjab farmland 14–46 · city 46–60 | ✓ matches |
| 259 | Amritsar → Jalandhar | 89 | city 0–14 · Punjab farmland 14–84 · city 84–89 | ✓ matches |
| 260 | Jalandhar → Ludhiana | 65 | city 0–7 · Punjab farmland 7–60 · city 60–65 | ✓ matches |
| 261 | Ludhiana → Chandigarh | 106 | city 0–7 · Punjab farmland 7–92 · city 92–106 | ✓ matches |
| 262 | Chandigarh → Dehradun | 166 | city 0–15 · hills 15–153 · city 153–166 | ✓ matches |
| 263 | Dehradun → Meerut | 180 | city 0–14 · plains 14–175 · city 175–180 | ✓ matches |
| 264 | Meerut → Bareilly | 213 | city 0–7 · plains 7–208 · city 208–213 | ✓ matches |
| 265 | Bareilly → Kanpur | 273 | city 0–7 · plains 7–268 · city 268–273 | ✓ matches |
| 266 | Kanpur → Lucknow | 90 | city 0–7 · plains 7–76 · city 76–90 | ✓ matches |
| 267 | Lucknow → Prayagraj | 213 | city 0–14 · plains 14–208 · city 208–213 | ✓ matches |
| 268 | Prayagraj → Varanasi | 134 | city 0–7 · plains 7–120 · city 120–134 | ✓ matches |
| 269 | Varanasi → Patna | 259 | city 0–14 · plains 14–245 · city 245–259 | ✓ matches |
| 270 | Patna → Muzaffarpur | 76 | city 0–14 · plains 14–71 · city 71–76 | ✓ matches |
| 271 | Muzaffarpur → Kathmandu | 231 | city 0–8 · hills 8–218 · city 218–231 | ✓ matches |
| 272 | Kathmandu → Guwahati | 779 | city 0–14 · rice paddies 14–765 · city 765–779 | ✓ matches |
| 273 | Guwahati → Mandalay | 757 | city 0–14 · rice paddies 14–743 · city 743–757 | ✓ matches |
| 274 | Mandalay → Naypyidaw | 288 | city 0–14 · rice paddies 14–274 · city 274–288 | ✓ matches |
| 275 | Naypyidaw → Kunming | 1,125 | city 0–15 · plateau 15–1113 · city 1113–1125 | ✓ matches |
| 276 | Kunming → Chongqing | 881 | city 0–14 · mountains 14–867 · city 867–881 | ✓ matches |
| 277 | Chongqing → Chengdu | 311 | city 0–14 · rice paddies 14–297 · city 297–311 | ✓ matches |
| 278 | Chengdu → Xining | 988 | city 0–14 · mountains 14–982 · city 982–988 | ✓ matches |
| 279 | Xining → Lanzhou | 271 | city 0–6 · mountains 6–257 · city 257–271 | ✓ matches |
| 280 | Lanzhou → Xi'an | 628 | city 0–15 · plateau 15–616 · city 616–628 | ✓ matches |
| 281 | Xi'an → Wuhan | 771 | city 0–14 · rice paddies 14–757 · city 757–771 | ✓ matches |
| 282 | Wuhan → Zhengzhou | 551 | city 0–14 · rice paddies 14–537 · city 537–551 | ✓ matches |
| 283 | Zhengzhou → Taiyuan | 450 | city 0–15 · plateau 15–445 · city 445–450 | ✓ matches |
| 284 | Taiyuan → Shijiazhuang | 204 | city 0–7 · rice paddies 7–199 · city 199–204 | ✓ matches |
| 285 | Shijiazhuang → Beijing | 311 | city 0–7 · rice paddies 7–297 · city 297–311 | ✓ matches |
| 286 | Beijing → Shenyang | 741 | city 0–14 · rice paddies 14–727 · city 727–741 | ✓ matches |
| 287 | Shenyang → Changchun | 321 | city 0–14 · steppe 14–316 · city 316–321 | ✓ matches |
| 288 | Changchun → Harbin | 283 | city 0–7 · taiga forest 7–269 · city 269–283 | ✓ matches |
| 289 | Harbin → Qiqihar | 311 | city 0–14 · steppe 14–306 · city 306–311 | ✓ matches |
| 290 | Qiqihar → Ulaanbaatar | 1,503 | city 0–7 · steppe 7–1489 · city 1489–1503 | ✓ matches |
| 291 | Ulaanbaatar → Hami | 1,401 | city 0–14 · sand dunes 14–1396 · city 1396–1401 | ✓ matches |
| 292 | Hami → Turpan | 415 | city 0–7 · sand dunes 7–410 · city 410–415 | ✓ matches |
| 293 | Turpan → Urumqi | 189 | city 0–7 · sand dunes 7–175 · city 175–189 | ✓ matches |
| 294 | Urumqi → Almaty | 1,214 | city 0–14 · mountains 14–1200 · city 1200–1214 | ✓ matches |
| 295 | Almaty → Bishkek | 268 | city 0–14 · mountains 14–254 · city 254–268 | ✓ matches |
| 296 | Bishkek → Shymkent | 488 | city 0–14 · steppe 14–474 · city 474–488 | ✓ matches |
| 297 | Shymkent → Tashkent | 138 | city 0–14 · steppe 14–124 · city 124–138 | ✓ matches |
| 298 | Tashkent → Dushanbe | 430 | city 0–14 · mountains 14–416 · city 416–430 | ✓ matches |
| 299 | Dushanbe → Samarkand | 235 | city 0–14 · steppe 14–221 · city 221–235 | ✓ matches |
| 300 | Samarkand → Voronezh | 2,967 | city 0–14 · European countryside 14–2962 · city 2962–2967 | ✓ matches |
| 301 | Voronezh → Kharkiv | 329 | city 0–7 · European countryside 7–315 · city 315–329 | ✓ matches |
| 302 | Kharkiv → Dnipro | 225 | city 0–14 · European countryside 14–220 · city 220–225 | ✓ matches |
| 303 | Dnipro → Kyiv | 466 | city 0–7 · European countryside 7–452 · city 452–466 | ✓ matches |
| 304 | Kyiv → Chișinău | 474 | city 0–14 · European countryside 14–460 · city 460–474 | ✓ matches |
| 305 | Chișinău → Bucharest | 422 | city 0–14 · European countryside 14–408 · city 408–422 | ✓ matches |
| 306 | Bucharest → Sofia | 348 | city 0–14 · European countryside 14–334 · city 334–348 | ✓ matches |
| 307 | Sofia → Belgrade | 387 | city 0–14 · European countryside 14–373 · city 373–387 | ✓ matches |
| 308 | Belgrade → Sarajevo | 250 | city 0–15 · hills 15–237 · city 237–250 | ✓ matches |
| 309 | Sarajevo → Zagreb | 341 | city 0–14 · European countryside 14–327 · city 327–341 | ✓ matches |
| 310 | Zagreb → Munich | 571 | city 0–16 · alpine 16–558 · city 558–571 | ✓ matches |
| 311 | Munich → Milan | 471 | city 0–16 · alpine 16–458 · city 458–471 | ✓ matches |
| 312 | Milan → Madrid | 1,484 | city 0–15 · plateau 15–1472 · city 1472–1484 | ✓ matches |
| 313 | Madrid → Paris | 1,242 | city 0–14 · European countryside 14–1228 · city 1228–1242 | ✓ matches |
| 314 | Paris → Frankfurt | 564 | city 0–14 · European countryside 14–550 · city 550–564 | ✓ matches |
| 315 | Frankfurt → Berlin | 500 | city 0–14 · European countryside 14–486 · city 486–500 | ✓ matches |
| 316 | Berlin → Prague | 331 | city 0–14 · European countryside 14–317 · city 317–331 | ✓ matches |
| 317 | Prague → Brno | 218 | city 0–14 · European countryside 14–213 · city 213–218 | ✓ matches |
| 318 | Brno → Vienna | 150 | city 0–8 · alpine 8–137 · city 137–150 | ✓ matches |
| 319 | Vienna → Bratislava | 65 | city 0–14 · European countryside 14–51 · city 51–65 | ✓ matches |
| 320 | Bratislava → Budapest | 191 | city 0–14 · European countryside 14–177 · city 177–191 | ✓ matches |
| 321 | Budapest → Kraków | 344 | city 0–14 · European countryside 14–330 · city 330–344 | ✓ matches |
| 322 | Kraków → Katowice | 82 | city 0–14 · European countryside 14–77 · city 77–82 | ✓ matches |
| 323 | Katowice → Łódź | 200 | city 0–7 · European countryside 7–195 · city 195–200 | ✓ matches |
| 324 | Łódź → Warsaw | 140 | city 0–7 · European countryside 7–126 · city 126–140 | ✓ matches |
| 325 | Warsaw → Minsk | 561 | city 0–14 · European countryside 14–547 · city 547–561 | ✓ matches |
| 326 | Minsk → Vilnius | 203 | city 0–14 · European countryside 14–189 · city 189–203 | ✓ matches |
| 327 | Vilnius → Riga | 308 | city 0–14 · European countryside 14–294 · city 294–308 | ✓ matches |
| 328 | Riga → St. Petersburg | 580 | city 0–14 · taiga forest 14–566 · city 566–580 | ✓ matches |
| 329 | St. Petersburg → Smolensk | 686 | city 0–14 · European countryside 14–681 · city 681–686 | ✓ matches |
| 330 | Smolensk → Tula | 431 | city 0–7 · European countryside 7–426 · city 426–431 | ✓ matches |
| 331 | Tula → Moscow | 206 | city 0–7 · taiga forest 7–192 · city 192–206 | ✓ matches |
| 332 | Moscow → Nizhny Novgorod | 469 | city 0–14 · taiga forest 14–455 · city 455–469 | ✓ matches |
| 333 | Nizhny Novgorod → Kazan | 385 | city 0–14 · taiga forest 14–371 · city 371–385 | ✓ matches |
| 334 | Kazan → Perm | 587 | city 0–14 · taiga forest 14–582 · city 582–587 | ✓ matches |
| 335 | Perm → Yekaterinburg | 345 | city 0–7 · taiga forest 7–331 · city 331–345 | ✓ matches |
| 336 | Yekaterinburg → Chelyabinsk | 228 | city 0–14 · steppe 14–223 · city 223–228 | ✓ matches |
| 337 | Chelyabinsk → Tyumen | 399 | city 0–7 · taiga forest 7–394 · city 394–399 | ✓ matches |
| 338 | Tyumen → Astana | 906 | city 0–7 · steppe 7–892 · city 892–906 | ✓ matches |
| 339 | Astana → Omsk | 524 | city 0–14 · steppe 14–510 · city 510–524 | ✓ matches |
| 340 | Omsk → Novosibirsk | 719 | city 0–14 · taiga forest 14–705 · city 705–719 | ✓ matches |
| 341 | Novosibirsk → Krasnoyarsk | 749 | city 0–14 · taiga forest 14–735 · city 735–749 | ✓ matches |
| 342 | Krasnoyarsk → Irkutsk | 1,002 | city 0–14 · taiga forest 14–988 · city 988–1002 | ✓ matches |
| 343 | Irkutsk → Chita | 743 | city 0–14 · taiga forest 14–738 · city 738–743 | ✓ matches |
| 344 | Chita → Yakutsk | 1,696 | city 0–7 · polar ice 7–1682 · city 1682–1696 | ✓ matches |
| 345 | Yakutsk → Anadyr | 2,728 | city 0–14 · taiga forest 14–1364 · polar ice 1364–2708 · SEA BRIDGE 2708–2722 · polar ice 2722–2728 | ✓ matches |
| 346 | Anadyr → Fairbanks | 1,799 | polar ice 0–4 · SEA BRIDGE 4–15 · polar ice 15–138 · UNDERSEA TUNNEL 138–155 · SEA BRIDGE 155–163 · polar ice 163–366 · UNDERSEA TUNNEL 366–368 · polar ice 368–1795 · city 1795–1799 | ✓ matches |
| 347 | Fairbanks → Whitehorse | 1,103 | city 0–6 · mountains 6–1097 · city 1097–1103 | ✓ matches |
| 348 | Whitehorse → Yellowknife | 1,273 | city 0–7 · polar ice 7–1268 · city 1268–1273 | ✓ matches |
| 349 | Yellowknife → Edmonton | 1,169 | city 0–7 · prairie 7–1155 · city 1155–1169 | ✓ matches |
| 350 | Edmonton → Calgary | 379 | city 0–16 · alpine 16–366 · city 366–379 | ✓ matches |
| 351 | Calgary → Saskatoon | 620 | city 0–14 · prairie 14–615 · city 615–620 | ✓ matches |
| 352 | Saskatoon → Regina | 277 | city 0–7 · prairie 7–272 · city 272–277 | ✓ matches |
| 353 | Regina → Winnipeg | 632 | city 0–7 · prairie 7–618 · city 618–632 | ✓ matches |
| 354 | Winnipeg → Thunder Bay | 706 | city 0–14 · taiga forest 14–701 · city 701–706 | ✓ matches |
| 355 | Thunder Bay → Sudbury | 773 | city 0–7 · taiga forest 7–768 · city 768–773 | ✓ matches |
| 356 | Sudbury → Quebec City | 882 | city 0–7 · taiga forest 7–877 · SEA BRIDGE 877–880 · city 880–882 | ✓ matches |
| 357 | Quebec City → Montreal | 275 | city 0–7 · prairie 7–263 · city 263–275 | ✓ matches |
| 358 | Montreal → Ottawa | 196 | city 0–15 · prairie 15–97 · SEA BRIDGE 97–101 · prairie 101–182 · city 182–196 | ✓ matches |
| 359 | Ottawa → Toronto | 415 | city 0–14 · prairie 14–401 · city 401–415 | ✓ matches |
| 360 | Toronto → Buffalo | 111 | city 0–14 · prairie 14–106 · city 106–111 | ✓ matches |
| 361 | Buffalo → Cleveland | 328 | city 0–7 · prairie 7–314 · city 314–328 | ✓ matches |
| 362 | Cleveland → Detroit | 172 | city 0–14 · prairie 14–158 · city 158–172 | ✓ matches |
| 363 | Detroit → Columbus | 311 | city 0–14 · prairie 14–306 · city 306–311 | ✓ matches |
| 364 | Columbus → Cincinnati | 190 | city 0–7 · prairie 7–185 · city 185–190 | ✓ matches |
| 365 | Cincinnati → Indianapolis | 189 | city 0–7 · prairie 7–175 · city 175–189 | ✓ matches |
| 366 | Indianapolis → Louisville | 203 | city 0–14 · prairie 14–198 · city 198–203 | ✓ matches |
| 367 | Louisville → Nashville | 294 | city 0–7 · prairie 7–280 · city 280–294 | ✓ matches |
| 368 | Nashville → Atlanta | 408 | city 0–14 · prairie 14–394 · city 394–408 | ✓ matches |
| 369 | Atlanta → Memphis | 639 | city 0–14 · prairie 14–634 · city 634–639 | ✓ matches |
| 370 | Memphis → St. Louis | 457 | city 0–7 · prairie 7–443 · city 443–457 | ✓ matches |
| 371 | St. Louis → Chicago | 498 | city 0–14 · prairie 14–484 · city 484–498 | ✓ matches |
| 372 | Chicago → Milwaukee | 155 | city 0–14 · prairie 14–150 · city 150–155 | ✓ matches |
| 373 | Milwaukee → Minneapolis | 566 | city 0–7 · prairie 7–552 · city 552–566 | ✓ matches |
| 374 | Minneapolis → Des Moines | 446 | city 0–14 · prairie 14–441 · city 441–446 | ✓ matches |
| 375 | Des Moines → Omaha | 231 | city 0–7 · prairie 7–226 · city 226–231 | ✓ matches |
| 376 | Omaha → Kansas City | 314 | city 0–7 · prairie 7–300 · city 300–314 | ✓ matches |
| 377 | Kansas City → Tulsa | 414 | city 0–14 · prairie 14–409 · city 409–414 | ✓ matches |
| 378 | Tulsa → Oklahoma City | 186 | city 0–7 · prairie 7–172 · city 172–186 | ✓ matches |
| 379 | Oklahoma City → Denver | 1,135 | city 0–14 · mountains 14–1121 · city 1121–1135 | ✓ matches |
| 380 | Denver → Salt Lake City | 835 | city 0–14 · mountains 14–821 · city 821–835 | ✓ matches |
| 381 | Salt Lake City → Phoenix | 959 | city 0–14 · sand dunes 14–945 · city 945–959 | ✓ matches |
| 382 | Phoenix → Albuquerque | 625 | city 0–14 · sand dunes 14–611 · city 611–625 | ✓ matches |
| 383 | Albuquerque → Fort Worth | 1,059 | city 0–14 · prairie 14–1054 · city 1054–1059 | ✓ matches |
| 384 | Fort Worth → Dallas | 59 | city 0–7 · prairie 7–45 · city 45–59 | ✓ matches |
| 385 | Dallas → Austin | 346 | city 0–14 · prairie 14–332 · city 332–346 | ✓ matches |
| 386 | Austin → San Antonio | 140 | city 0–14 · prairie 14–135 · city 135–140 | ✓ matches |
| 387 | San Antonio → Monterrey | 534 | city 0–7 · prairie 7–520 · city 520–534 | ✓ matches |
| 388 | Monterrey → Saltillo | 93 | city 0–15 · plateau 15–88 · city 88–93 | ✓ matches |
| 389 | Saltillo → San Luis Potosí | 453 | city 0–7 · plateau 7–448 · city 448–453 | ✓ matches |
| 390 | San Luis Potosí → Guadalajara | 371 | city 0–7 · plateau 7–359 · city 359–371 | ✓ matches |
| 391 | Guadalajara → León | 226 | city 0–15 · plateau 15–221 · city 221–226 | ✓ matches |
| 392 | León → Querétaro | 183 | city 0–7 · plateau 7–178 · city 178–183 | ✓ matches |
| 393 | Querétaro → Toluca | 206 | city 0–7 · plateau 7–201 · city 201–206 | ✓ matches |
| 394 | Toluca → Mexico City | 72 | city 0–7 · plateau 7–58 · city 58–72 | ✓ matches |
| 395 | Mexico City → Puebla | 133 | city 0–15 · plateau 15–128 · city 128–133 | ✓ matches |
| 396 | Puebla → Tegucigalpa | 1,816 | city 0–6 · mountains 6–1802 · city 1802–1816 | ✓ matches |
| 397 | Tegucigalpa → Medellín | 2,001 | city 0–15 · hills 15–1989 · city 1989–2001 | ✓ matches |
| 398 | Medellín → Bogotá | 334 | city 0–14 · mountains 14–320 · city 320–334 | ✓ matches |
| 399 | Bogotá → Cali | 399 | city 0–16 · hills 16–386 · city 386–399 | ✓ matches |
| 400 | Cali → Quito | 641 | city 0–14 · mountains 14–627 · city 627–641 | ✓ matches |
| 401 | Quito → Cuenca | 431 | city 0–14 · mountains 14–425 · city 425–431 | ✓ matches |
| 402 | Cuenca → Cusco | 1,836 | city 0–8 · hills 8–1831 · city 1831–1836 | ✓ matches |
| 403 | Cusco → Arequipa | 453 | city 0–6 · mountains 6–447 · city 447–453 | ✓ matches |
| 404 | Arequipa → La Paz | 506 | city 0–6 · mountains 6–492 · city 492–506 | ✓ matches |
| 405 | La Paz → Cochabamba | 328 | city 0–14 · mountains 14–322 · city 322–328 | ✓ matches |
| 406 | Cochabamba → Santa Cruz | 399 | city 0–7 · tropical forest 7–387 · city 387–399 | ✓ matches |
| 407 | Santa Cruz → Sucre | 365 | city 0–14 · mountains 14–359 · city 359–365 | ✓ matches |
| 408 | Sucre → Mendoza | 2,211 | city 0–6 · mountains 6–2197 · city 2197–2211 | ✓ matches |
| 409 | Mendoza → Córdoba | 551 | city 0–14 · prairie 14–537 · city 537–551 | ✓ matches |
| 410 | Córdoba → Rosario | 440 | city 0–14 · prairie 14–435 · city 435–440 | ✓ matches |
| 411 | Rosario → Resistencia | 743 | city 0–7 · prairie 7–738 · city 738–743 | ✓ matches |
| 412 | Resistencia → Corrientes | 19 | city | ✓ matches |
| 413 | Corrientes → Asunción | 325 | city 0–7 · prairie 7–311 · city 311–325 | ✓ matches |
| 414 | Asunción → Campinas | 1,374 | city 0–15 · tropical forest 15–1369 · city 1369–1374 | ✓ matches |
| 415 | Campinas → Belo Horizonte | 579 | city 0–7 · plateau 7–567 · city 567–579 | ✓ matches |
| 416 | Belo Horizonte → Goiânia | 834 | city 0–15 · plateau 15–829 · city 829–834 | ✓ matches |
| 417 | Goiânia → Brasília | 222 | city 0–7 · plateau 7–210 · city 210–222 | ✓ matches |
| 418 | Brasília → Natal | 2,093 | city 0–14 · savanna 14–2093 | ✓ matches |
| 419 | Natal → Banjul | 3,087 | savanna 0–4 · UNDERSEA TUNNEL 4–3062 · savanna 3062–3087 | ✓ matches |
| 420 | Banjul → Bamako | 1,101 | savanna 0–4 · SEA BRIDGE 4–20 · savanna 20–1087 · city 1087–1101 | ✓ matches |
| 421 | Bamako → Ouagadougou | 831 | city 0–14 · savanna 14–817 · city 817–831 | ✓ matches |
| 422 | Ouagadougou → Niamey | 488 | city 0–14 · sand dunes 14–474 · city 474–488 | ✓ matches |
| 423 | Niamey → Kano | 844 | city 0–14 · savanna 14–830 · city 830–844 | ✓ matches |
| 424 | Kano → Abuja | 432 | city 0–15 · tropical forest 15–420 · city 420–432 | ✓ matches |
| 425 | Abuja → Yaoundé | 912 | city 0–15 · tropical forest 15–900 · city 900–912 | ✓ matches |
| 426 | Yaoundé → Brazzaville | 1,244 | city 0–15 · tropical forest 15–1232 · city 1232–1244 | ✓ matches |
| 427 | Brazzaville → Kinshasa | 24 | city 0–7 · tropical forest 7–19 · city 19–24 | ✓ matches |
| 428 | Kinshasa → Windhoek | 2,530 | city 0–15 · plateau 15–2518 · city 2518–2530 | ✓ matches |
| 429 | Windhoek → Gaborone | 1,162 | city 0–15 · plateau 15–1150 · city 1150–1162 | ✓ matches |
| 430 | Gaborone → Bloemfontein | 625 | city 0–15 · plateau 15–613 · city 613–625 | ✓ matches |
| 431 | Bloemfontein → Johannesburg | 465 | city 0–15 · plateau 15–453 · city 453–465 | ✓ matches |
| 432 | Johannesburg → Pretoria | 65 | city 0–15 · plateau 15–53 · city 53–65 | ✓ matches |
| 433 | Pretoria → Polokwane | 285 | city 0–14 · savanna 14–280 · city 280–285 | ✓ matches |
| 434 | Polokwane → Bulawayo | 504 | city 0–7 · savanna 7–499 · city 499–504 | ✓ matches |
| 435 | Bulawayo → Harare | 432 | city 0–7 · savanna 7–418 · city 418–432 | ✓ matches |
| 436 | Harare → Lusaka | 469 | city 0–14 · savanna 14–455 · city 455–469 | ✓ matches |
| 437 | Lusaka → Lubumbashi | 501 | city 0–14 · savanna 14–487 · city 487–501 | ✓ matches |
| 438 | Lubumbashi → Ndola | 226 | city 0–14 · savanna 14–221 · city 221–226 | ✓ matches |
| 439 | Ndola → Lilongwe | 670 | city 0–7 · savanna 7–656 · city 656–670 | ✓ matches |
| 440 | Lilongwe → Dodoma | 1,055 | city 0–14 · savanna 14–1041 · city 1041–1055 | ✓ matches |
| 441 | Dodoma → Nairobi | 776 | city 0–14 · mountains 14–762 · city 762–776 | ✓ matches |
| 442 | Nairobi → Bujumbura | 1,119 | city 0–16 · hills 16–1106 · city 1106–1119 | ✓ matches |
| 443 | Bujumbura → Kigali | 231 | city 0–16 · hills 16–218 · city 218–231 | ✓ matches |
| 444 | Kigali → Kampala | 473 | city 0–15 · tropical forest 15–461 · city 461–473 | ✓ matches |
| 445 | Kampala → Juba | 641 | city 0–15 · tropical forest 15–629 · city 629–641 | ✓ matches |
| 446 | Juba → Addis Ababa | 1,283 | city 0–14 · mountains 14–1269 · city 1269–1283 | ✓ matches |
| 447 | Addis Ababa → Khartoum | 1,161 | city 0–14 · sand dunes 14–1147 · city 1147–1161 | ✓ matches |
| 448 | Khartoum → Omdurman | 21 | city | ✓ matches |
| 449 | Omdurman → Aswan | 1,110 | city 0–7 · sand dunes 7–1105 · city 1105–1110 | ✓ matches |
| 450 | Aswan → Luxor | 212 | city 0–7 · river valley 7–207 · city 207–212 | ✓ matches |
| 451 | Luxor → Cairo | 594 | city 0–7 · river valley 7–580 · city 580–594 | ✓ matches |
| 452 | Cairo → Jerusalem / Ramallah | 531 | city 0–15 · plateau 15–519 · city 519–531 | ✓ matches |
| 453 | Jerusalem / Ramallah → Amman | 88 | city 0–15 · plateau 15–76 · city 76–88 | ✓ matches |
| 454 | Amman → Damascus | 209 | city 0–14 · European countryside 14–195 · city 195–209 | ✓ matches |
| 455 | Damascus → Konya | 742 | city 0–16 · plateau 16–736 · city 736–742 | ✓ matches |
| 456 | Konya → Ankara | 289 | city 0–7 · plateau 7–277 · city 277–289 | ✓ matches |
| 457 | Ankara → Gaziantep | 708 | city 0–14 · mountains 14–702 · city 702–708 | ✓ matches |
| 458 | Gaziantep → Aleppo | 117 | city 0–7 · European countryside 7–112 · city 112–117 | ✓ matches |
| 459 | Aleppo → Mosul | 635 | city 0–7 · river valley 7–630 · city 630–635 | ✓ matches |
| 460 | Mosul → Erbil | 95 | city 0–7 · river valley 7–81 · city 81–95 | ✓ matches |
| 461 | Erbil → Tabriz | 409 | city 0–14 · mountains 14–395 · city 395–409 | ✓ matches |
| 462 | Tabriz → Baghdad | 658 | city 0–14 · river valley 14–644 · city 644–658 | ✓ matches |
| 463 | Baghdad → Riyadh | 1,160 | city 0–14 · sand dunes 14–1160 | ✓ matches |
| 464 | Riyadh → Shiraz | 945 | plateau 0–464 · UNDERSEA TUNNEL 464–727 · plateau 727–931 · city 931–945 | ✓ matches |
| 465 | Shiraz → Isfahan | 439 | city 0–15 · plateau 15–427 · city 427–439 | ✓ matches |
| 466 | Isfahan → Qom | 292 | city 0–15 · plateau 15–287 · city 287–292 | ✓ matches |
| 467 | Qom → Tehran | 157 | city 0–7 · plateau 7–145 · city 145–157 | ✓ matches |
| 468 | Tehran → Ashgabat | 787 | city 0–14 · sand dunes 14–773 · city 773–787 | ✓ matches |
| 469 | Ashgabat → Mashhad | 271 | city 0–15 · plateau 15–259 · city 259–271 | ✓ matches |
| 470 | Mashhad → Herat | 447 | city 0–14 · mountains 14–433 · city 433–447 | ✓ matches |
| 471 | Herat → Kandahar | 624 | city 0–14 · mountains 14–618 · city 618–624 | ✓ matches |
| 472 | Kandahar → Quetta | 282 | city 0–6 · mountains 6–268 · city 268–282 | ✓ matches |
| 473 | Quetta → Zhob | 377 | city 0–14 · mountains 14–371 · city 371–377 | ✓ matches |
| 474 | Zhob → Dera Ismail Khan | 174 | city 0–7 · Punjab farmland 7–169 · city 169–174 | ✓ matches |
| 475 | Dera Ismail Khan → Multan | 230 | city 0–7 · Punjab farmland 7–216 · city 216–230 | ✓ matches |
| 476 | Multan → Hyderabad (Sindh) | 724 | city 0–14 · river valley 14–710 · city 710–724 | ✓ matches |
| 477 | Hyderabad (Sindh) → Jodhpur | 560 | city 0–14 · desert 14–555 · city 555–560 | ✓ matches |
| 478 | Jodhpur → Jaipur | 337 | city 0–7 · desert 7–323 · city 323–337 | ✓ matches |
| 479 | Jaipur → Kota | 227 | city 0–14 · desert 14–222 · city 222–227 | ✓ matches |
| 480 | Kota → Udaipur | 291 | city 0–8 · hills 8–278 · city 278–291 | ✓ matches |
| 481 | Udaipur → Ahmedabad | 247 | city 0–14 · plains 14–233 · city 233–247 | ✓ matches |
| 482 | Ahmedabad → Vadodara | 119 | city 0–14 · plains 14–114 · city 114–119 | ✓ matches |
| 483 | Vadodara → Surat | 155 | city 0–7 · plains 7–141 · city 141–155 | ✓ matches |
| 484 | Surat → Mumbai BKC | 276 | city 0–16 · plains 16–244 · SEA BRIDGE 244–246 · plains 246–262 · city 262–276 | ✓ matches |

