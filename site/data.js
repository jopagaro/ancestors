// Family data for the site. Edit this file, not index.html.
// People are keyed by ancestor number: 1 = JohnPaul, father of n = 2n, mother of n = 2n+1.
// grade: "ok" (confirmed by a record), "strong", "lead" (a clue to check), "family" (family knowledge, no record yet).
// branch: roche | begley | lasalle | kent | root
// Rules (see FAMILY-NOTES.md): living people get name, year and relationship only;
// nothing about the 1948 Kent case; nothing about how Marion died.

window.FAMILY = {
  title: "JohnPaul’s Ancestors",
  subtitle: "Roche · Begley · LaSalle · Kent",
  updated: "22 December 2026",

  people: {
    1: { name: "JohnPaul Roche", years: "", branch: "root", grade: "ok", living: true,
         place: "",
         story: "The four family lines on this site meet in JohnPaul: Roche and Begley on his father’s side, LaSalle and Kent on his mother’s. His grandparents’ obituaries name him among their grandchildren: Rosemary Kent LaSalle’s in 2015 and Paul A. LaSalle’s in 2016, which lists him (as “JohnPal”) with his brothers and sisters.",
         siblings: [{ name: "Emma Roche" }, { name: "Matthew Roche" }, { name: "Thomas Roche" }, { name: "MaryGrace Roche" }, { name: "Joseph Roche" }, { name: "Sophia Roche" }],
         src: ["ob", "obPL"] },

    2: { name: "Thomas Henry Roche", years: "", branch: "roche", grade: "strong", living: true,
         place: "",
         story: "JohnPaul’s father. Rosemary Kent LaSalle’s 2015 obituary lists “Rosemary (Tom) Roche” among her children, and Paul A. LaSalle’s 2016 obituary names the Roche grandchildren.",
         src: ["ob"] },

    3: { name: "Rosemary LaSalle", full: "Rosemary LaSalle Roche", years: "", branch: "lasalle", grade: "ok", living: true,
         place: "Yonkers, New York",
         story: "JohnPaul’s mother, daughter of Paul A. LaSalle and Rosemary Kent. Annunciation School in Crestwood lists her as “Rosemary LaSalle Roche ’83”, and the parish named her among Paul’s children in 2010.",
         siblings: [{ name: "Mary LaSalle", note: "Mrs Cahill." }, { name: "Robin LaSalle", note: "Mrs Angelilli." }, { name: "Kathleen LaSalle", note: "Mrs Brown." }, { name: "Elizabeth LaSalle" }, { name: "Paul A. LaSalle Jr.", years: "1962–1989", note: "Baptised in 1962 with his grandparents Phillip and Mary La Salle as godparents; died in 1989." }, { name: "Teresa LaSalle", note: "Mrs Gallo." }, { name: "Philip LaSalle" }],
         src: ["award", "class", "ob"] },

    4: { name: "Thomas Patrick Roche", years: "1929–2020", branch: "roche", grade: "strong",
         place: "Bronx, New York",
         story: "JohnPaul’s paternal grandfather, born in New York in 1929, the son of Patrick Roche of Limerick and Mary O’Connell of Kerry. In 1950 he was 20, living with his mother and his sister Marion at 2170 Washington Avenue in the Bronx and working in an office at a broadcasting company. He married Agnes Begley. Living at Melville, Long Island, he died on 4 December 2020, aged 91, and is buried with Agnes at Gate of Heaven Cemetery, Hawthorne.",
         siblings: [{ name: "Marion P. Roche", years: "c.1930–31", note: "Thomas Patrick’s sister. In 1950 she was 19 and a telephone operator." }],
         src: ["cen1940roche", "cen1950", "goh"] },

    5: { name: "Agnes Begley", full: "Agnes Roche, née Begley", years: "1932–2005", branch: "begley", grade: "strong",
         place: "Cregganbane, Crossmaglen → New York",
         story: "JohnPaul’s paternal grandmother. She grew up on the Begley farm on Cregganbane Road outside Crossmaglen in south County Armagh, now Northern Ireland, one of seven children of Henry Begley and Agnes Rice, born on 24 December 1932. Her older sisters Mary and Peggy went to New York first, and Bridget followed them at 19; Agnes came after them, applied for her Social Security card in September 1952, married Thomas Patrick Roche in New York, and died on 6 February 2005, aged 72; she is buried at Gate of Heaven Cemetery, Hawthorne. Her family in Crossmaglen still remembers her each year in a Mass for “John Begley, Margaret Clyne & Agnes Roche, Cregganbane & New York.”",
         siblings: [
           { name: "Mary Begley", years: "1926–1989", note: "Oldest sister; probably Mary McGeever; died in Monroe, NY." },
           { name: "Peggy (Margaret) Begley", years: "1928–2002", note: "Sister; married a Clyne; died in Deposit, NY." },
           { name: "Bridget Begley", years: "1929–2019", note: "Followed her sisters to New York at 19; married Frederick C. Wingerter in 1952; lived in the Bronx, Lindenhurst and Deposit, NY." },
           { name: "John Gerard Begley", years: "1931–1986", note: "Brother; stayed in Crossmaglen." },
           { name: "Pat Begley", years: "1937–2019", note: "Brother; of Silverbridge, Co. Armagh." },
           { name: "Henry Begley", years: "–2023", note: "Brother; of Cregganbane Road, Crossmaglen." }
         ],
         src: ["georgic1952", "bHenry", "bBridget", "bPat", "ucMass", "goh", "town"] },

    6: { name: "Paul A. LaSalle", full: "Paul Anthony LaSalle", years: "1923–2016", branch: "lasalle", grade: "ok",
         place: "Missouri → Bronx → Crestwood, NY",
         story: "JohnPaul’s maternal grandfather, born on 11 February 1923 in Missouri to Philip and Mary LaSalle; his father was a civil engineer and construction superintendent with the Foundation Company of New York, and the children’s birthplaces show the family moving with his work (his older brother Philip was born in Ohio in 1921). By 1943 the family lived in Westchester. Paul enlisted in the Army in New York City on 15 February 1943 and served as a medic; his brother Philip enlisted a month later. He graduated from Iona College and earned an MBA at City College. He married Rosemary Kent in the Bronx in 1952; they lived on Sedgwick Avenue in the Bronx in 1962 and later in Crestwood, where they belonged to Annunciation parish. In 2010 Annunciation parish gave him its Gabriel Award: he and Rosemary were Eucharistic ministers, and he opened the church every day. He died on 28 January 2016 and is buried at St Mary’s Cemetery, Yonkers.",
         siblings: [{ name: "Philip J. LaSalle Jr.", years: "1921–1950", note: "Older brother, born 25 May 1921 in Ohio. A surveyor with three years of college, he enlisted in March 1943 and served as first sergeant of the 303rd Engineer Combat Battalion, 78th Infantry Division. Later a junior executive at Revere Copper & Brass. He died of burns on 5 September 1950 at Faxton Hospital, Utica, after the Robinson Airlines DC-3 crash of 4 September, days after being best man at his brother John’s wedding in Bronxville. Buried at Holy Mount Cemetery, Eastchester." }, { name: "John Joseph LaSalle", years: "1917–1989", note: "Older brother. Married Wilma Crocker on 2 September 1950 (licence from Eastchester; wedding in Bronxville), with his brother Philip as best man." }, { name: "Marjorie LaSalle", years: "1914–", note: "Married Albert Bodnar in 1940." }, { name: "Phyllis LaSalle", years: "1914–1986", note: "Mrs Hanrahan." }, { name: "Vincent de Paul LaSalle", years: "1920–" }, { name: "Zoe LaSalle", years: "1930–1993", note: "Younger sister." }, { name: "Joseph LaSalle", years: "1930–", note: "Youngest brother, born in New Jersey." }],
         src: ["cen1950ls", "bap1962", "hs1945", "hs1950b", "obPL", "enlPL", "enlPJ", "nysdi1950", "nysmi1950", "fagPL", "mar", "award", "ob"] },

    7: { name: "Rosemary Kent", full: "Rosemary Kent LaSalle", years: "1931–2015", branch: "kent", grade: "ok",
         place: "Yonkers, New York",
         story: "JohnPaul’s maternal grandmother, the daughter of Francis and Helen Kent. She married Paul LaSalle in 1952, and they were married for 62 years. She taught at Fordham Preparatory School, and Annunciation parish remembered her among its families. Her sisters were Patricia, Marian and Barbara. The 1940 census finds her, aged 8, at 26 Kimball Avenue, Yonkers, with her parents and sisters. In 1950, aged 18, she was living with her grandmother Helen Ladick, her aunt Alberta and Alberta’s husband Robert Murphy, and her sisters Marian and Barbara, on Baldwin Place in the town of Oyster Bay, Long Island.",
         siblings: [{ name: "Patricia Kent", years: "c.1929–", note: "Later Gaffney-Sirola. Under 1 in the 1930 census, 10 in 1940." }, { name: "Marian Kent", years: "c.1932–", note: "Later King. Marion, 7, in 1940; with her grandmother Ladick in 1950." }, { name: "Barbara Kent", years: "c.1935–", note: "Later Schubart. 5 in 1940; with her grandmother Ladick in 1950." }],
         src: ["cen1950ladick", "cen1940kent", "ob", "mar", "school", "prep", "ram"] },

    8: { name: "Patrick Roche", years: "1902–", branch: "roche", grade: "strong",
         place: "Co. Limerick → Manhattan",
         story: "Born on 10 May 1902 in County Limerick (registered in Croom district), the eldest son of Michael Roche and Margaret Naughton, and raised at Ballynahown near Croom, one of at least seven children. At 23 he sailed to New York on the Cedric in April 1926 to join his uncle Thomas Roche, one of three of his father’s brothers already living in Manhattan. A laborer living on East 136th Street, he married Mary O’Connell at St Ignatius Loyola on Park Avenue on 10 February 1929. Their son Thomas Patrick was born later that year. The family was together in the Bronx in the 1940 census; by 1950 Mary was recorded as separated, living with the children.",
         siblings: [{ name: "Mary Roche", years: "c.1899–" }, { name: "Bridget Roche", years: "c.1901–" }, { name: "David Roche", years: "c.1904–" }, { name: "Thomas Roche", years: "c.1907–" }, { name: "James Roche", years: "c.1909–" }, { name: "John Roche", years: "1911–" }],
         src: ["bPatrickR", "c1911bal", "bDavidRoche", "cedric1926", "mar1929", "cen1940roche", "draftPR", "cen1950"] },
    9: { name: "Mary O’Connell", full: "Mary T. Roche, née O’Connell", years: "c.1906–", branch: "roche", grade: "strong",
         place: "Co. Kerry → Bronx",
         story: "Born in County Kerry about 1904–06, the daughter of David O’Connell and Julia O’Connor. At 18 she sailed from Ireland on the Centennial State, landing at Ellis Island on 20 March 1922; she gave her home as Knocknagoshel and her father as David, and was going to her cousin Mrs Nellie Brosnahan in New York. Living at 1109 Madison Avenue, she married Patrick Roche in 1929; a Julia O’Connell, perhaps her sister, was a witness. She probably grew up at Knocknagashel West, a farming townland near Castleisland in east Kerry, one of nine children of an Irish-speaking farm family. In 1950, recorded as separated, she lived with Thomas Patrick and Marion and was a naturalized citizen working as a nurse’s helper at a hospital in the Bronx.",
         siblings: [{ name: "Joseph O’Connell", years: "c.1894" }, { name: "David O’Connell", years: "c.1895" }, { name: "Thomas O’Connell", years: "c.1898" }, { name: "Hannah O’Connell", years: "c.1900" }, { name: "Richard O’Connell", years: "c.1902" }, { name: "Denis O’Connell", years: "c.1907" }, { name: "Julia O’Connell", years: "c.1908", note: "Probably the Julia O’Connell who witnessed Mary’s 1929 wedding." }, { name: "Patrick O’Connell", years: "c.1910" }],
         src: ["arr1922", "mar1929", "cen1940roche", "cen1950", "ker1911", "ker1901"] },
    16: { name: "Michael Roche", years: "1872–", branch: "roche", grade: "ok", place: "Croom, Co. Limerick",
         story: "Patrick’s father, named on his 1929 marriage certificate. Born on 13 October 1872 in Croom district, the son of Patrick Roche, a shepherd, and Mary Morrissy. A general labourer who could not read, he married Margaret Naughton in late 1898 (civil marriage, Croom district). In 1901 they lived at Cloongownagh near Adare, a few doors from his widowed father; by 1911 they were at Ballynahown, near Croom, with seven living children of eight born, and Margaret’s widowed father Thomas living with them. Three of his brothers, Thomas, David and Patrick, emigrated to Manhattan, and his son Patrick followed them in 1926.",
         siblings: [{ name: "Mary Roche", years: "1875–" }, { name: "Bridget Roche", years: "1876–" }, { name: "Ann (Annie) Roche", years: "1878–", note: "Married Michael Hayes." }, { name: "Thomas Francis Roche", years: "1881–1940", note: "Emigrated to Manhattan; the ‘uncle Thomas’ his nephew Patrick joined in 1926. A married stationary engineer, he died at his home, 1347 Third Avenue, on 24 August 1940, of illuminating-gas poisoning, which the medical examiner recorded as suicide. He was buried at St Raymond’s Cemetery." }, { name: "David Roche", years: "1885–1941", note: "An operating engineer at the Metropolitan Opera House; died at St Clare’s Hospital, Manhattan, on 11 June 1941 of natural causes, and was buried at St Raymond’s." }, { name: "Patrick Roche", years: "c.1883–1948", note: "Plumber in Manhattan; married Catherine Collins in 1924; died in the Bronx in 1948." }],
         src: ["bMichaelR", "marRN1898", "c1911bal", "c1901clo", "bDavidRoche", "cedric1926", "mar1929", "dThomasFR", "marDavidR", "marPatrickR"] },
    17: { name: "Margaret Naughton", full: "Margaret Roche, née Naughton", years: "1872–1951?", branch: "roche", grade: "ok", place: "Adare → Ballynahown, Croom, Co. Limerick",
         story: "Patrick’s mother, named with her maiden name on his 1929 marriage certificate. Born on 13 May 1872 at Adare, the youngest child of Thomas Naughton and Margaret Hanly. She married Michael Roche in 1898 and had eight children. On the 1911 census she is 36, can read and write, and has her widowed father Thomas, 78, living in her house. She may be the Margaret Roche who died in Croom district late in 1951, aged 78.",
         siblings: [{ name: "James Naughton", years: "1860–" }, { name: "Catherine Naughton", years: "1862–" }, { name: "Ellen Naughton", years: "1863–" }, { name: "Edmond Naughton", years: "1865–" }, { name: "Mary Naughton", years: "1867–" }, { name: "Thomas Naughton", years: "1870–" }],
         src: ["bMargaretN", "marRN1898", "c1911bal", "c1901clo", "mar1929", "marNH1859"] },
    18: { name: "David O’Connell", full: "David J. O’Connell", years: "1867–1925?", branch: "roche", grade: "ok", place: "Knocknagashel West, Co. Kerry",
         story: "Mary’s father, named on her 1929 marriage certificate and on her 1922 arrival record (“father David O’Connell, Knocknagoshel”). Very probably the David J. O’Connell who farmed at Knocknagashel West, near Castleisland, Co. Kerry: aged 34 in 1901 and 44 in 1911, Irish-speaking, married about 1892–93, with nine children, all living. In 1916 a David O’Connell of Knocknagoshel signed the petition to make Knocknagoshel a parish separate from Brosna. Occupiers named Joseph, Luke and Daniel Connell held land in the townland in Griffith’s Valuation (c.1852).",
         src: ["bDavidOC", "marOC1893", "mar1929", "ker1911", "ker1901", "kerPet"] },
    19: { name: "Julia O’Connor", full: "Julia O’Connell, née O’Connor", years: "1869–", branch: "roche", grade: "ok", place: "Knocknagashel West, Co. Kerry",
         story: "Mary’s mother, named with her maiden name on Mary’s 1929 marriage certificate. Probably the Julia O’Connell of Knocknagashel West, aged 31 in 1901 and 42 in 1911, mother of nine.",
         src: ["mar1929", "arr1922", "ker1911", "ker1901"] },
    10: { name: "Henry Begley", years: "1874–1951", branch: "begley", grade: "strong", place: "Cregganbane, Crossmaglen",
         story: "Agnes’s father, born on 14 June 1874, one of the children of John Begley and Margaret McArdle of Creggan Bane (his brothers and sisters Michael, Peter, Bridget and Mary were born there between 1871 and 1878). He is on the family farm in the 1901 and 1911 censuses (aged 25 and 36), and in 1912 the valuation books transfer the farm from his father John to him; he still held it in the late 1920s. In his fifties he married Agnes Rice, a neighbour’s daughter from the same townland, and they had seven children between 1926 and 1937. Agnes and two of her sisters named him as their father on their American Social Security applications.",
         src: ["ssAgnes", "ssMary", "ssMargaret", "mhp1989", "bHenryBirth", "bHenry", "bBridget", "c1", "c5", "proni1912", "griff18"] },
    11: { name: "Agnes Rice", full: "Agnes Begley, née Rice", years: "1900–1983", branch: "begley", grade: "ok", place: "Cregganbane, Crossmaglen",
         story: "Agnes’s mother, after whom she was named. Her daughters’ Social Security applications give her maiden name as Rice. She was born in 1900 at Creggan Bane Glebe, the eldest daughter of Patrick Rice and Catherine Quinn: the 1901 census finds her there as a baby, and by 1911 the Rices had moved to Sheetrim, near Cullyhanna, where Agness, 10, was one of eight children. Two of her brothers, Michael J. and Francis, also went to New York. Her death in November 1983 fits the family’s November anniversary Mass, but needs a record.",
         siblings: [{ name: "Michael Joseph Rice", years: "1896–", note: "Married in New York City." }, { name: "Mary E. (Minnie) Rice", years: "c.1898–" }, { name: "Rose Ann Rice", years: "c.1899–" }, { name: "Francis Rice", years: "1903–", note: "Married Anna May Clarke Wingerter in New York City." }, { name: "Cecilia Rice" }, { name: "Stephen Rice" }, { name: "Bernard Rice" }],
         src: ["ssAgnes", "ssMary", "ssMargaret", "riceC1901", "riceC1911", "riceMarM", "riceMarF"] },
    12: { name: "Philip J. LaSalle", full: "Philip Joseph LaSalle", years: "1891–1967", branch: "lasalle", grade: "strong",
         place: "Cohoes, NY → Ohio → Kansas City → Yonkers",
         story: "Paul’s father, born on 8 November 1891 in Cohoes, a mill town north of Albany with a large French-Canadian community. His father George was born in Vermont and his mother Delina in Canada, and the family name was written Lazell, Lozelle and Loselle in the records of his youth. He married Mary Mae Keefe in Troy in 1913. The children’s birthplaces show the family moving: Philip Jr. was born in Ohio in 1921, Paul in Kansas City in 1923 and Joe in New Jersey in 1930. By 1930 they were in Yonkers, and in 1940 Philip was in Austin, Texas, where a “Philip La Salle, job engineer” of The Foundation Company helped rebuild the Austin Dam. His 1967 obituary calls him a civil engineer and construction superintendent with the Foundation Company of New York, a firm that built dams and foundations across the country. He lived in Yonkers for 38 years and died there on 19 May 1967; he is buried at Holy Mount Cemetery. His own records trace the career: in 1917 his draft card, signed at Troy as Philip Joseph Loselle, called him a surveyor for the New York Foundation Company working at Cincinnati, Ohio; the 1940 census found him lodging in Austin, Texas, with his son Philip, a civil engineer in building construction; and the 1950 census at Yonkers recorded him as a civil engineer in construction.",
         src: ["cen1940austin", "cen1950ls", "cen1910dover", "draft1917PL", "bap1962", "hs1967", "cen1930ls", "obPL", "fagPL", "kdf1950", "austin1939", "fsPhilip", "hs1950b"] },
    13: { name: "Mary Mae Keefe", full: "Mary Mae LaSalle, née Keefe", years: "1894–1977", branch: "lasalle", grade: "strong",
         place: "Potsdam, NY → Yonkers",
         story: "Paul’s mother, born on 11 February 1894 in Potsdam, St. Lawrence County, in the far north of New York, the daughter of Edward Keefe, a stonecutter, and Mary Grady. Her father died when she was seven, and she grew up with her widowed mother, her brothers Edward and Bernard, and her Irish-born grandmother Ellen. She married Philip LaSalle in Troy in 1913 and raised eight children as the family followed his engineering work. She and Philip were godparents to Paul’s son in 1962. She died on 19 September 1977 in Massena, not far from where she was born.",
         src: ["cen1950ls", "bap1962", "cen1930ls", "fsMary", "kgCen1900", "kgCen1910", "fagPL"] },
    14: { name: "Francis E. Kent", full: "Dr. Francis Eugene Kent", years: "1896–c.1960", branch: "kent", grade: "strong",
         place: "Manhattan → Yonkers",
         story: "Rosemary’s father. Born in 1896, he grew up in Washington Heights; his father, a city policeman, died when he was four, and his widowed mother Minnie raised seven children; in the early 1920s Francis lived with her, his brother John F. and his sister Mary L. at 510 West 171st Street. He earned his A.B. at Columbia College in 1923 and his M.D. at Long Island College Hospital in 1926, served as a lieutenant in the Army Medical Reserve, and practiced as a physician in Yonkers, with an office at 928 McLean Avenue by 1938. The 1930 and 1940 censuses find the family at 26 Kimball Avenue, Yonkers, where in 1940 he told the enumerator he worked 80 hours a week in private practice. He was also an assistant surgeon at Roosevelt Hospital. In August 1948 a Westchester County grand jury indicted him for first-degree murder in the death of his wife Helen (New York Times, 21 August 1948); how the case ended has not yet been found, but the 1950 census lists him, widowed, as an inmate of Matteawan State Hospital at Beacon, the state hospital for the criminally insane. He died around 1960–61.",
         siblings: [{ name: "John F. Kent", years: "1888/89–", note: "Born at Hoosick Falls." }, { name: "Purfield James Kent", years: "1891–", note: "Born at Hoosick Falls." }, { name: "Walter Joseph Kent", years: "1893–" }, { name: "Helen G. Kent", years: "1895–" }, { name: "Mary Loretta Kent", years: "1897–", note: "Later Mrs Morella." }, { name: "Regina P. Kent", years: "1900–", note: "Perhaps the youngest child listed as Lillie E. (9) in 1910 and Lily (14) in 1915." }],
         src: ["cen1950kentF", "cen1940kent", "cen1930kent", "cen1925kent", "cen1920kent", "cen1915kent", "cen1910kent", "nyt1948b", "ssFrancis", "draft1942", "cen1900kent", "amd1929", "amdyonk", "col1923", "lich", "vote1924", "cct1961", "ob"] },
    15: { name: "Helen Ladick", full: "Helen L. Kent, née Ladick", years: "1902–1948", branch: "kent", grade: "strong",
         place: "New York → Yonkers",
         story: "Rosemary’s mother. Born in New York on 24 August 1902, the daughter of Albert B. and Helen G. Ladick, with a younger sister, Alberta. She married Dr. Francis Kent around 1928–30 and raised four daughters in Yonkers; the 1930 and 1940 censuses find them at 26 Kimball Avenue. On 31 July 1948 she was shot and killed at the family home, 19 Heights Drive, Yonkers. Her husband, Dr. Francis E. Kent, was indicted by a Westchester County grand jury for first-degree murder in her death (New York Times, 2 and 21 August 1948); the outcome of the case has not yet been found in the records. She is buried with her parents in the Ladick family plot at Trinity Roman Catholic Cemetery, North Amityville, Long Island.",
         siblings: [{ name: "Alberta Ladick", years: "1910–1988", note: "Married Robert J. Murphy in the Bronx, 1937." }],
         src: ["cen1920ladick", "cen1915ladick", "cen1910ladick", "cen1940kent", "cen1930kent", "nyt1948a", "nyt1948b", "fagHK", "fagAL", "ob", "bHelenL1902"] },
    20: { name: "John Begley", years: "c.1840–1908", branch: "begley", grade: "ok", place: "Creggan Bane Glebe",
         story: "Henry’s father, farmer of lot 18 in Creggan Bane Glebe, the holding shown under his name in Griffith’s Valuation. With his wife Margaret McArdle he had at least six children between 1871 and 1878, including Henry. The 1901 and 1911 censuses list Henry as his son. The valuation books show him renting lot 18 (6 acres 3 roods 25 perches, valued £3 15s) from 1864, first from Rev. William Barlow and then from the Church Temporalities Commissioners; he took over James Begley’s lot 16 in 1879 and lot 20B in 1880, and about 1880–81 lots 16 and 18 were combined and marked “In fee”: the family had bought the land outright, as glebe tenants could under the Irish Church Act. He died in 1908, aged about 68 (death registered in Castleblayney district), and the farm passed formally to Henry in 1912.",
         src: ["bHenryBirth", "c1", "griff18", "proni1912", "wb1", "wb3", "wb4", "wb5"] },
    21: { name: "Margaret McArdle", full: "Margaret Begley, née McArdle", years: "c.1840–", branch: "begley", grade: "ok", place: "Creggan Bane Glebe",
         story: "Henry’s mother, named in the civil birth index of her children. Born about 1840–43; the 1911 census gives her birthplace as County Louth, just across the border. She was probably a daughter of Henry McArdle, who farmed at Courtbane in Creggan parish, County Louth, just over the border from Creggan Bane, and Bridget Hughes; her brothers Philip, Francis and Felix were still farming at Courtbane in 1901. Her marriage to John Begley, about 1870, should be at Dundalk. She was alive in April 1911 and does not appear in the death index up to 1921, so she probably died after partition (the FamilySearch tree’s 1915 date has no record behind it). In 1935 a Catherine McArdle of Cregganbane, spinster, left her estate to “Harry Begley, farmer”, perhaps Margaret’s sister Catherine (baptised 1851).",
         src: ["bHenryBirth", "c1", "c5", "griffCourt", "dHenryMcA", "wb1", "wb9"] },
    22: { name: "Patrick Rice", years: "1877–", branch: "begley", grade: "strong", place: "Creggan Bane Glebe → Sheetrim",
         story: "Agnes Rice’s father, named with his wife on two of his sons’ New York marriage records. Born on 12 March 1877 at Crossmaglen and baptised the next day, the son of Francis Rice and Catherine Shevlin. He married Catherine Quinn in Castleblayney district at the end of 1894. In 1901 he lived in Creggan Bane Glebe, the Begleys’ townland, and by 1911 at Sheetrim near Cullyhanna, with eight children.",
         src: ["bPatRice", "marRQ1894", "riceC1901", "riceC1911", "riceMarM", "riceMarF"] },
    23: { name: "Catherine Quinn", full: "Catherine Rice, née Quinn", years: "c.1872–", branch: "begley", grade: "strong", place: "Crossmaglen",
         story: "Agnes Rice’s mother, named on her sons’ New York marriage records. Probably the Catherine Quin born on 6 November 1872 and baptised at Lower Creggan the next day, daughter of Bernard Quinn and Ellen Smyth of Cullyhanna Little, next door to Sheetrim where she and Patrick were living in 1911; she named two of her children Mary Ellen and Bernard.",
         src: ["bCathQ", "marRQ1894", "riceC1901", "riceC1911", "riceMarM", "riceMarF"] },
    32: { name: "Patrick Roche", years: "c.1843/52–1914", branch: "roche", grade: "strong", place: "Mondellihy & Cloongownagh, Co. Limerick",
         story: "Michael’s father, named on Michael’s civil birth record and on the New York records of three more of his sons. A shepherd, he and Mary Morrissy registered children at Croom from 1872, at Mondellihy among other places. By 1901 he was a widower of about 47 at Cloongownagh, near Adare, a few doors from Michael’s young family, with Thomas, Annie, Pat and David still at home. In 1911, still a shepherd and widower, he shared his house with his son Patrick and his married daughter Annie Hayes; Thomas, David and Patrick later went to New York. Both of his homes, Mondellihy and Cloongownagh, were on the estate of George Fosbery, where he probably worked as shepherd. He probably died in Croom district in January–March 1914, aged 64 (the 1917 death at 83 belongs to a Patrick Roche of Ballingarry). In 1851 a Michael Roche and a John Morrissy were next-door householders on Main Street, Croom, both renting from the Earl of Dunraven. His father was a Michael Roche of Croom, but two families fit and the records found so far can’t yet tell them apart: Michael Roche and Bridget Purcell (married 1831), whose son Patrick was baptised on 23 March 1843, which fits his age of 67 in 1911 and the naming of his second daughter Bridget; or Michael Roche and Ellen O’Flaherty (married 1837), whose son Patrick was baptised on 4 May 1852, which fits his age of 47 in 1901 and 64 at death. His civil marriage to Mary Morrissy (about 1864–72) names his father and would settle it.",
         src: ["dDavidR1941", "bMichaelR", "rocheKids", "c1901clo", "dThomasFR", "wrl7", "wrl8", "wrl9", "wrl10", "wrl11", "wrl12"] },
    33: { name: "Mary Morrissy", full: "Mary Roche, née Morrissy", years: "c.1847–1885?", branch: "roche", grade: "strong", place: "Croom, Co. Limerick",
         story: "Michael’s mother, named on the civil birth records of her children (Michael 1872, Mary 1875, Bridget 1876, Ann 1878, Thomas 1879, and later sons) and on the New York certificates of three of her sons. She may be the Mary Roche who died in Croom district late in 1885, aged 38, leaving Patrick a widower with young children.",
         src: ["bMichaelR", "rocheKids", "dThomasFR"] },
    34: { name: "Thomas Naughton", years: "c.1833–1919?", branch: "roche", grade: "ok", place: "Adare & Croom, Co. Limerick",
         story: "Margaret’s father, recorded on the 1911 census as ‘Father to Wife’ in Michael Roche’s house at Ballynahown, aged 78, a widower and old-age pensioner who could not read or write. He married Margaret Hanly in the Catholic parish of Adare on 27 November 1859 and had at least seven children between 1860 and 1872. He may be the Thomas Naughten baptised at Fedamore, next to Croom, on 13 November 1833, son of William Naughten and Margaret Sheehan, but that is unproven.",
         src: ["c1911bal", "marNH1859", "bMargaretN", "wrl4", "wrl5"] },
    35: { name: "Margaret Hanly", full: "Margaret Naughton, née Hanly", years: "", branch: "roche", grade: "strong", place: "Adare, Co. Limerick",
         story: "Margaret Naughton’s mother, named on her 1872 civil birth record. Married Thomas Naughton at Adare in 1859; the Adare Catholic register records their daughter Ellen’s baptism on 27 December 1863, parents “Thomas Naughton and Margarita Hanley”. A James, Catherine and John Hanly were living at Ballylongford, Adare, on the Fosbery estate in 1850, perhaps her family (possible only). She had died by 1911.",
         src: ["bMargaretN", "marNH1859", "wrl5", "wrl16"] },
    36: { name: "Joseph Connell", years: "c.1820s–1890s?", branch: "roche", grade: "strong", place: "Knocknagashel, Co. Kerry",
         story: "David O’Connell’s father, named on David’s civil birth record (born 8 July 1867, baptised at Brosna). Probably the Joseph Connell who held three lots from Lady Anne Headley in Griffith’s Valuation (1853): Knocknagashel West lot 17 (house, outbuilding and 7 acres, valued £2 5s), West lot 18 (31 acres held jointly with David Reidy, with a house sub-let to Thomas Broder), and Knocknagashel East lot 6 (house, outbuilding and 8½ acres, valued £2 12s). A Timothy Shine farmed next door. His children included Ellen (1865) and David (1867), and probably a Joseph (b. 1861) who died in Grand Rapids, Michigan, in 1929.",
         src: ["bDavidOC", "griffKnock", "kgv1"] },
    37: { name: "Mary Horan", full: "Mary Connell, née Horan", years: "", branch: "roche", grade: "strong", place: "Co. Kerry",
         story: "David O’Connell’s mother, named on his 1867 civil birth record.", src: ["bDavidOC"] },
    38: { name: "David Connor", years: "c.1836–1894?", branch: "roche", grade: "strong", place: "Knocknagashel, Co. Kerry",
         story: "Julia O’Connor’s father, named on her civil birth record (born 19 May 1869 at Knocknagashel). A farmer there with at least seven children, among them Mary (1865), Thomas (1866), Patrick (1871), David (1873), Denis (1876) and John; Patrick and John went to Manchester, New Hampshire. He had died by 1901, possibly the David Connor who died in Tralee district early in 1894, aged 58.",
         src: ["bJuliaOC"] },
    39: { name: "Julia Long", full: "Julia Connor, née Long", years: "c.1840–1924", branch: "roche", grade: "strong", place: "Knocknagashel Village, Co. Kerry",
         story: "Julia O’Connor’s mother, named on her children’s birth records and on two of her sons’ American records. In 1901, a widowed farmer of 59, she lived in Knocknagashel Village with three of her sons and her own mother, Johanna Long, aged 94. She died in the Tralee registration district in January–March 1924, aged 84.",
         src: ["bJuliaOC", "kerLong1901", "kdJulia"] },
    79: { name: "Johanna Long", years: "c.1807–", branch: "roche", grade: "strong", place: "Knocknagashel, Co. Kerry",
         story: "Julia Long’s mother, living with her daughter in Knocknagashel Village in 1901 at the age of 94: born about 1807, she is the earliest ancestor yet found on the Roche side. Griffith’s Valuation (1853) shows a Johanna Long holding lots 45 and 46 in Knocknagashel West in her own name, about 61 acres valued at £12 18s, with sub-tenants Cornelius Bresnahan, John Tobin and Elizabeth Long; a woman holding land in her own name was usually a widow. In 1901 she could read and spoke both Irish and English. JohnPaul’s 4× great-grandmother.",
         src: ["kerLong1901", "griffKnock", "kgv2"] },
    56: { name: "John Kent", years: "c.1830–1865", branch: "kent", grade: "ok", place: "Ireland → Schaghticoke → Hoosick, NY",
         story: "Patrick’s father, an Irish-born shoemaker. He came to New York about 1850 with his parents and younger brothers and sister, and in 1855 was living with them at Schaghticoke, Rensselaer County: “John Kent Jr, 24, Shoe Maker”. He married Mary Kelly, was in Easton, Washington County, in 1860 and at Hoosick by 1865, a naturalized citizen with seven children born. On the night of 18 August 1865 he was killed by the Troy & Boston express train just above Eagle Bridge, aged about 35; a Troy paper mentioned his father living at Eagle Bridge. He is buried at St. Mary’s, Hoosick Falls, under the stone “John Kent 1830–1865, Mary his wife 1829–1889”.",
         siblings: [{ name: "Bridget Kent (Mrs. James Doyle)", years: "c.1838–1910" }, { name: "Patrick Kent", years: "c.1841–" }, { name: "Thomas Kent", years: "c.1843–" }],
         src: ["kentStone", "kent1855", "kent1860", "kent1865", "tdt1865", "dThomasKent"] },
    57: { name: "Mary Kelly", full: "Mary Kent, née Kelly", years: "1829–1889", branch: "kent", grade: "ok", place: "Ireland → Hoosick Falls, NY",
         story: "Patrick’s mother, born in Ireland in 1829. Her maiden name, Kelly, is on the death certificates of two of her sons. Widowed in 1865 with young children, she raised them at Hoosick; two of her sons, Patrick and James, became New York City policemen. In 1880 she was a widow keeping house at Hoosick Falls. She died there on 1 December 1889 and was buried from St. Mary’s beside her husband.",
         src: ["dThomasKent", "dJamesKent", "kentStone", "kent1865"] },
    58: { name: "James Purfield", full: "James Dennis Purfield", years: "c.1837–1876", branch: "kent", grade: "ok", place: "Ireland → Newark → New York",
         story: "Mary Purfield’s father, named on her death certificate, born in Ireland about 1838. He was naturalized on 17 September 1860 in the New York Court of Common Pleas, giving his address as 27 Cliff Street (probable match), lived in Newark in the 1860s and then New York City, and had children Mary, Dennis, Julia, Teresa, Annie and Nellie (the last two died as infants). He died at 218 Scott Street, Jersey City, on 1 June 1876, aged 41 per the New Jersey death index, and is buried at Calvary Cemetery, Queens. The Purfield surname is concentrated around Balbriggan in north County Dublin, which may be where he came from, though no baptism has been found there. A Brooklyn will notice of 1909 named his children together with those of Michael Purfield (1832–1887) of Peoria, Illinois, who was very probably his brother.",
         siblings: [{ name: "Michael Purfield (probable brother)", years: "1832–1887" }, { name: "Annie Smith (possible sister)", years: "–by 1909" }],
         src: ["dMaryKent", "bapMaryP", "purfStone", "wp1", "wp2", "wp4"] },
    59: { name: "Ellen Cronin", full: "Ellen E. Purfield, née Cronin", years: "c.1841–1908", branch: "kent", grade: "ok", place: "Ireland → Newark → Bronx",
         story: "Mary Purfield’s mother, named on her death certificate, born in Ireland about 1841. A widow by 1880, she died in the Bronx on 17 May 1908; her own death certificate names her parents as Denis Cronan and Ann Walsh.", src: ["dMaryKent", "dEllenP", "purfStone"] },
    62: { name: "Richard Dunn", years: "1851–1940", branch: "kent", grade: "ok", place: "Co. Waterford → Hastings-on-Hudson → Bronx",
         story: "Helen Gertrude Dunn’s father, named on her Social Security claim. Born on 12 May 1851 in County Waterford, he came to America at about 17 in 1868–69 and went first to Hastings, where he worked at the marble quarry, then as a gardener at Bayonne, New Jersey, where he married, and then worked for sixty years as a gardener and estate superintendent at Hastings-on-Hudson, twenty-five of them running the Robert Behr estate; he also served as a Hastings road commissioner. After his first wife Mary died he married Catherine (Kate) Murphy in 1896 and had four more children, among them Dr. Maurice Leo Dunn. He bought and sold Hastings building lots with a Maurice Dunn (c.1843–1906), a saloon keeper there who was probably his elder brother. He died in the Bronx on 12 January 1940, aged 88, attended by his granddaughter’s husband Dr. Francis E. Kent, and is buried at St. Joseph’s Cemetery, Yonkers.",
         siblings: [], src: ["hn1929", "ssHelenD", "dRichardDunn", "obRichardDunn", "deed1891", "cen1880dunn"] },
    63: { name: "Mary Bryan", full: "Mary Dunn, née Bryan (O’Brien)", years: "c.1845–1891/96", branch: "kent", grade: "ok", place: "Tramore, Co. Waterford → Hastings-on-Hudson",
         story: "Helen Gertrude’s mother, named as Mary Bryan on Helen’s Social Security claim and as Mary O’Bryan on her daughter Agnes’s 1908 death certificate. Born in Ireland about 1845; a 1929 Hastings News article on Richard’s 78th birthday says he married “Miss Mary O’Brien, from Traymoore, County Waterford”, almost certainly Tramore, the seaside town south of Waterford city. They married at Bayonne, New Jersey, about 1873 and had at least seven children, among them Mary, Thomas, Helen, Catherine, Agnes, Richard and Margaret. She was alive in June 1891, when she and Richard sold six building lots in Hastings to Maurice Dunn, and had died by 1896, possibly the Mary A. Dunn who died at Dobbs Ferry in August 1893.",
         src: ["hn1929", "ssHelenD", "dAgnesDunne", "deed1891", "cen1880dunn"] },
    112: { name: "John Kent", full: "John Kent Sr.", years: "c.1789–1865", branch: "kent", grade: "ok", place: "Ireland (Castlerea?) → Schaghticoke → Eagle Bridge, NY",
         story: "John Kent’s father: in the 1855 New York census at Schaghticoke he is “John Kent 56, Father”, with his wife Margaret and their children John Jr., Bridget, Patrick and Thomas, all born in Ireland and five years in the town. In 1860 he, Margaret, Bridget and Thomas were working in the household of Rev. John McDermott at White Creek, whose birthplace is written as Castlerea, Ireland, and who may have brought them from his own parish in County Roscommon. In June 1865 he was a laborer in a $700 frame house at White Creek, which takes in Eagle Bridge, with Margaret, “mother of 12 children”, and their daughter Bridget. He died on 28 August 1865, aged 76, ten days after his son John, and is buried at St. Patrick’s Cemetery, Cambridge, New York (Find a Grave transcription). JohnPaul’s 4× great-grandfather.",
         src: ["kent1855", "kent1860wc", "wk1", "wk2", "wk5"] },
    113: { name: "Margaret Kent", years: "c.1807–1874", branch: "kent", grade: "ok", place: "Ireland → Schaghticoke → Eagle Bridge, NY",
         story: "John Kent’s mother: “Wife” of John Kent Sr. in the 1855 census, and in 1865 recorded as the mother of 12 children. In 1870 she was a widow at White Creek living with her daughter Bridget Doyle. She died on 8 February 1874, aged 67, and is buried beside her husband at St. Patrick’s, Cambridge. Her maiden name is still unknown.", src: ["kent1855", "kent1860wc", "wk1", "wk3", "wk5"] },
    118: { name: "Denis Cronan", years: "", branch: "kent", grade: "strong", place: "Ireland",
         story: "Ellen Cronin’s father, named on her 1908 death certificate.", src: ["dEllenP"] },
    119: { name: "Ann Walsh", years: "", branch: "kent", grade: "strong", place: "Ireland",
         story: "Ellen Cronin’s mother, named on her 1908 death certificate.", src: ["dEllenP"] },
    24: { name: "George LaSalle", full: "George Lozelle (LaSalle)", years: "1866–1941", branch: "lasalle", grade: "ok", place: "Pittsford, Vermont → Cohoes, NY → Troy",
         story: "Philip’s father, born at Pittsford, Rutland County, Vermont, on 11 February 1866 by the French Catholic church’s record (“George Lonzo”, mother Maria “Goeslin” of Pittsford) or 14 February by the town clerk’s (“George Lourett”, son of Phillip and Maria). Two independent birth records, the 1870 census (George, 4, in Philip and Maria’s household), the 1896 pension list (a minor of Philip Loeselle at Port Chester) and his own children’s names all make him the son of Philip, a French-Canadian shoemaker, and Maria Joslin (Gosselin), a Vermont-born daughter of Quebec parents. The clerks never could spell the name: his birth was written Lourett, his father’s wedding Griswold, and George himself appears as Lazell, Lozlle and Lozelle. He married Delina about 1886 and they raised George, Philip, Nettie, Dewey, Maude, Mary and Harold, living in Rye and then Cohoes. He died at Troy on 22 December 1941; his sons Philip, Dewey and Harold were among his bearers, and he is buried in St. Mary’s Cemetery there.",
         src: ["cen1910dover", "wl1", "lqBirth", "lqCen1870", "lqCen1900", "lqDeath", "ttr1941", "cen1930ls", "fsPhilip"] },
    25: { name: "Delina", full: "Delina Loselle (maiden name unknown)", years: "1867–1951", branch: "lasalle", grade: "strong", place: "Canada → Cohoes, NY",
         story: "Philip’s mother, born in Canada in July 1867, in Montreal according to her obituary; she appears as Lerna, Lina and Delinah in the censuses from 1900 to 1950. She came to the United States in 1879, and died in Troy in August 1951; her obituary names her son Philip Loselle of Yonkers. Her maiden name, given as Sion in the FamilySearch tree, has no source behind it and still needs a record.",
         src: ["cen1910dover", "ttr1951", "cen1930ls", "fsPhilip"] },
    26: { name: "Edward Keefe", full: "Edmund (Edward) Keefe", years: "1858–1901", branch: "lasalle", grade: "ok", place: "Ipswich, Mass. → Potsdam, NY",
         story: "Mary Mae’s father. Born Edmund Keefe on 30 January 1858 in Ipswich, Massachusetts, to Irish parents Andrew Keefe and Mary Cronin, he moved with them to Potsdam as a boy and became a stonecutter, like many in that sandstone-quarrying town. He married Mary Grady about 1886–87 and had three children, Mary Mae, Edward and Bernard. In 1880 he was a 21-year-old stonecutter in his parents’ house at Potsdam, listed as Andrew and Mary’s son. He was an early member of the Knights of Columbus there. He died at Potsdam on 11 October 1901, aged 43; his stone reads “Edward M. Keefe 1858–1901”.",
         src: ["kgBirth", "wkg02", "kgCen1900", "kgDeathE", "kgBernard", "wkg11"] },
    27: { name: "Mary Grady", full: "Mary Keefe, née Grady", years: "c.1857–1918", branch: "lasalle", grade: "ok", place: "New York → Potsdam",
         story: "Mary Mae’s mother, named as Mary Grady on her son Bernard’s 1925 marriage record. Born in New York about 1857 to Irish parents; she was a dressmaker at Canton in 1880. She was widowed in 1901 and kept house in Potsdam for her three children and, by 1910, her aged mother Ellen. She died at Potsdam on 8 September 1918.",
         src: ["kgBernard", "kgCen1900", "kgCen1910", "kgDeathM"] },
    42: { name: "Henry McArdle", years: "c.1803–1870", branch: "begley", grade: "strong", place: "Courtbane, Creggan, Co. Louth",
         story: "Probably Margaret McArdle’s father. Griffith’s Valuation (1854) shows him farming at Courtbane in Creggan parish, County Louth, with Fergus McArdle, probably his brother, on the next holding; he and Bridget Hughes had children baptised at Upper Creggan in 1849 and 1851. He died at Creggan on 25 July 1870, aged 67. He may have been a son of Francis McArdle and Catherine Agnew, married at Upper Creggan in 1799, but his own baptism falls in a gap in the register.",
         src: ["griffCourt", "dHenryMcA", "bapFelix"] },
    43: { name: "Bridget Hughes", full: "Bridget McArdle, née Hughes", years: "c.1811–", branch: "begley", grade: "lead", place: "Co. Louth",
         story: "Probably Margaret McArdle’s mother, named on the baptisms of her younger children at Upper Creggan in 1849 and 1851. Possibly the Bridget Hughes baptised at Darver, County Louth, in June 1811, daughter of Art Hughes and Biddy Roddy, but only her name and age connect them.",
         src: ["bapFelix"] },
    44: { name: "Francis Rice", years: "c.1824–1887", branch: "begley", grade: "strong", place: "Crossmaglen",
         story: "Patrick Rice’s father, named on Patrick’s 1877 birth and baptism. He lived in Crossmaglen and died there in 1887, aged about 63; his widow Catherine was living on North Street in 1901. Probably the Francis Rice baptised at Upper Creggan on 14 September 1827, son of Joseph Rice and Bridget McCann: he is the only Francis Rice in the surviving registers, Joseph’s son Moses married Margaret Maguire there in 1852, and Francis named two of his own sons Joseph and Moses.",
         src: ["bPatRice", "bapFrancisR", "wb10"] },
    45: { name: "Catherine Shevlin", full: "Catherine Rice, née Shevlin", years: "", branch: "begley", grade: "strong", place: "Crossmaglen",
         story: "Patrick Rice’s mother, named on his 1877 birth and baptism; a widow in North Street, Crossmaglen, in 1901.", src: ["bPatRice"] },
    46: { name: "Bernard Quinn", years: "c.1845–", branch: "begley", grade: "strong", place: "Cullyhanna Little, Co. Armagh",
         story: "Probably Catherine Quinn’s father. He married Ellen Smyth in 1871 and farmed at Cullyhanna Little; in 1911 he was 67 and said he had been married 40 years.", src: ["bCathQ", "marQS1871"] },
    47: { name: "Ellen Smyth", full: "Ellen Quinn, née Smyth", years: "c.1846–1920", branch: "begley", grade: "strong", place: "Cullyhanna Little, Co. Armagh",
         story: "Probably Catherine Quinn’s mother; married Bernard Quinn in Castleblayney district in 1871 and probably died there in April–June 1920, aged about 74. She may be the Ellin Smith baptised in Lower Creggan in 1847 to John Smith and Rose Quinn (possible only).", src: ["bCathQ", "marQS1871", "wb13"] },
    88: { name: "Joseph Rice", years: "c.1790s–", branch: "begley", grade: "strong", place: "Upper Creggan, Co. Armagh",
         story: "Probably Francis Rice’s father: father of Elizabeth (1824), Francis (1827) and Moses, who married Margaret Maguire at Upper Creggan in 1852. Wife Bridget McCann.", src: ["wb10"] },
    89: { name: "Bridget McCann", years: "", branch: "begley", grade: "strong", place: "Upper Creggan, Co. Armagh",
         story: "Wife of Joseph Rice and probably Francis Rice’s mother.", src: ["wb10"] },
    40: { name: "John Begley Sr.", years: "c.1802–1884", branch: "begley", grade: "lead", place: "Upper Creggan, Co. Armagh",
         story: "A possible father for John Begley (20), not proven. He married Bridget Leenechan at Upper Creggan on 5 February 1828 and died in Castleblayney district in April–June 1884, aged 82. He was probably the “John Begley” holding lot 18 in 1864, when our John was about 21. His 1884 death entry or our John’s marriage record would settle it.", src: ["wb6"] },
    41: { name: "Bridget Leenechan", years: "c.1808?–", branch: "begley", grade: "lead", place: "Upper Creggan, Co. Armagh",
         story: "Possible mother of John Begley (20); wife of John Begley Sr. from 1828. Perhaps the widow Bridget Begley, 87, at Cregganbane Glebe in 1901 (unproven).", src: ["wb6"] },
    80: { name: "Terence Begley", years: "c.1780s–", branch: "begley", grade: "lead", place: "Upper Creggan, Co. Armagh",
         story: "A real man, married to Rose Waters, with children baptised at Upper Creggan in 1812–21 (Patrick, Mary, Bridget, Catherine, Margaret); the FamilySearch tree’s death date of 1807 is wrong. Possible father of John Begley Sr. only; no record links them. A Terence Begley held land at Courtbane, Co. Louth, in 1854.", src: ["wb7"] },
    81: { name: "Rose Waters", years: "c.1790–", branch: "begley", grade: "lead", place: "Upper Creggan, Co. Armagh",
         story: "Wife of Terence Begley; possible link only.", src: ["wb7"] },
    92: { name: "Bernard Quinn Sr.", years: "c.1816–1881", branch: "begley", grade: "lead", place: "Cullyhanna Little, Co. Armagh",
         story: "Possible father of Bernard Quinn (46): he farmed at Cullyhanna Little, died there on 7 June 1881, and his estate went to his brother Peter. Bernard Jr. named a daughter Judith, the name of this man’s wife.", src: ["wb12"] },
    93: { name: "Judith Hughes", years: "c.1810–1883?", branch: "begley", grade: "lead", place: "Lower Creggan, Co. Armagh",
         story: "Possible mother of Bernard Quinn (46); wife of Bernard Quinn Sr.", src: ["wb12"] },
    94: { name: "John Smith", years: "", branch: "begley", grade: "lead", place: "Lower Creggan, Co. Armagh",
         story: "Father of an Ellin Smith baptised in 1847; possible father of Ellen Smyth (47).", src: ["wb13"] },
    95: { name: "Rose Quinn", years: "", branch: "begley", grade: "lead", place: "Lower Creggan, Co. Armagh",
         story: "Possible mother of Ellen Smyth (47).", src: ["wb13"] },
    48: { name: "Philip Loiselle", full: "Philip Loiselle (Lasell, Loeselle)", years: "c.1841–by 1886", branch: "lasalle", grade: "strong", place: "Canada East → Rutland & Pittsford, Vermont",
         story: "George’s father, a French-Canadian shoemaker born in Canada East (Quebec) about 1841. His family name was Loiselle: a church-copied Vermont birth card for his daughter Addie gives her parents as Loiselle and Maria Gosselin, though English-speaking clerks wrote him as Lasell, Lasselle, Lapelle and even Griswold. In August 1862 he enlisted in Company K of the 12th Vermont Infantry, and that same month married Maria Joslin at Rutland; he served from October 1862 to July 1863, the regiment’s nine months of service in the defences of Washington. Afterwards he made shoes at Pittsford, where George was born in 1866. He died before 1886, when Maria, by then remarried as Mrs Simmons, applied for a Civil War widow’s pension from New York. In America the name gradually became LaSalle. The French church in Rutland never calls him Philippe: he is “Flavin” in 1866 and “Felice” in 1870, so he may have been baptised Flavien. The best candidate is a Flavien Loiselle baptised at Saint-Hyacinthe on 18 June 1841, son of Laurent-Justinien Loiselle and Marguerite Rémy dit Bellefleur, but that is possible only.",
         src: ["lqAda", "vt12roster", "pensionPL", "lqMar1862", "lqCen1870", "lqBirth", "lqAddie", "wl1", "wl3"] },
    49: { name: "Maria Joslin", full: "Maria (Gosselin) Lasell", years: "c.1844–", branch: "lasalle", grade: "strong", place: "Rutland, Vermont",
         story: "George’s mother, born in Vermont about 1844 to French-Canadian parents who had come down from the Richelieu valley: Francis Joslin and Sophia (her 1862 marriage card), very probably François-Xavier Gosselin and Sophie Langevin, married at Verchères in 1826: their children match the Quebec baptisms, her sister Harriet’s death record names “Sophia Langsway”, and the Rutland French church recorded Maria and her sisters Rosalie and Elizabeth as Gosselins. After Philip’s death she remarried, becoming Maria Simmons, and in 1886 applied from New York for a pension as the widow of a Civil War soldier. Through her the LaSalle line reaches back to the first families of New France.",
         src: ["lqMar1862", "lqCen1850", "lqHarriet", "pensionPL", "wl5"] },
    98: { name: "François-Xavier Gosselin", full: "François-Xavier Gosselin (Francis Joslin)", years: "1802–", branch: "lasalle", grade: "strong", place: "Verchères, Quebec → Rutland, Vermont",
         story: "Maria’s father, born on 15 August 1802 and baptised the next day at Saint-François-Xavier de Verchères on the St. Lawrence. He married Sophie Langevin there on 24 January 1826; their children were baptised at Verchères and Saint-Césaire until about 1840, when the family moved to Rutland, Vermont, where the 1850 census calls him Francis Joslin, 44.",
         src: ["lqBap1802", "lqMar1826", "lqCen1850", "lqHarriet"] },
    99: { name: "Sophie Langevin", full: "Sophie Gosselin, née Langevin (Sophia Joslin)", years: "c.1810–", branch: "lasalle", grade: "strong", place: "Verchères, Quebec → Rutland, Vermont",
         story: "Maria’s mother, married to François-Xavier Gosselin at Verchères in 1826. Her daughter Harriet’s Vermont death record calls her “Sophia Langsway”, an English ear’s version of Langevin.",
         src: ["lqMar1826", "lqCen1850", "lqHarriet"] },
    196: { name: "François-Siméon Gosselin", years: "1773–1860", branch: "lasalle", grade: "ok", place: "Verchères, Quebec",
         story: "Baptised at Verchères on 28 February 1773, son of Gabriel Gosselin and Marie-Angélique Coursolle. He married Charlotte Chagnon at Verchères in 1794, and was buried there on 25 August 1860.",
         src: ["lqBap1773", "lqBur1860"] },
    197: { name: "Charlotte Chagnon", full: "Charlotte Gosselin, née Chagnon", years: "", branch: "lasalle", grade: "ok", place: "Verchères, Quebec",
         story: "Married François-Siméon Gosselin at Verchères in 1794; the indexed marriage names both sets of parents.", src: ["lqBap1773"] },
    392: { name: "Gabriel Gosselin", years: "", branch: "lasalle", grade: "strong", place: "Verchères, Quebec",
         story: "Married Marie-Angélique Coursolle at Saint-François-Xavier de Verchères on 23 January 1758, as New France was falling to the British; son of Joseph Gosselin and Françoise Godbout.", src: ["lqT1758", "nf1"] },
    393: { name: "Marie-Angélique Coursolle", years: "", branch: "lasalle", grade: "strong", place: "Verchères, Quebec", story: "Wife of Gabriel Gosselin, married 1758.", src: ["lqT1758", "nf1", "nf17"] },
    784: { name: "Joseph Gosselin", years: "", branch: "lasalle", grade: "strong", place: "Île d’Orléans, Quebec",
         story: "Married Françoise Godbout on 25 November 1710 at Saint-Laurent, Île d’Orléans; son of Ignace Gosselin and Marie-Anne Ratté.", src: ["lqT1710", "nf1", "nf2", "nf3"] },
    785: { name: "Françoise Godbout", years: "", branch: "lasalle", grade: "strong", place: "Île d’Orléans, Quebec", story: "Wife of Joseph Gosselin, married 1710.", src: ["lqT1710", "nf1", "nf2", "nf4"] },
    1568: { name: "Ignace Gosselin", years: "", branch: "lasalle", grade: "strong", place: "Île d’Orléans, Quebec",
         story: "Married Marie-Anne Ratté on 23 November 1683 at Saint-Pierre, Île d’Orléans; son of the immigrant Gabriel Gosselin.", src: ["lqT1683", "nf2", "nf5"] },
    1569: { name: "Marie-Anne Ratté", years: "", branch: "lasalle", grade: "strong", place: "Île d’Orléans, Quebec", story: "Wife of Ignace Gosselin, married 1683.", src: ["lqT1683", "nf2", "nf6"] },
    3136: { name: "Gabriel Gosselin", full: "Gabriel Gosselin, the immigrant", years: "c.1624–1697", branch: "lasalle", grade: "strong", place: "Combray, Normandy → Québec",
         story: "The earliest ancestor found so far on any line, and JohnPaul’s 9× great-grandfather. Born about 1621–24 at Combray (parish of Saint-Martin) in Calvados, Normandy, son of Nicolas Gosselin and Marguerite Dubréal and grandson of François Gosselin and Lellonon LeCarpentier, he crossed to New France and married Françoise Lelièvre, from Nancy in Lorraine, at Québec on 18 August 1653. They settled on the Île d’Orléans, where he died in 1697. From there his descendants spread up the St. Lawrence, and one branch, two centuries later, crossed into Vermont.",
         src: ["lqOrigin", "lqT1683", "nf5", "nf7"] },
    3137: { name: "Françoise Lelièvre", years: "", branch: "lasalle", grade: "strong", place: "Nancy, Lorraine → Québec", story: "Baptised in 1632 at Saint-Sébastien, Nancy, Lorraine; married Gabriel Gosselin at Québec in 1653.", src: ["lqOrigin", "nf5", "nf8"] },
    6272: { name: "Nicolas Gosselin", years: "", branch: "lasalle", grade: "strong", place: "Combray, Normandy", story: "Father of the immigrant Gabriel Gosselin, of Combray in Normandy.", src: ["lqOrigin", "nf7"] },
    6273: { name: "Marguerite Dubréal", years: "", branch: "lasalle", grade: "strong", place: "Combray, Normandy", story: "Mother of the immigrant Gabriel Gosselin.", src: ["lqOrigin", "nf7"] },
    52: { name: "Andrew Keefe", years: "c.1834–1908", branch: "lasalle", grade: "ok", place: "Co. Kerry → Ipswich, Mass. → Potsdam, NY",
         story: "Edward’s father, born in Ireland in the mid-1830s. He married Mary Cronin, also from Ireland, at Newburyport, Massachusetts, on 14 January 1856; both were then living in Ipswich. At 16 he was living in the Kinsman household at Ipswich (1855 state census), and he was a shoemaker when he married. By 1870 the family had moved to Potsdam, New York, where he worked about 17 years for the Clarkson family and in 1897 bought a lot on Pine Street from the Clarkson heirs. He died at Potsdam on 11 November 1908. His marriage record names his parents as Edmund and Mary Keif, and the 1865 Massachusetts census at Ipswich gives his birthplace as County Kerry.",
         src: ["kgMar1856", "kgBirth", "kgCen1865", "kgCen1870", "wkg02", "wkg03"] },
    53: { name: "Mary Cronin", full: "Mary Keefe, née Cronin", years: "c.1835–1913", branch: "lasalle", grade: "ok", place: "Co. Cork → Ipswich → Potsdam",
         story: "Edward’s mother, born in Ireland; married Andrew Keefe in 1856 at Newburyport. Her marriage record names her parents as Cornelius and Catherine Cronin, and the 1865 Massachusetts census at Ipswich gives her birthplace as County Cork. She had six children and died at Potsdam in April 1913.",
         src: ["kgMar1856", "kgCen1865", "kgCen1870"] },
    54: { name: "Patrick Grady", years: "c.1830–", branch: "lasalle", grade: "lead", place: "Ireland → Lansingburgh, NY",
         story: "Mary Grady’s father, named as Patrick in the index of her 1918 obituary. The 1860 census at Lansingburgh, near Troy, shows a Grady family with the right wife and children, but calls the father “Mickle”, so his first name is still uncertain.",
         src: ["kgCen1860"] },
    55: { name: "Ellen Powers", full: "Ellen (O’)Grady, née Powers", years: "1822–1911", branch: "lasalle", grade: "ok", place: "Ireland → Canton → Potsdam, NY",
         story: "Mary Grady’s mother, born in Ireland in 1822. Her son Michael Grady’s 1945 obituary gives her maiden name as Powers and names his uncles Maurice and Patrick Powers of St. Lawrence County. In the 1880 census at Canton she was keeping house for her widowed brother Morris Powers, a farmer, listed as his sister “Ellen Grada”, 56, widow, alongside another widowed sister, Nora Marona, 75; deeds pass between Morris, Ellen, Patrick Powers and her son Michael Grady in 1902–07. She lived with Michael in Canton in 1900 and with Mary in Potsdam in 1910, aged 88, and died there on 8 August 1911. She is buried at St. Mary’s, Canton.",
         src: ["wkg01", "kgCen1910", "kgMichael", "kgCen1860", "wkg08"],
         siblings: [{ name: "Nora Marona, née Powers", years: "c.1805–" }, { name: "Patrick Powers", years: "1825–1908" }, { name: "Morris (Maurice) Powers", years: "c.1827–1902" }] },
    104: { name: "Edmund Keif", years: "", branch: "lasalle", grade: "ok", place: "Ireland", story: "Andrew Keefe’s father, named on Andrew’s 1856 marriage record.", src: ["kgMar1856"] },
    105: { name: "Mary Keif", years: "", branch: "lasalle", grade: "ok", place: "Ireland", story: "Andrew Keefe’s mother, named on his 1856 marriage record.", src: ["kgMar1856"] },
    106: { name: "Cornelius Cronin", years: "", branch: "lasalle", grade: "ok", place: "Ireland", story: "Mary Cronin’s father, named on her 1856 marriage record.", src: ["kgMar1856"] },
    107: { name: "Catherine Cronin", years: "", branch: "lasalle", grade: "ok", place: "Ireland", story: "Mary Cronin’s mother, named on her 1856 marriage record.", src: ["kgMar1856"] },
    28: { name: "Patrick Kent", years: "c.1862–1901", branch: "kent", grade: "ok", place: "Hoosick Falls → Manhattan",
         story: "Francis’s father, named on Francis’s Social Security application. Born about 1861 at Hoosick, Rensselaer County, New York, the son of John Kent and Mary Kelly: the 1875 and 1880 censuses list him as Mary’s son, and his 1901 death record names John and Mary. His sisters Delia (1859–1881) and Mary E. (1862–1863) are buried at Hoosick Falls. He and Mary (Minnie) Purfield married about 1888, and their first children were born at Hoosick Falls before the family moved to Manhattan. He was a New York City policeman, and died on 9 July 1901, leaving Minnie with seven young children.",
         src: ["ssFrancis", "cen1900kent", "dPatrickKent", "wk6"] },
    29: { name: "Mary Purfield", full: "Mary (Minnie) Kent, née Purfield", years: "1863–1934", branch: "kent", grade: "ok", place: "Newark → Manhattan → Bronx",
         story: "Francis’s mother, named on his Social Security application. Mary Anne Purfield was born on 4 December 1863 in Newark, New Jersey, and baptised on Christmas Day at St Patrick’s Pro-Cathedral there; her parents, James Purfield and Ellen Cronin, were both from Ireland. Widowed in 1901, she brought up seven children, working as a police matron: the 1910 census lists her as a dormitory matron at a police station, and in 1920 she was a matron in the Police Department; in the early 1920s she lived at 510 West 171st Street with Francis and two of his brothers and sisters. She died on 11 March 1934 at 4004 Carpenter Avenue in the Bronx and is buried in Calvary Cemetery.",
         src: ["cen1930minnie", "cen1920kent", "cen1915kent", "cen1910kent", "ssFrancis", "dMaryKent", "bapMaryP", "cen1900kent", "vote1924"] },
    30: { name: "Albert B. Ladick", years: "1878–1944", branch: "kent", grade: "strong",
         photo: "albert-ladick-1915.jpg",
         story: "Helen’s father, born in New York City on 20 April 1878 (his Social Security record gives his middle name as Broadway). Every census calls his parents Austrian and German-speaking, and in 1930 he said both came from Vienna; their names are not yet known. He married Helen Gertrude Dunn of Hastings-on-Hudson about 1900, and their daughter Helen was born in Manhattan in August 1902, when the city clerk spelled the name “Laudick”. Most of his working life was spent keeping accounts in the cotton and commodity trade: a broker’s bookkeeper in 1910, a bookkeeper at Bond, McEnany & Co. on Exchange Place when he registered for the draft in 1918 (blue eyes, brown hair “slightly gray”), at the Cotton Exchange in 1920, a cashier at a stock house in 1930 and at the Commodity Exchange in 1940, when he earned $3,000. For a few years he turned to the new film business. In 1913 the London distributor Richard Edmondson put him in charge of the New York office of American Film Releases, and Albert chose American features for British cinemas, among them “The Three of Us”, “The Hoosier Schoolmaster”, “Reaping the Whirlwind” and “The Littlest Rebel”. In June 1915 Moving Picture World ran his profile and portrait, and in January 1916 he arranged for Edmondson to take the British rights to the Frohman Amusement Company’s whole output. By 1916–17 he was a partner in the Hoffman-Ladick Trading Company, films, at 1600 Broadway. The family lived at 185 Audubon Avenue in Washington Heights from at least 1915 to 1924, when he was an officer of a Knights of Pythias lodge. By 1930 they owned their house on Baldwin Place in West Amityville, in the town of Oyster Bay. He died on 12 February 1944 and is buried at Trinity Roman Catholic Cemetery, North Amityville.", src: ["cen1940ladick", "cen1930ladick", "cen1920ladick", "cen1915ladick", "cen1910ladick", "mpw1915", "trow1915", "nysdi1944", "fagAL", "draft1918AL", "mpw1913", "mpw1915b", "mpn1916", "clipper1924", "bHelenL1902"] },
    31: { name: "Helen G. Dunn", full: "Helen Gertrude Ladick, née Dunn", years: "1877–1967", branch: "kent", grade: "ok", place: "Hastings-on-Hudson → Washington Heights → Amityville",
         story: "Helen’s mother, Helen Gertrude Dunn, born on 7 August 1877 in Hastings-on-Hudson, Westchester, the daughter of Richard Dunn, an estate gardener from County Waterford, and Mary Bryan. Her maiden name is confirmed by her Social Security claim and by her daughter Alberta’s 1937 marriage record. She married Albert Ladick about 1899–1900. In 1950, a widow of 69, she kept house on Baldwin Place with Alberta, Alberta’s husband and three of her Kent granddaughters. She died on 24 May 1967, aged 89, and is buried with her husband at North Amityville.", src: ["cen1940ladick", "cen1930ladick", "cen1920ladick", "cen1915ladick", "cen1910ladick", "cen1950ladick", "ssHelenD", "mar1937", "fagHG"] },
    198: { name: "André Langevin", years: "c.1776–1817", branch: "lasalle", grade: "ok", place: "Verchères",
         story: "Born c.1776-77 Verchères. Died 20 Oct 1817 (FamilySearch tree). Married 22 Sep 1800 Verchères. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf28"] },
    199: { name: "Cécile Jarret dit Beauregard", years: "c.1783–1842", branch: "lasalle", grade: "ok", place: "Verchères",
         story: "Born c.1783 Verchères. Died 1842 (FamilySearch tree). Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf28"] },
    396: { name: "François Langevin", years: "c.1739–1802", branch: "lasalle", grade: "strong", place: "",
         story: "Born c.1739-40. Died buried 2 Sep 1802 Verchères. Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf28", "nf37"] },
    397: { name: "Marie-Barbe Tétreau dit Ducharme", years: "c.1748–1820", branch: "lasalle", grade: "ok", place: "",
         story: "Born c.1748. Died buried 29 Feb 1820 Verchères. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf28", "nf34"] },
    398: { name: "Claude Jarret dit Beauregard", years: "–1821", branch: "lasalle", grade: "ok", place: "",
         story: "Died buried 12 Dec 1821 La Présentation. Married 3 Mar 1783. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf28", "nf29"] },
    399: { name: "Marie-Reine (or Marie-Françoise) Bachand dit Vertefeuille", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf28", "nf29"] },
    792: { name: "Louis Langevin", years: "c.1715–1747", branch: "lasalle", grade: "strong", place: "",
         story: "Born c.1715. Died buried 13 Jul 1747 (tree/Drouin). Married 19 Nov 1736. Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf36", "nf37"] },
    793: { name: "Marie-Thérèse Desmarais (Marois)", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf36", "nf37", "ng24"] },
    794: { name: "Joachim Tétreau dit Ducharme", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Married 13 Jan 1744 Longueuil. Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf33", "nf34", "ng27"] },
    795: { name: "Marie-Barbe Trudeau", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf33", "ng28"] },
    796: { name: "Charles Jarret dit Beauregard", years: "1729–", branch: "lasalle", grade: "ok", place: "baptised 18 Jun 1729 Boucherville",
         story: "Baptised 18 Jun 1729 Boucherville. Married 15 Feb 1752 St-Charles-sur-Richelieu. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf29", "nf30"] },
    797: { name: "Marie-Angélique Charron", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf29", "ng16"] },
    798: { name: "Jacques Bachand", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf29", "ng32"] },
    799: { name: "Marie Gipoulou (Gipoulon dit Lafleur)", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf29", "ng37"] },
    1584: { name: "Michel Langevin", years: "c.1693–1757", branch: "lasalle", grade: "strong", place: "Saint-Sulpice parish (probably Saint-Sulpice, Quebec) → Montréal",
         story: "Married 20 Mar 1714 Contrecoeur; French origin unverified (tree: Paris). Graded probable: backed by an index or well-sourced tree rather than a register image read directly. His original remarriage act at Notre-Dame de Montréal, 24 October 1747, which he signed himself, gives him as 54, widower of Marguerite Guertin, son of the late Michel Langevin and Marguerite Sanson, “of the parish of St Sulpice” (probably Saint-Sulpice, Quebec; the trees’ “Paris” is likely a misreading). He died at Montréal on 1 September 1757. His first marriage, in 1714, is dated 20 March at Contrecoeur in one index and 23 April at Verchères by Tanguay.", src: ["nf36", "nf38", "ng10", "wq1", "wq2", "wq3", "wq4", "wq5"] },
    1585: { name: "Marguerite Guertin", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf36", "nf38", "ng11", "wq4"] },
    1586: { name: "Paul Desmarais (Marois)", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf36", "ng24", "ng25"] },
    1587: { name: "Marguerite Fontaine", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf36", "ng24"] },
    1588: { name: "Joseph-Marie Tétreau", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf33", "ng27"] },
    1589: { name: "Marie-Anne Jarret dit Beauregard", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf33", "ng27"] },
    1590: { name: "Charles Truteau (Trudeau)", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf33", "ng28", "ng29"] },
    1591: { name: "Marie-Madeleine Loisel", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf33", "ng28", "ng30"] },
    1592: { name: "Joseph(-David) Jarret dit Beauregard", years: "1691–", branch: "lasalle", grade: "lead", place: "baptised 12 Sep 1691",
         story: "Baptised 12 Sep 1691 (Tanguay). Graded possible only: not yet proven.", src: ["nf30", "nf31", "ng5", "ng6"] },
    1593: { name: "Charlotte Pineault (Pinot) dit Laperle", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf30", "ng6", "ng7"] },
    3176: { name: "Louis Tétreau", full: "Louis Tétreau (immigrant)", years: "", branch: "lasalle", grade: "lead", place: "Tessonnière, Deux-Sèvres → New France",
         story: "An immigrant to New France from Tessonnière, Deux-Sèvres. Graded possible only: not yet proven.", src: ["nf35"] },
    3177: { name: "Noëlle Landeau", years: "", branch: "lasalle", grade: "lead", place: "",
         story: "Graded possible only: not yet proven.", src: ["nf35"] },
    3178: { name: "André Jarret de Beauregard", full: "André Jarret de Beauregard (Carignan-Salières lieutenant; half-brother of the seigneur of Verchères)", years: "", branch: "lasalle", grade: "strong", place: "Salagnon/Vignieu, Isère → New France",
         story: "An immigrant to New France from Salagnon/Vignieu, Isère, in the Dauphiné, baptised 9 August 1642. He came to Canada in 1665 as an officer (lieutenant, per tradition) of the Carignan-Salières Regiment, married Marguerite Anthiaume at Montréal in 1676 and died at Verchères in 1691–92. The Fichier Origine names him as the half-brother of François Jarret de Verchères, seigneur of Verchères and father of the heroine Madeleine de Verchères (same father, Jean Jarret; André’s mother was Pernette Selmet). So JohnPaul descends from the seigneur’s half-brother, and Madeleine de Verchères is a cousin, not a direct ancestor. He appears twice in the tree, through Charles Jarret and through Marie-Anne Jarret. Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf32", "wq14", "wq15"] },
    3179: { name: "Marguerite Anthiaume (same as 3185)", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf32", "wq16"] },
    3184: { name: "André Jarret de Beauregard (same man as 3178)", full: "André Jarret de Beauregard (immigrant)", years: "", branch: "lasalle", grade: "lead", place: "Salagnon (St-Ferréol), Isère, Dauphiné → New France",
         story: "An immigrant to New France from Salagnon (St-Ferréol), Isère, Dauphiné. Graded possible only: not yet proven.", src: ["nf31", "nf32", "ng5", "wq14", "wq15"] },
    3185: { name: "Marguerite Anthiaume (same as 3179)", years: "", branch: "lasalle", grade: "lead", place: "",
         story: "Graded possible only: not yet proven.", src: ["nf31", "nf32", "ng5", "wq16"] },
    394: { name: "Antoine Chagnon", years: "1755–1809", branch: "lasalle", grade: "strong", place: "baptised 29 Mar 1755 Verchères",
         story: "Baptised 29 Mar 1755 Verchères. Died buried 11 Nov 1809 Verchères. Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf23", "wq10"] },
    395: { name: "Charlotte Adam", years: "c.1755–1831", branch: "lasalle", grade: "ok", place: "(tree: St-Étienne-de-Beaumont)",
         story: "Born c.1755 (tree: St-Étienne-de-Beaumont). Died buried 15 Aug 1831 Verchères. Each link to this person rests on a parish record or the Fichier Origine. She was buried at Verchères on 15 August 1831, aged 75, and was very probably the daughter of Ignace Adam and Ursule Lefebvre born on 15 August 1755; three other Charlotte Adams have been ruled out. The Chagnon–Adam marriage act (c.1774–78) would make it certain.", src: ["ng41", "wq6", "wq9", "wq10"] },
    788: { name: "Antoine Chagnon", years: "1727–", branch: "lasalle", grade: "ok", place: "baptised 20 Sep 1727 Verchères",
         story: "Baptised 20 Sep 1727 Verchères. Married 15 May 1752 Verchères. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf23", "nf24"] },
    789: { name: "Marie-Françoise Paquet dit Lavallée", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf23", "ng17"] },
    790: { name: "Ignace Adam", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Tree only. Graded possible only: not yet proven.", src: ["ng41", "wq7"] },
    791: { name: "Ursule Lefebvre", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Tree only. Graded possible only: not yet proven.", src: ["ng41", "wq7", "wq8"] },
    1576: { name: "Louis Chagnon", years: "c.1688–1760", branch: "lasalle", grade: "ok", place: "Contrecoeur",
         story: "Born c.1688 Contrecoeur. Died 1760. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf24", "nf25", "ng1"] },
    1577: { name: "Marie-Madeleine Foisy", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf24", "ng2"] },
    3152: { name: "François Chagnon dit Larose", full: "François Chagnon dit Larose (Carignan-Salières soldier, La Fredière company)", years: "1640–", branch: "lasalle", grade: "strong", place: "La Haye-Descartes, Touraine → New France",
         story: "An immigrant to New France from La Haye-Descartes, Touraine. Baptised 8 Jul 1640. Graded probable: backed by an index or well-sourced tree rather than a register image read directly. Baptised at La Haye-Descartes in 1640 (certain), he came as a soldier of the Carignan-Salières Regiment, company of La Fredière (probable).", src: ["nf25", "nf26", "ng1", "wq13"] },
    3153: { name: "Catherine Charron", years: "1666–", branch: "lasalle", grade: "strong", place: "Ville-Marie",
         story: "Born 1666 Ville-Marie. Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf25", "nf27", "ng1"] },
    6304: { name: "Pierre Chagnon", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf26"] },
    6305: { name: "Louise Aubry", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf26"] },
    6306: { name: "Pierre Charron", full: "Pierre Charron (immigrant)", years: "", branch: "lasalle", grade: "strong", place: "Meaux, Seine-et-Marne → New France",
         story: "An immigrant to New France from Meaux, Seine-et-Marne, born 21 October 1635 and baptised in the Protestant temple there, so he was born a Huguenot and became a Catholic in Canada. He arrived in 1662 as an indentured worker and married Catherine Pillard, one of the Filles du roi, at Montréal on 19 October 1665. Died at Montréal 25 December 1700. Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf27", "wq18"] },
    6307: { name: "Catherine Pillard", years: "", branch: "lasalle", grade: "strong", place: "France → Montréal",
         story: "One of the Filles du roi, the young women sent to New France at the King’s expense (1663–73) to marry settlers. She married Pierre Charron at Montréal on 19 October 1665. Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf27", "wq17"] },
    786: { name: "Jacques Coursolle", full: "Jacques Coursolle (immigrant)", years: "1705–1732", branch: "lasalle", grade: "ok", place: "La Flotte, Île de Ré → New France",
         story: "An immigrant to New France from La Flotte, Île de Ré. Baptised 1 Dec 1705. Died 1 Oct 1732 Verchères. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf17", "nf18", "nf19"] },
    787: { name: "Marguerite-Renée Monteil", years: "1708–1778", branch: "lasalle", grade: "ok", place: "baptised 23 Jul 1708 Contrecoeur",
         story: "Baptised 23 Jul 1708 Contrecoeur. Died 1778 (FamilySearch tree). Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf17", "nf18", "nf20"] },
    1572: { name: "Pierre Coursolle", years: "1673–1709", branch: "lasalle", grade: "ok", place: "Apr 1673 Lugarde, Cantal",
         story: "Born 6 Apr 1673 Lugarde, Cantal. Died 1709 La Rochelle. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf18", "nf19"] },
    1573: { name: "Antoinette Roux", years: "1674–", branch: "lasalle", grade: "ok", place: "St-Saturnin, Cantal",
         story: "Born 1674 St-Saturnin, Cantal. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf18", "nf19"] },
    1574: { name: "René Sabourault dit Monteil", full: "René Sabourault dit Monteil (immigrant)", years: "1676–1724", branch: "lasalle", grade: "ok", place: "St-Maurice-la-Clouère, Vienne → New France",
         story: "An immigrant to New France from St-Maurice-la-Clouère, Vienne. Baptised 22 Mar 1676. Died 4 Mar 1724 Contrecoeur. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf18", "nf21"] },
    1575: { name: "Marguerite Chicoine", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf18"] },
    3144: { name: "Jean Coursolle", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf19"] },
    3145: { name: "Marguerite Tiblé", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf19"] },
    3146: { name: "Jean Roux (chaudronnier)", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf19"] },
    3147: { name: "Marguerite Pissain", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf19"] },
    3148: { name: "Étienne (Antoine) Sabouros/Sabourneau", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf21"] },
    3149: { name: "Antoinette Lombart", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf21"] },
    3150: { name: "Pierre Chicoine", full: "Pierre Chicoine (immigrant)", years: "", branch: "lasalle", grade: "strong", place: "Channay-sur-Lathan, Indre-et-Loire → New France",
         story: "An immigrant to New France from Channay-sur-Lathan, Indre-et-Loire. Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf22"] },
    3151: { name: "Madeleine Chrétien", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf22", "wq24"] },
    1570: { name: "Nicolas Godbout", years: "1667–1720", branch: "lasalle", grade: "ok", place: "baptised 14 Oct 1667 Québec",
         story: "Baptised 14 Oct 1667 Québec. Died 1720 (FamilySearch tree). Married 16 Oct 1685. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf2", "nf9", "nf10"] },
    1571: { name: "Marguerite-Angélique Lemelin", years: "1668–", branch: "lasalle", grade: "ok", place: "baptised 23 May 1668",
         story: "Baptised 23 May 1668. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf2", "nf9", "nf11"] },
    3140: { name: "Nicolas Godbout", full: "Nicolas Godbout (immigrant)", years: "1635–1674", branch: "lasalle", grade: "ok", place: "Berneval-le-Grand, Normandy → New France",
         story: "An immigrant to New France from Berneval-le-Grand, Normandy. Baptised 18 May 1635. Died 5 Sep 1674 Québec. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf9", "nf12"] },
    3141: { name: "Marie-Marthe Bourgoin", full: "Marie-Marthe Bourgoin (immigrant)", years: "–1682", branch: "lasalle", grade: "ok", place: "Paris → New France",
         story: "An immigrant to New France from Paris. Died 19 Dec 1682 St-Laurent Île d’Orléans. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf9", "nf13"] },
    3142: { name: "Jean Lemelin dit Tourangeau", full: "Jean Lemelin dit Tourangeau (immigrant)", years: "–1717", branch: "lasalle", grade: "ok", place: "Chartres → New France",
         story: "An immigrant to New France from Chartres. Died 12 Mar 1717 St-Laurent Île d’Orléans. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf11", "nf14", "wq20"] },
    3143: { name: "Marguerite Brassard", years: "c.1646–", branch: "lasalle", grade: "ok", place: "Québec (FamilySearch tree)",
         story: "Born c.1646 Québec (FamilySearch tree). Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf11", "nf14", "ng40", "wq25"] },
    6280: { name: "Michel Godbout", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf12"] },
    6281: { name: "Colette Caron", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf12"] },
    6282: { name: "Jean Bourgoin", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf13"] },
    6283: { name: "Marie Lefebvre", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf13"] },
    6284: { name: "Noël Lemelin", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf14", "wq20"] },
    6285: { name: "Françoise Melaine", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf14", "wq20"] },
    6286: { name: "Antoine Brassard", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Tree only; not in Fichier Origine. Graded possible only: not yet proven.", src: ["ng40", "wq25"] },
    6287: { name: "Françoise Méry", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Tree only. Graded possible only: not yet proven.", src: ["ng40", "wq25"] },
    3138: { name: "Jacques Ratté", full: "Jacques Ratté (immigrant)", years: "1630–1699", branch: "lasalle", grade: "ok", place: "Laleu, La Rochelle → New France",
         story: "An immigrant to New France from Laleu, La Rochelle. Baptised 23 Mar 1630. Died 8 Apr 1699 St-Pierre Île d’Orléans. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf6", "nf15"] },
    3139: { name: "Anne Martin", years: "c.1645–1717", branch: "lasalle", grade: "ok", place: "Québec",
         story: "Born c.1645 Québec. Died 1717. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf6", "nf15", "nf16"] },
    6276: { name: "François Ratté", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf15"] },
    6277: { name: "Jacquette Huguet", years: "", branch: "lasalle", grade: "ok", place: "",
         story: "Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf15"] },
    6278: { name: "Abraham Martin dit l'Écossais", full: "Abraham Martin dit l'Écossais (immigrant)", years: "–1664", branch: "lasalle", grade: "strong", place: "Dieppe → New France",
         story: "An immigrant to New France from Dieppe, one of the first settlers of Québec, where he arrived in 1619; the Plains of Abraham above the city are named after him. Died 8 Sep 1664 Québec. Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf16", "wq21"] },
    6279: { name: "Marguerite Langlois", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf16"] },
    6274: { name: "Christophe Lelièvre (Lhuillier), menuisier", years: "–1640", branch: "lasalle", grade: "ok", place: "Malzéville/Nancy",
         story: "From Malzéville/Nancy. Died Paris 1640. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf8"] },
    6275: { name: "Georgette Clément", years: "1606–", branch: "lasalle", grade: "ok", place: "baptised 30 Dec 1606 Nancy",
         story: "Baptised 30 Dec 1606 Nancy. Each link to this person rests on a parish record or the Fichier Origine.", src: ["nf8"] },
    12544: { name: "François Gosselin", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Named in Fichier Origine notes only. Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf7"] },
    12545: { name: "Lellonon LeCarpentier", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Named in Fichier Origine notes only. Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: ["nf7"] },
    12550: { name: "Gérard Clément", years: "–1640", branch: "lasalle", grade: "strong", place: "",
         story: "Died buried 16 May 1640 Nancy. Fichier Origine notes. Graded probable: backed by an index or well-sourced tree rather than a register image read directly.", src: [] },
    1578: { name: "Charles Paquet dit Lavallée", years: "1704–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 1704. Married 29 Oct 1725 Beaumont Marie-Charlotte Allaire. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng17", "ng18"] },
    1579: { name: "Marie-Charlotte Allaire", years: "", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Daughter of Jean-François Allaire and Anne Labbé. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng17", "ng22"] },
    1580: { name: "René Adam", years: "1674–1717", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 10 Feb 1674 Sillery. Died 27 Sep 1717. Married 1 May 1696 Beaumont Anne Maillou; contingent on 790. Graded possible only: not yet proven.", src: ["ng42"] },
    1581: { name: "Anne Maillou", full: "Anne Maillou (immigrant as a child)", years: "–1736", branch: "lasalle", grade: "strong", place: "Brie-sous-Matha (St-Pierre), Charente-Maritime → New France",
         story: "An immigrant to New France from Brie-sous-Matha (St-Pierre), Charente-Maritime. Died 2 Mar 1736 Beaumont. Arrived 1669 with parents. Graded possible only: not yet proven.", src: ["ng42"] },
    1594: { name: "Jean Charron", years: "1684–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 1684. Married Madeleine Guertin; children baptised Saint-Sulpice 1716-29. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng15", "ng16"] },
    1595: { name: "Marie-Madeleine Guertin", years: "1690–", branch: "lasalle", grade: "ok", place: "Canada",
         story: "From Canada. Baptised 1 Dec 1690 Montréal. Sister of 1585. Each link to this person rests on a parish record or the Fichier Origine.", src: ["ng15", "ng16"] },
    1596: { name: "Joseph Bachand dit Vertefeuille", years: "", branch: "lasalle", grade: "ok", place: "Canada",
         story: "From Canada. Married 14 Jul 1733 Longue-Pointe. Each link to this person rests on a parish record or the Fichier Origine.", src: ["ng32", "ng33"] },
    1597: { name: "Marie-Louise-Angélique Cirier", years: "1714–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 28 Jul 1714 Pointe-Claire. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng32", "ng34"] },
    1598: { name: "Alexis Gipoulou dit Lafleur", years: "", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Married c.1721 Varennes Catherine Lussier. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng37"] },
    1599: { name: "Catherine Lussier", years: "1704–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 1704. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng37", "ng39"] },
    3154: { name: "Martin Foisy dit Lafrenière", full: "Martin Foisy dit Lafrenière (immigrant)", years: "1643–1729", branch: "lasalle", grade: "ok", place: "Bossus-lès-Rumigny, Ardennes → New France",
         story: "An immigrant to New France from Bossus-lès-Rumigny, Ardennes. Baptised 29 Dec 1643 Bossus-lès-Rumigny (St-Martin), Ardennes. Died 12 Jan 1729 Verchères. Arrived 1661; m1 Jeanne Bouchard 1665, m2 1679 Madeleine Baudoin. Each link to this person rests on a parish record or the Fichier Origine.", src: ["ng2", "ng3"] },
    3155: { name: "Madeleine Baudoin", years: "1662–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 1662. Daughter of Jean Baudouin and Noëlle Landeau. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng2", "ng4"] },
    3156: { name: "Charles Paquet", years: "1673–1745", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 25 Mar 1673 Ste-Famille, Île d'Orléans. Died 13 Oct 1745 Québec. Married 1695 Jeanne Colombe. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng18"] },
    3157: { name: "Jeanne Colombe", years: "1677–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 19 Apr 1677. Daughter of Louis Colombe and Jeanne-Marguerite Boucault. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng18", "ng21"] },
    3158: { name: "Jean-François Allaire", years: "–1721", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Died 19 Jul 1721 Beaumont. Married 3 Nov 1694 St-François Île d’Orléans Anne Labbé. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng22"] },
    3159: { name: "Anne Labbé", years: "1679–1758", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 17 Jul 1679 St-François Île d’Orléans. Died 20 Aug 1758 Québec. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng22", "ng23"] },
    3160: { name: "Jean Adam", years: "1636–1711", branch: "lasalle", grade: "strong", place: "not in FO (tree: Brienon-sur-Armançon, unverified)",
         story: "From not in FO (tree: Brienon-sur-Armançon, unverified). Born 1636. Died 3 Sep 1711 Beaumont. Graded possible only: not yet proven.", src: ["ng42"] },
    3161: { name: "Marie Mézeray", years: "1654–1714", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 1654. Died 22 Nov 1714. Daughter of René Mézeray. Graded possible only: not yet proven.", src: ["ng42"] },
    3162: { name: "Michel Maillou", full: "Michel Maillou (immigrant)", years: "1641–1728", branch: "lasalle", grade: "strong", place: "Brie-sous-Matha, Charente-Maritime → New France",
         story: "An immigrant to New France from Brie-sous-Matha, Charente-Maritime. Baptised 15 Dec 1641 Brie-sous-Matha. Died 2 Jul 1728 St-Vallier. Graded possible only: not yet proven.", src: ["ng42"] },
    3163: { name: "Jeanne Mercier", full: "Jeanne Mercier (immigrant)", years: "1640–1699", branch: "lasalle", grade: "strong", place: "Brie-sous-Matha → New France",
         story: "An immigrant to New France from Brie-sous-Matha. Baptised 18 Mar 1640 Brie-sous-Matha. Died 1699-1702. Graded possible only: not yet proven.", src: ["ng42"] },
    3168: { name: "Michel Langevin", years: "", branch: "lasalle", grade: "strong", place: "unknown (tree: Paris, unverified)",
         story: "From unknown (tree: Paris, unverified). Tanguay vol 5, 1692 family. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng10", "wq1", "wq5"] },
    3169: { name: "Marguerite Hélie", full: "Marguerite Hélie (called Marguerite Sanson in her son’s 1747 marriage act)", years: "", branch: "lasalle", grade: "strong", place: "unknown",
         story: "From unknown. Tanguay vol 5. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly. Her son Michel’s original 1747 marriage act calls her Marguerite Sanson, while Tanguay’s dictionary calls her Hélie; both names are kept until a record settles it.", src: ["ng10", "wq1"] },
    3170: { name: "Louis Guertin (same as 3190)", years: "1668–1745", branch: "lasalle", grade: "ok", place: "Canada",
         story: "From Canada. Baptised 3 Jan 1668 Montréal. Died 15 May 1745 Verchères. Married 1690 Madeleine Chicoine. Each link to this person rests on a parish record or the Fichier Origine.", src: ["ng11", "ng12"] },
    3171: { name: "Madeleine Chicoine (same as 3191)", years: "1672–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 1672. Daughter of Pierre Chicoine and Madeleine Chrétien (= 3150/3151). Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng11"] },
    3172: { name: "Paul Desmarets", years: "1656–", branch: "lasalle", grade: "strong", place: "France (Paris?)",
         story: "From France (Paris?). Born 1656 in France. Married 14 Oct 1681 Champlain Marie Tétreau. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng25"] },
    3173: { name: "Marie Tétreau", years: "1664–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 1664. Daughter of Louis Tétreau and Noëlle Landeau. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng25"] },
    3174: { name: "Pierre Fontaine dit Bienvenue", full: "Pierre Fontaine dit Bienvenue (immigrant)", years: "1668–1738", branch: "lasalle", grade: "strong", place: "Orléans, Loiret → New France",
         story: "An immigrant to New France from Orléans, Loiret. Baptised 26 Feb 1668 Orléans (N-D-de-Recouvrance). Died 17 Mar 1738 Varennes. Marine corporal; married 13 Apr 1692 Verchères Marguerite Anthiaume. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng26"] },
    3175: { name: "Marguerite Anthiaume (same as 3179/3185)", years: "–1699", branch: "lasalle", grade: "strong", place: "Paris",
         story: "From Paris (FO 340002). Died 4 Oct 1699 Varennes. Widow of André Jarret. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng26", "wq16"] },
    3180: { name: "Étienne Trudeau (Truteau)", full: "Étienne Trudeau (Truteau) (immigrant)", years: "1641–", branch: "lasalle", grade: "strong", place: "La Rochelle → New France",
         story: "An immigrant to New France from La Rochelle. Baptised 15 Sep 1641 La Rochelle (Ste-Marguerite). Carpenter, arr. 1659; married 10 Jan 1667 Montréal. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng29"] },
    3181: { name: "Adrienne Barbier", years: "", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Daughter of Gilbert Barbier and Catherine Delavaux. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng29"] },
    3182: { name: "Joseph Loisel", years: "1654–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 1654. Married 7 Apr 1682 Pointe-aux-Trembles Jeanne Langlois. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng30"] },
    3183: { name: "Jeanne Langlois", years: "1664–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 16 Jan 1664. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng30", "ng31"] },
    3186: { name: "Michel Pineau (Pinot) dit Laperle", years: "1662–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 1662. Married 4 Jul 1689 Cap-Santé Simone Baudet. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng7"] },
    3187: { name: "Simone-Anne Baudet", years: "1673–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 27 Dec 1673. M2 1714. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng7", "ng9"] },
    3188: { name: "Pierre Charron (same as 6306)", years: "", branch: "lasalle", grade: "strong", place: "Meaux",
         story: "From Meaux. Previous pass. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng15", "wq18"] },
    3189: { name: "Catherine Pillard (same as 6307)", years: "", branch: "lasalle", grade: "strong", place: "La Rochelle",
         story: "From La Rochelle. Previous pass. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng15", "wq17"] },
    3190: { name: "Louis Guertin (same as 3170)", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng15"] },
    3191: { name: "Madeleine Chicoine (same as 3171)", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng15"] },
    3192: { name: "Nicolas Bachand dit Vertefeuille", full: "Nicolas Bachand dit Vertefeuille (immigrant)", years: "", branch: "lasalle", grade: "strong", place: "Saint-Cloud, diocese of Paris → New France",
         story: "An immigrant to New France from Saint-Cloud, diocese of Paris. Married 4 Dec 1693 Boucherville Anne Lamoureux. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng33"] },
    3193: { name: "Anne Lamoureux", years: "", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Daughter of Louis Lamoureux and Françoise Boivin. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng33", "ng36"] },
    3194: { name: "Martin Cirier", full: "Martin Cirier (immigrant)", years: "1681–", branch: "lasalle", grade: "strong", place: "Argenteuil → New France",
         story: "An immigrant to New France from Argenteuil. Baptised 16 Nov 1681 Argenteuil (St-Denis), Val-d'Oise. Arrived 1703; married 12 Jun 1710 Détroit. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng34"] },
    3195: { name: "Marie-Anne Beaune", years: "1678–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 1678. Widow of François Lorry. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng34", "ng35"] },
    3196: { name: "Pierre Gipoulon", full: "Pierre Gipoulon (immigrant)", years: "1659–1754", branch: "lasalle", grade: "strong", place: "\"Lorinque\", diocese of Agen (Tanguay → New France",
         story: "An immigrant to New France from \"Lorinque\", diocese of Agen. Born 1659. Died 25 Jul 1754 Grondines. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng38"] },
    3197: { name: "Marie-Anne Antrade", years: "1669–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 1669. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng38"] },
    3198: { name: "Christophe Lussier", years: "1673–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 1673. Married 12 Nov 1696 Varennes. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng39"] },
    3199: { name: "Catherine Gautier", years: "1673–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 6 Nov 1673. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng39"] },
    6308: { name: "Pierre Foisy", years: "", branch: "lasalle", grade: "ok", place: "Bossus-lès-Rumigny, Ardennes",
         story: "From Bossus-lès-Rumigny, Ardennes. FO 290045. Each link to this person rests on a parish record or the Fichier Origine.", src: ["ng3"] },
    6309: { name: "Marguerite Froment", years: "", branch: "lasalle", grade: "ok", place: "Bossus-lès-Rumigny, Ardennes",
         story: "From Bossus-lès-Rumigny, Ardennes. FO 290045. Each link to this person rests on a parish record or the Fichier Origine.", src: ["ng3"] },
    6310: { name: "Jean Baudouin", full: "Jean Baudouin (immigrant)", years: "1635–1662", branch: "lasalle", grade: "strong", place: "Courcival, Sarthe → New France",
         story: "An immigrant to New France from Courcival, Sarthe. Baptised 27 May 1635 Courcival (St-Brice), Sarthe. Died 1662. Arrived 1658; married 12 Aug 1659 Trois-Rivières. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng4"] },
    6311: { name: "Noëlle Landeau", full: "Noëlle Landeau (immigrant; same woman as 3177 and 6347)", years: "1638–1706", branch: "lasalle", grade: "strong", place: "Jauzé, Sarthe → New France",
         story: "An immigrant to New France from Jauzé, Sarthe. Baptised 2 Nov 1638 Jauzé (St-Barthélemy), Sarthe. Died 24 Sep 1706 Montréal. M2 Louis Tétreau 1663. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng4"] },
    6312: { name: "Isaac Pasquier (Paquet) dit Lavallée", full: "Isaac Pasquier dit Lavallée (Carignan-Salières soldier, La Motte company)", years: "–1702", branch: "lasalle", grade: "strong", place: "St-Jean de Montaigu, Vendée → New France",
         story: "An immigrant to New France from St-Jean de Montaigu, Vendée. Died 18 Jun 1702 St-Laurent Île d’Orléans. Married 30 Jun 1670 Château-Richer Élisabeth Meusnier. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly. A soldier of the Carignan-Salières Regiment, company of La Motte (probable; 1668 roll).", src: ["ng19", "wq11"] },
    6313: { name: "Élisabeth Meusnier", years: "1656–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 17 Feb 1656. Daughter of Mathurin Meunier and Françoise Fafard. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng19", "ng20"] },
    6314: { name: "Louis Colombe", full: "Louis Colombe (immigrant)", years: "1641–", branch: "lasalle", grade: "strong", place: "Le Neubourg, Eure → New France",
         story: "An immigrant to New France from Le Neubourg, Eure. Born 1641. Settled at St-Laurent Île d’Orléans. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng21", "wq26"] },
    6315: { name: "Jeanne-Marguerite Boucault", full: "Jeanne-Marguerite Boucault (fille du roi, 1670, probable)", years: "c.1651–1696", branch: "lasalle", grade: "strong", place: "St-Germain, Paris → New France",
         story: "An immigrant to New France from St-Germain, Paris. Born 1661. Died 25 Jan 1696 Beauport (froze on the bridge). Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng21", "wq23"] },
    6316: { name: "Charles Allaire", full: "Charles Allaire (immigrant)", years: "1637–", branch: "lasalle", grade: "strong", place: "Chantonnay, Vendée → New France",
         story: "An immigrant to New France from Chantonnay, Vendée. Baptised 2 Aug 1637 St-Philbert-du-Pont-Charrault (Chantonnay), Vendée. Arrived 1658; married 10 Nov 1663 Québec. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng22"] },
    6317: { name: "Catherine Fièvre", years: "1646–", branch: "lasalle", grade: "strong", place: "Niort, Deux-Sèvres",
         story: "From Niort, Deux-Sèvres (FO 241516). Baptised 19 Nov 1646 Niort (St-André). Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng22"] },
    6318: { name: "Pierre Labbé dit Lacroix", full: "Pierre Labbé dit Lacroix (immigrant)", years: "1643–1709", branch: "lasalle", grade: "strong", place: "La Ferté-Bernard, Sarthe → New France",
         story: "An immigrant to New France from La Ferté-Bernard, Sarthe. Baptised 30 Jun 1643 La Ferté-Bernard (N-D-des-Marais), Sarthe. Died 4 Jan 1709 St-François Île d’Orléans. Carignan soldier; m2 10 Apr 1674 Marguerite Meusnier. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng23"] },
    6319: { name: "Marguerite Meusnier", years: "1659–", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Born 17 Aug 1659. Sister of Élisabeth (6313). Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng23"] },
    6324: { name: "Jacques Maillou", years: "", branch: "lasalle", grade: "lead", place: "Brie-sous-Matha",
         story: "From Brie-sous-Matha. FO 242686. Graded possible only: not yet proven.", src: ["ng42"] },
    6325: { name: "Jeanne Arnaud", years: "", branch: "lasalle", grade: "lead", place: "Brie-sous-Matha",
         story: "From Brie-sous-Matha. FO 242686. Graded possible only: not yet proven.", src: ["ng42"] },
    6326: { name: "Louis Mercier", years: "", branch: "lasalle", grade: "lead", place: "Brie-sous-Matha",
         story: "From Brie-sous-Matha. FO 242885. Graded possible only: not yet proven.", src: ["ng42"] },
    6327: { name: "Anne Bastard", years: "", branch: "lasalle", grade: "lead", place: "Brie-sous-Matha",
         story: "From Brie-sous-Matha. FO 242885. Graded possible only: not yet proven.", src: ["ng42"] },
    6340: { name: "Louis Guertin dit Le Sabotier", full: "Louis Guertin dit Le Sabotier (immigrant)", years: "1625–1687", branch: "lasalle", grade: "ok", place: "Daumeray, Anjou → New France",
         story: "An immigrant to New France from Daumeray, Anjou. Baptised 28 Jun 1625 Daumeray (St-Martin), Maine-et-Loire. Died 8 Dec 1687 Pointe-aux-Trembles. Recruit of 1653; married Élisabeth Camus 1659 Montréal. Each link to this person rests on a parish record or the Fichier Origine.", src: ["ng12", "ng13"] },
    6341: { name: "Élisabeth (Le) Camus", full: "Élisabeth (Le) Camus (immigrant)", years: "", branch: "lasalle", grade: "strong", place: "Paris → New France",
         story: "An immigrant to New France from Paris. Daughter of Pierre Le Camus, physician, and Jeanne Charles. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng12", "ng14"] },
    6342: { name: "Pierre Chicoine (same as 3150)", years: "", branch: "lasalle", grade: "strong", place: "Channay-sur-Lathan, Touraine",
         story: "From Channay-sur-Lathan, Touraine. See previous pass. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] },
    6343: { name: "Madeleine Chrétien (same as 3151)", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "See previous pass. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["wq24"] },
    6344: { name: "Jacques Desmarets", years: "", branch: "lasalle", grade: "strong", place: "St-Sauveur, Paris",
         story: "From St-Sauveur, Paris (Tanguay). Not in FO. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng25", "wq26"] },
    6345: { name: "Marie-Marthe Laporte", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng25"] },
    6346: { name: "Louis Tétreau (same as 3176)", years: "", branch: "lasalle", grade: "strong", place: "Poitou",
         story: "From Poitou (FO 320087). Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] },
    6347: { name: "Noëlle Landeau (same as 3177/6311)", years: "", branch: "lasalle", grade: "strong", place: "Jauzé, Sarthe",
         story: "From Jauzé, Sarthe. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] },
    6348: { name: "Jacques Fontaine", years: "", branch: "lasalle", grade: "strong", place: "Orléans",
         story: "From Orléans. FO 241534. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng26"] },
    6349: { name: "Claude Giroux", years: "", branch: "lasalle", grade: "strong", place: "Orléans",
         story: "From Orléans. FO 241534. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng26"] },
    6350: { name: "Michel Antheaume", years: "", branch: "lasalle", grade: "strong", place: "Paris",
         story: "From Paris. FO 340002. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["wq16"] },
    6351: { name: "Marie Dubois", years: "", branch: "lasalle", grade: "strong", place: "Paris",
         story: "From Paris. FO 340002. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["wq16"] },
    6360: { name: "François Truteau", years: "", branch: "lasalle", grade: "strong", place: "La Rochelle",
         story: "From La Rochelle. FO 243991. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng29"] },
    6361: { name: "Catherine Matinier", years: "", branch: "lasalle", grade: "strong", place: "La Rochelle",
         story: "From La Rochelle. FO 243991. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng29"] },
    6362: { name: "Gilbert Barbier dit Minime", full: "Gilbert Barbier dit Minime (immigrant)", years: "1617–", branch: "lasalle", grade: "strong", place: "Decize, Nièvre → New France",
         story: "An immigrant to New France from Decize, Nièvre. Baptised 13 Jan 1617 Decize (St-Aré), Nièvre. Arrived 1642; married 1650 Catherine Delavaux. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng29"] },
    6363: { name: "Catherine Delavaux", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Not looked up in FO. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng29"] },
    6364: { name: "Louis Loisel (Loysel)", full: "Louis Loisel (Loysel) (immigrant)", years: "1618–", branch: "lasalle", grade: "strong", place: "Courseulles-sur-Mer → New France",
         story: "An immigrant to New France from Courseulles-sur-Mer. Baptised 2 Jun 1618 Courseulles-sur-Mer (St-Germain), Calvados. Master locksmith, arr. 1647. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng30"] },
    6365: { name: "Marguerite Charlot (Charnot)", full: "Marguerite Charlot (Charnot) (immigrant)", years: "1626–", branch: "lasalle", grade: "strong", place: "Châteauvillain → New France",
         story: "An immigrant to New France from Châteauvillain. Baptised 12 Sep 1626 Châteauvillain, Haute-Marne. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng30"] },
    6366: { name: "Honoré Langlois dit Lachapelle", full: "Honoré Langlois dit Lachapelle (immigrant)", years: "1632–", branch: "lasalle", grade: "strong", place: "Paris → New France",
         story: "An immigrant to New France from Paris. Born 1632. Hatter. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng31", "wq26"] },
    6367: { name: "Marie Pontonnier", full: "Marie Pontonnier (immigrant)", years: "1643–", branch: "lasalle", grade: "strong", place: "Le Lude → New France",
         story: "An immigrant to New France from Le Lude. Baptised 22 Jan 1643 Le Lude (St-Vincent), Sarthe. Arrived 1656; married three times. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng31"] },
    6372: { name: "Pierre Pineau/Pinot dit Laperle", full: "Pierre Pineau/Pinot dit Laperle (immigrant)", years: "1625–", branch: "lasalle", grade: "strong", place: "Le Mans, Sarthe → New France",
         story: "An immigrant to New France from Le Mans, Sarthe. Baptised 20 Nov 1625 Le Mans (St-Ouen-des-Fossés). Married 14 May 1658 Trois-Rivières. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng8"] },
    6373: { name: "Anne Boyer (Bouyer)", full: "Anne Boyer (Bouyer) (immigrant)", years: "1632–", branch: "lasalle", grade: "strong", place: "La Rochelle → New France",
         story: "An immigrant to New France from La Rochelle. Baptised 2 Dec 1632 La Rochelle (N-D-de-Cougnes). Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng8"] },
    6374: { name: "Jean Baudet", full: "Jean Baudet (immigrant)", years: "c.1648–1714", branch: "lasalle", grade: "strong", place: "Blanzay?, Poitou → New France",
         story: "An immigrant to New France from \"Blanzais\", diocese of Poitiers (Blanzay, Vienne?). Born 1650. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng9", "wq26"] },
    6375: { name: "Marie Grandin", full: "Marie Grandin (fille du roi, 1670)", years: "c.1651–1715", branch: "lasalle", grade: "strong", place: "diocese of Orléans → New France",
         story: "An immigrant to New France from diocese of Orléans. Born 1651. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly. She came to Canada in 1670 as one of the Filles du roi and died at the Hôtel-Dieu de Québec on 14 July 1715.", src: ["ng9", "wq22"] },
    6384: { name: "Nicolas Bachand", years: "", branch: "lasalle", grade: "strong", place: "Saint-Cloud",
         story: "From Saint-Cloud. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng33", "wq26"] },
    6385: { name: "Marie Pineau", years: "", branch: "lasalle", grade: "strong", place: "Saint-Cloud",
         story: "From Saint-Cloud. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng33"] },
    6386: { name: "Louis Lamoureux", full: "Louis Lamoureux (immigrant)", years: "–1715", branch: "lasalle", grade: "strong", place: "unknown → New France",
         story: "An immigrant to New France from unknown. Died 25 Feb 1715 St-François, Île Jésus. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng36"] },
    6387: { name: "Françoise Boivin", years: "", branch: "lasalle", grade: "strong", place: "unknown",
         story: "From unknown. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng36"] },
    6388: { name: "Nicolas Le Cirier", years: "", branch: "lasalle", grade: "strong", place: "Argenteuil",
         story: "From Argenteuil. FO 15043. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng34"] },
    6389: { name: "Catherine Prévost", years: "", branch: "lasalle", grade: "strong", place: "Argenteuil",
         story: "From Argenteuil. FO 15043. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng34"] },
    6390: { name: "Jean Beaune dit Lafranchise", full: "Jean Beaune dit Lafranchise (Carignan-Salières soldier, La Varenne company)", years: "1633–", branch: "lasalle", grade: "strong", place: "Bellenaves?, diocese of Bourges → New France",
         story: "An immigrant to New France from “St-Claude de Bellanaue” in the diocese of Bourges (probably Bellenaves, Allier). Born 1633. A soldier of the Carignan-Salières Regiment, company of La Varenne (probable). Died at Lachine. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng35", "wq12", "wq26"] },
    6391: { name: "Marie-Madeleine Bourgery", years: "", branch: "lasalle", grade: "strong", place: "Canada",
         story: "From Canada. Daughter of Jean-Baptiste Bourgery. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng35"] },
    6392: { name: "Jean Gipoulon", years: "", branch: "lasalle", grade: "strong", place: "Agenais",
         story: "From Agenais. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng38", "wq26"] },
    6393: { name: "Catherine Lanlué", years: "", branch: "lasalle", grade: "strong", place: "Agenais",
         story: "From Agenais. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng38"] },
    6394: { name: "Jacques Antrade", full: "Jacques Antrade (immigrant)", years: "1643–", branch: "lasalle", grade: "strong", place: "Niort → New France",
         story: "An immigrant to New France from Niort. Baptised 19 Apr 1643 Niort (St-André). Married 1668 Marie Bouard. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng38"] },
    6395: { name: "Marie Bouard", years: "1649–", branch: "lasalle", grade: "strong", place: "Poitiers",
         story: "From Poitiers (FO 240474). Baptised 22 Feb 1649 Poitiers (St-Savin). Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng38"] },
    6396: { name: "Jacques Lussier", full: "Jacques Lussier (immigrant)", years: "1646–", branch: "lasalle", grade: "strong", place: "St-Eustache, Paris → New France",
         story: "An immigrant to New France from St-Eustache, Paris. Born 1646. M2 12 Oct 1671 Catherine Clérice. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng39", "wq26", "wq27"] },
    6397: { name: "Catherine Clérice", years: "", branch: "lasalle", grade: "strong", place: "Paris",
         story: "From Paris (FO 250033). Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng39", "wq27"] },
    6398: { name: "Jean Gautier", full: "Jean Gautier (immigrant)", years: "1649–", branch: "lasalle", grade: "strong", place: "Meschers-sur-Gironde (St-Saturnin), Charente-Maritime → New France",
         story: "An immigrant to New France from Meschers-sur-Gironde (St-Saturnin), Charente-Maritime. Born 1649. Married 1671 Trois-Rivières Jeanne Petit. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng39", "wq19"] },
    6399: { name: "Jeanne Petit", years: "", branch: "lasalle", grade: "strong", place: "",
         story: "Daughter of Nicolas Petit (Tanguay). Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng39"] },
    12620: { name: "Jacques Baudoin", years: "", branch: "lasalle", grade: "strong", place: "Courcival, Sarthe",
         story: "From Courcival, Sarthe. FO 240248. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] },
    12621: { name: "Madeleine Pichon", years: "", branch: "lasalle", grade: "strong", place: "Courcival, Sarthe",
         story: "From Courcival, Sarthe. FO 240248. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] },
    12622: { name: "Jean Landeau", years: "", branch: "lasalle", grade: "strong", place: "Jauzé, Sarthe",
         story: "From Jauzé, Sarthe. FO 242271. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] },
    12623: { name: "Marie Aubert", years: "", branch: "lasalle", grade: "strong", place: "Jauzé, Sarthe",
         story: "From Jauzé, Sarthe. FO 242271. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] },
    12624: { name: "Mathurin Pasquier", years: "", branch: "lasalle", grade: "strong", place: "Montaigu, Vendée",
         story: "From Montaigu, Vendée. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng19"] },
    12625: { name: "Marie Frémillon", years: "", branch: "lasalle", grade: "strong", place: "Montaigu, Vendée",
         story: "From Montaigu, Vendée. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng19"] },
    12626: { name: "Mathurin Meunier (Le Monnier)", full: "Mathurin Meunier (Le Monnier) (immigrant; same as 12638)", years: "1619–1676", branch: "lasalle", grade: "strong", place: "Clermont-Créans, Sarthe → New France",
         story: "An immigrant to New France from Clermont-Créans, Sarthe. Baptised 22 Apr 1619 Clermont-Créans (St-Lambert), Sarthe. Died between 1676 and 1679. Engagé 1644; married 3 Nov 1647 Montréal. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng20"] },
    12627: { name: "Françoise Fafard", full: "Françoise Fafard (immigrant; same as 12639)", years: "c.1624–1702", branch: "lasalle", grade: "strong", place: "Argences (St-Jean-Baptiste), Calvados → New France",
         story: "An immigrant to New France from Argences (St-Jean-Baptiste), Calvados. Born c.1624. Died 14 Jan 1702 Beaupré. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng20"] },
    12628: { name: "Jacques Colombe", years: "", branch: "lasalle", grade: "strong", place: "Le Neubourg, Eure",
         story: "From Le Neubourg, Eure. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng21"] },
    12629: { name: "Boëmie(?) Drieu", years: "", branch: "lasalle", grade: "strong", place: "Le Neubourg, Eure",
         story: "From Le Neubourg, Eure. Tanguay; first name garbled in OCR. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng21"] },
    12630: { name: "Nicolas Boucault", years: "", branch: "lasalle", grade: "strong", place: "Paris",
         story: "From Paris. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng21"] },
    12631: { name: "Marguerite Thibaut", years: "", branch: "lasalle", grade: "strong", place: "Paris",
         story: "From Paris. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng21"] },
    12632: { name: "Sébastien Allaire", years: "", branch: "lasalle", grade: "strong", place: "Chantonnay, Vendée",
         story: "From Chantonnay, Vendée. FO 240028. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng22"] },
    12633: { name: "Perrine Fleurisson", years: "", branch: "lasalle", grade: "strong", place: "Chantonnay, Vendée",
         story: "From Chantonnay, Vendée. FO 240028. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng22"] },
    12634: { name: "Fiacre Fieubre", years: "", branch: "lasalle", grade: "strong", place: "Niort",
         story: "From Niort. FO 241516. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng22"] },
    12635: { name: "Jacquette Du Solle", years: "", branch: "lasalle", grade: "strong", place: "Niort",
         story: "From Niort. FO 241516. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng22"] },
    12636: { name: "François Labbé", years: "", branch: "lasalle", grade: "strong", place: "La Ferté-Bernard, Sarthe",
         story: "From La Ferté-Bernard, Sarthe. FO 242205. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng23"] },
    12637: { name: "Marie Fourré (Forest in Tanguay)", years: "", branch: "lasalle", grade: "strong", place: "La Ferté-Bernard, Sarthe",
         story: "From La Ferté-Bernard, Sarthe. FO 242205. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng23"] },
    12638: { name: "Mathurin Meunier (same as 12626)", years: "", branch: "lasalle", grade: "strong", place: "Clermont-Créans, Sarthe",
         story: "From Clermont-Créans, Sarthe. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng23"] },
    12639: { name: "Françoise Fafard (same as 12627)", years: "", branch: "lasalle", grade: "strong", place: "Argences, Calvados",
         story: "From Argences, Calvados. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng23"] },
    12680: { name: "Louis Gueretin", years: "", branch: "lasalle", grade: "ok", place: "Daumeray, Maine-et-Loire",
         story: "From Daumeray, Maine-et-Loire. FO 241940. Each link to this person rests on a parish record or the Fichier Origine.", src: ["ng13"] },
    12681: { name: "Georgine (Georgette) Leduc", years: "", branch: "lasalle", grade: "ok", place: "Daumeray, Maine-et-Loire",
         story: "From Daumeray, Maine-et-Loire. FO 241940. Each link to this person rests on a parish record or the Fichier Origine.", src: ["ng13"] },
    12682: { name: "Pierre Le Camus", years: "", branch: "lasalle", grade: "strong", place: "Paris",
         story: "From Paris. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng14"] },
    12683: { name: "Jeanne Charles", years: "", branch: "lasalle", grade: "strong", place: "Paris",
         story: "From Paris. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng14"] },
    12696: { name: "Michel Fontaine", years: "–1656", branch: "lasalle", grade: "strong", place: "Orléans",
         story: "From Orléans. Died before 1656. FO 241534. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng26"] },
    12697: { name: "Françoise Lefebvre", years: "", branch: "lasalle", grade: "strong", place: "Orléans",
         story: "From Orléans. FO 241534. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng26"] },
    12698: { name: "Denis Giroux", years: "", branch: "lasalle", grade: "strong", place: "Orléans",
         story: "From Orléans. FO 241534. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng26"] },
    12699: { name: "Jeanne Duveau", years: "", branch: "lasalle", grade: "strong", place: "Orléans",
         story: "From Orléans. FO 241534. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng26"] },
    12724: { name: "Pierre Barbier", years: "", branch: "lasalle", grade: "strong", place: "Decize, Nièvre",
         story: "From Decize, Nièvre. FO 400004. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng29"] },
    12725: { name: "Claude Vizon", years: "", branch: "lasalle", grade: "strong", place: "Decize, Nièvre",
         story: "From Decize, Nièvre. FO 400004. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng29"] },
    12728: { name: "Louis Loysel", years: "", branch: "lasalle", grade: "strong", place: "Courseulles-sur-Mer",
         story: "From Courseulles-sur-Mer. FO 242609. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng30"] },
    12729: { name: "Jeanne Le Terrier", years: "", branch: "lasalle", grade: "strong", place: "Courseulles-sur-Mer",
         story: "From Courseulles-sur-Mer. FO 242609. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng30"] },
    12730: { name: "François Charnot", years: "", branch: "lasalle", grade: "strong", place: "Châteauvillain",
         story: "From Châteauvillain. FO 460009. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng30"] },
    12731: { name: "Barbe Girardeau", years: "", branch: "lasalle", grade: "strong", place: "Châteauvillain",
         story: "From Châteauvillain. FO 460009. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng30"] },
    12732: { name: "Jean Langlois", years: "", branch: "lasalle", grade: "strong", place: "Paris",
         story: "From Paris. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng31"] },
    12733: { name: "Jacquette Charpentier", years: "", branch: "lasalle", grade: "strong", place: "Paris",
         story: "From Paris. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng31"] },
    12734: { name: "Urbain Pontonnier", years: "", branch: "lasalle", grade: "strong", place: "Le Lude",
         story: "From Le Lude. FO 243373. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng31"] },
    12735: { name: "Félice Jamin", years: "", branch: "lasalle", grade: "strong", place: "Le Lude",
         story: "From Le Lude. FO 243373. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng31"] },
    12744: { name: "Pascal Pinot", years: "", branch: "lasalle", grade: "strong", place: "Le Mans",
         story: "From Le Mans. FO 243309. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng8"] },
    12745: { name: "Jeanne Marteau", years: "", branch: "lasalle", grade: "strong", place: "Le Mans",
         story: "From Le Mans. FO 243309. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng8"] },
    12746: { name: "Pierre Bouyer", years: "", branch: "lasalle", grade: "strong", place: "La Rochelle",
         story: "From La Rochelle. FO 240573. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng8"] },
    12747: { name: "Catherine Vinet", years: "", branch: "lasalle", grade: "strong", place: "La Rochelle",
         story: "From La Rochelle. FO 240573. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng8"] },
    12748: { name: "Sébastien Baudet", years: "", branch: "lasalle", grade: "strong", place: "Poitou",
         story: "From Poitou. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] },
    12749: { name: "Marie Baudonnier", years: "", branch: "lasalle", grade: "strong", place: "Poitou",
         story: "From Poitou. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] },
    12750: { name: "Michel Grandin", years: "", branch: "lasalle", grade: "strong", place: "Orléanais",
         story: "From Orléanais. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] },
    12751: { name: "Marie Lejeune", years: "", branch: "lasalle", grade: "strong", place: "Orléanais",
         story: "From Orléanais. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] },
    12780: { name: "Gilbert Beaune", years: "", branch: "lasalle", grade: "strong", place: "diocese of Bourges",
         story: "From diocese of Bourges. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng35"] },
    12781: { name: "Jeanne Duron", years: "", branch: "lasalle", grade: "strong", place: "diocese of Bourges",
         story: "From diocese of Bourges. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng35"] },
    12788: { name: "Louis Antrade", years: "", branch: "lasalle", grade: "strong", place: "Niort",
         story: "From Niort. FO. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng38"] },
    12789: { name: "Louise Métayer", years: "", branch: "lasalle", grade: "strong", place: "Niort",
         story: "From Niort. FO. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng38"] },
    12790: { name: "François Bouard", years: "", branch: "lasalle", grade: "strong", place: "Poitiers",
         story: "From Poitiers. FO. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng38"] },
    12791: { name: "Jacquette Billaud", years: "", branch: "lasalle", grade: "strong", place: "Poitiers",
         story: "From Poitiers. FO. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng38"] },
    12792: { name: "Jacques Lussier", years: "", branch: "lasalle", grade: "strong", place: "St-Eustache, Paris",
         story: "From St-Eustache, Paris. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng39"] },
    12793: { name: "Marguerite Darmine", years: "", branch: "lasalle", grade: "strong", place: "St-Eustache, Paris",
         story: "From St-Eustache, Paris. Tanguay. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng39"] },
    12794: { name: "Pierre Cléris", years: "", branch: "lasalle", grade: "strong", place: "Paris",
         story: "From Paris. FO. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng39"] },
    12795: { name: "Marie Lefebvre", years: "", branch: "lasalle", grade: "strong", place: "Paris",
         story: "From Paris. FO. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng39"] },
    12796: { name: "Gabriel Gautier", years: "", branch: "lasalle", grade: "strong", place: "Saintonge",
         story: "From Saintonge. FO. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng39", "wq19"] },
    12797: { name: "Jeanne Chardavoine", years: "", branch: "lasalle", grade: "strong", place: "Saintonge",
         story: "From Saintonge. FO. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng39", "wq19"] },
    25252: { name: "René Lemonnier", years: "", branch: "lasalle", grade: "strong", place: "Clermont-Créans, Sarthe",
         story: "From Clermont-Créans, Sarthe. Married 29 Jun 1605 Mareil-sur-Loir (FO 380049). Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng20"] },
    25253: { name: "Marie Leroux", years: "", branch: "lasalle", grade: "strong", place: "Clermont-Créans, Sarthe",
         story: "From Clermont-Créans, Sarthe. FO 242904. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng20"] },
    25254: { name: "Jean Fafard", years: "", branch: "lasalle", grade: "strong", place: "Argences, Calvados",
         story: "From Argences, Calvados. FO 400064. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng20"] },
    25255: { name: "Élisabeth Thibout", years: "", branch: "lasalle", grade: "strong", place: "Argences, Calvados",
         story: "From Argences, Calvados. FO 400064. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: ["ng20"] },
    12614: { name: "Pierre Pilliat (Pillard)", years: "", branch: "lasalle", grade: "ok", place: "La Rochelle, Aunis",
         story: "From La Rochelle, Aunis. Father of Catherine Pillard (6307), named 1665. Each link to this person rests on a parish record or the Fichier Origine.", src: [] },
    12615: { name: "Marguerite Moulinet", years: "", branch: "lasalle", grade: "ok", place: "La Rochelle",
         story: "From La Rochelle. Mother of Catherine Pillard. Each link to this person rests on a parish record or the Fichier Origine.", src: [] },
    12612: { name: "Pierre Charron, maître mégissier", years: "", branch: "lasalle", grade: "ok", place: "Meaux (Protestant)",
         story: "From Meaux (Protestant). Father of Pierre Charron (6306). Each link to this person rests on a parish record or the Fichier Origine.", src: [] },
    12613: { name: "Judith Martin", years: "", branch: "lasalle", grade: "ok", place: "Meaux",
         story: "From Meaux. Mother of Pierre Charron. Each link to this person rests on a parish record or the Fichier Origine.", src: [] },
    25592: { name: "Jean Gautier", years: "", branch: "lasalle", grade: "strong", place: "Saintonge (Meschers area)",
         story: "From Saintonge (Meschers area). Paternal grandfather of Jean Gautier (6398); father of Gabriel (12796). Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] },
    25593: { name: "Jeanne Charbonneau", years: "", branch: "lasalle", grade: "strong", place: "Saintonge",
         story: "From Saintonge. Mother of Gabriel Gautier. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] },
    25594: { name: "Isaac Chardavoine", years: "", branch: "lasalle", grade: "strong", place: "Saintonge (Protestant)",
         story: "From Saintonge (Protestant). Father of Jeanne Chardavoine (12797). Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] },
    25595: { name: "Marthe Bernard", years: "", branch: "lasalle", grade: "strong", place: "Saintonge",
         story: "From Saintonge. Mother of Jeanne Chardavoine. Graded probable: backed by an index, Tanguay’s dictionary or a well-sourced tree rather than a register image read directly.", src: [] }
  },

  sources: {
    draft1918AL: {"year": "1918", "title": "Albert Ladick’s WWI draft card", "kind": "Military", "pub": "U.S. Selective Service registration, NYC Local Board 148, via FamilySearch", "url": "https://www.familysearch.org/ark:/61903/1:1:7VZV-5BW2", "img": "ladick-draft-1918.jpg", "desc": "Registered 12 September 1918, aged 40: 185 Audubon Avenue, born 20 April 1878, a native-born citizen, bookkeeper for Bond, McEnany & Co., 26 Exchange Place. Nearest relative his wife Helen. Medium height and build, blue eyes, brown hair “slightly gray”. Signed Albert Ladick."},
    mpw1913: {"year": "1913", "title": "“Edmondson Establishes American Branch”", "kind": "Magazine", "pub": "Moving Picture World, August 1913, p. 852", "url": "https://archive.org/details/movingpicturewor17newy", "img": "ladick-mpw-1913.jpg", "desc": "The London distributor Richard Edmondson puts Albert B. Ladick in charge of the New York office of American Film Releases in the Candler Building, noting he had spent fifteen years in the cotton business. (The portrait on this page is Edmondson, not Albert. The article also calls Albert a Williams College man, which no Williams register confirms.)"},
    mpw1915b: {"year": "1915", "title": "American Film Releases buys American features", "kind": "Magazine", "pub": "Moving Picture World, vol. 25, autumn 1915", "url": "https://archive.org/details/movingpicturewor25newy", "desc": "Through Albert Ladick the firm bought “Reaping the Whirlwind” (Balboa) and “The Littlest Rebel” for the British market."},
    mpn1916: {"year": "1916", "title": "“Edmondson Contracts for All Frohman Films in Britain”", "kind": "Magazine", "pub": "Motion Picture News, 22 January 1916, p. 380", "url": "https://archive.org/details/motionpicturenew131unse", "desc": "Edmondson, through his New York agent Albert B. Ladick, takes the British rights to the Frohman Amusement Company’s whole output."},
    clipper1924: {"year": "1924", "title": "Knights of Pythias lodge list", "kind": "Newspaper", "pub": "New York Clipper, 6 March 1924, p. 29", "url": "https://archive.org/details/per_new-york-clipper_clipper-oldest-amusement-paper-in-america_1924-03-06_72_5", "img": "ladick-clipper-1924.jpg", "desc": "“A. B. Ladick, 185 Audubon Ave.” is listed as a lodge officer, so the family were still in Washington Heights in 1924."},
    bHelenL1902: {"year": "1902", "title": "Helen Ladick’s birth, indexed as “Laudick”", "kind": "Birth index", "pub": "New York City birth index, via FamilySearch", "url": "https://www.familysearch.org/ark:/61903/1:1:2W8V-M8G", "desc": "A daughter born 24 August 1902 in Manhattan to Albert D. Laudick, 29, and Helen Dunn Laudick, 25: the clerk’s spelling of Ladick. The certificate itself, at the NYC Municipal Archives, would give the address and Albert’s occupation."},
    cen1910kent: {"year": "1910", "title": "Minnie Kent and her seven children, 1910", "kind": "Census", "pub": "U.S. Census 1910, New York Co., Manhattan, Ward 12, Supervisor's District 1, Enumeration District 739, sheet 4A (stamped p. 143), lines 9-16, enumerated 16 April 1910 by Matthew J. Curtis; NARA T624; FamilySearch image 3:1:33SQ-GRJH-NVF (index M5WL-Z31)", "url": "https://www.familysearch.org/ark:/61903/1:1:M5WL-Z31", "desc": "204 West 98th Street (street label 'West 98th Street' beside lines 9-50; lines 1-8 are West 97th St), dwelling 6, family 70; rented house. Line 9 Kent, Minnie G., head, F, W, 46, widowed, mother of 7 children / 7 living, b. New Jersey, father b. Ireland (English-speaking), mother b. Ireland (English), speaks English, dormitory matron at a police station, wage worker, not out of work, reads and writes. Line 10 John F., son, 19, single, b. New York, father b. New York, mother b. New Jersey, plasterer (buildings), out of work 16 weeks in 1909. Line 11 Purfield J., son, 18, b. NY, draftsman (architectural). Line 12 Walter J., son, 16, b. NY, office boy (wholesale house), at school. Line 13 Helen G., daughter, 14, b. NY, at school. Line 14 Francis E., son, 13, b. NY, at school. Line 15 Loretta M., daughter, 12, b. NY, at school. Line 16 Lillie E., daughter, 9, b. NY, at school. All the children: father b. New York, mother b. New Jersey.", "img": "1910-census-Manhattan-ED739-sh4A-Kent-crop.jpg", "more": ["1910-census-Manhattan-ED739-sh4A-Kent-full.jpg"]},
    cen1915kent: {"year": "1915", "title": "Mary Kent's household, New York State census 1915 (index only)", "kind": "Census", "pub": "New York State Census 1915, New York County (Manhattan), house no. 510 [West 171st St]; FamilySearch index only (image held by Ancestry.com, not viewable on FamilySearch)", "url": "https://www.familysearch.org/ark:/61903/1:1:K92J-HGK", "desc": "Index: house no. 510. Mary Kent, head, 51 (b. c.1864); Helen Kent, daughter, 19; Francis Kent, son, 18 (b. c.1897); Loretta Kent, daughter, 17; Lily Kent, daughter, 14. Other columns not indexed."},
    cen1920kent: {"year": "1920", "title": "Mary Kent's family at 510 West 171st Street, 1920", "kind": "Census", "pub": "U.S. Census 1920, New York Co., Manhattan, Assembly District 23, Supervisor's District 1, Enumeration District 1445, sheet 15A (stamped p. 279), lines 5-8, enumerated 2 January 1920 by David G. Glasson[?]; NARA T625; FamilySearch image 3:1:33S7-9RF7-DMD (index MJ1G-XML)", "url": "https://www.familysearch.org/ark:/61903/1:1:MJ1G-XML", "desc": "510 [West 171st Street] (house no. 510 at line 1; street label 'West 171 Street' beside lines 16-24), family 401, rented. Line 5 Kent, Mary, head, F, W, 56, widowed, b. New Jersey, father b. Ireland (mother tongue English), mother b. Ireland (English), matron, Police Dept., wage worker. Line 6 Helen, daughter, 24, single, b. NY, father b. NY, mother b. New Jersey, typist (fire apparatus [company]). Line 7 Frank, son, 23, single, attended school, b. NY, father NY, mother NJ, student, college. Line 8 Loretta, daughter, 22, single, b. NY, telephone operator, telephone company.", "img": "1920-census-Manhattan-ED1445-sh15A-Kent-crop.jpg", "more": ["1920-census-Manhattan-ED1445-sh15A-Kent-full.jpg"]},
    cen1925kent: {"year": "1925", "title": "Francis Kent, New York State census 1925 (index only)", "kind": "Census", "pub": "New York State Census 1925, Manhattan, New York City; folder 32849_B094299, line 07; FamilySearch index only (no image on FamilySearch)", "url": "https://www.familysearch.org/ark:/61903/1:1:KS74-PK3", "desc": "Index: Francis Kent, son, 26 (b. c.1899), white, U.S. national, 'family number' 510 (probably the house number 510, as in 1915 and 1920). The rest of the household is not linked in the index."},
    cen1930kent: {"year": "1930", "title": "Dr. Francis Kent's household in Yonkers, 1930", "kind": "Census", "pub": "U.S. Census 1930, Westchester Co., Yonkers City, Ward 9, block 576, Enumeration District 60-68, Supervisor's District 20, sheet 11B (number overwritten), lines 62-64, enumerated 8 April 1930 by Beatrice R. Sh[?]; NARA T626; FamilySearch image 3:1:33S7-9RZ5-KGS (index X4GP-Z2B, indexed as 'Francis D Kent')", "url": "https://www.familysearch.org/ark:/61903/1:1:X4GP-Z2B", "desc": "Kimball Avenue, house 26, dwelling 100 (the same house as the family of Francis J. Bayer, a dentist), family 236. Line 62 Kent, Francis, Dr., head, rents for $75 a month, radio set yes, not a farm, M, W, 33 (overwritten), married, age at first marriage 32, b. New York, father b. New York, mother b. New York, speaks English, doctor (office), working on own account, at work, not a veteran. Line 63 Helen L., wife (homemaker), F, W, 26 (overwritten), married, 25 at first marriage, b. NY, parents b. NY. Line 64 Helen P., daughter, F, W, under 1 year (written as a fraction, indexed 0), single, b. NY, parents b. NY.", "img": "1930-census-Yonkers-ED60-68-sh11B-Kent-crop.jpg", "more": ["1930-census-Yonkers-ED60-68-sh11B-Kent-full.jpg"]},
    cen1930minnie: {"year": "1930", "title": "Mary G. (Minnie) Kent with daughters Helen and Loretta, 1930", "kind": "Census", "pub": "U.S. Census 1930, New York Co., Manhattan, Enumeration District 31-1134, Supervisor's District 24, sheet 8A, lines 44-46, enumerated 10 April 1930 by Anna Belle [?]; NARA T626; FamilySearch image 3:1:33SQ-GRHB-785 (index X4PQ-55M)", "url": "https://www.familysearch.org/ark:/61903/1:1:X4PQ-55M", "desc": "House 601 (line 1) on [West] 190th Street (street label '190 St' beside lines 23-27), dwelling 11, family 174, rented at $65 a month, radio yes. Line 44 Kent, Mary G., head (homemaker), F, W, 66, widowed, 24 at first marriage, b. New Jersey, father and mother b. Ireland, occupation none. Line 45 Helen G., daughter, 34, single, b. NY, father b. NY, mother b. New Jersey, nurse (general), hospital, wage worker. Line 46 Loretta, daughter, 30, single, b. NY, assistant operator, telephone company.", "img": "1930-census-Manhattan-ED31-1134-sh8A-Kent-Minnie-crop.jpg", "more": ["1930-census-Manhattan-ED31-1134-sh8A-Kent-Minnie-full.jpg"]},
    cen1940kent: {"year": "1940", "title": "The Kent family at 26 Kimball Avenue, Yonkers, 1940", "kind": "Census", "pub": "U.S. Census 1940, Westchester Co., Yonkers, Ward 9, block 63, Supervisor's District 50, Enumeration District 68-99, sheet 15B, lines 52-58 (supplementary line 55), enumerated 22 April 1940 by Anne E. Inn[?]; NARA T627; FamilySearch image 3:1:3QS7-89MB-4SS (image 266 of 700; index KQ3R-X9J)", "url": "https://www.familysearch.org/ark:/61903/1:1:KQ3R-X9J", "desc": "Kimball Avenue, house 26, household 320, rented at $50 a month, not a farm. Line 52 Kent, Francis E. (informant), head, M, W, 42, married, highest grade C-5 (5+ years of college), b. New York, same house in 1935, at work, 80 hours last week, medical doctor, private practice, own account, 52 weeks worked in 1939, wages 0, other income yes. Line 53 Helen, wife, F, W, 35, married, high school 4 years, b. NY, same house 1935, housework. Line 54 Patricia, daughter, 10, at school, grade 5, b. NY. Line 55 Rosemary, daughter, 8, grade 4, b. NY (supplementary questions: father and mother b. New York, mother tongue English, not a veteran's child, no Social Security number). Line 56 Marion, daughter, 7, grade 3, b. NY. Line 57 Barbara, daughter, 5, grade 2, b. NY. All daughters 'same house' in 1935. Line 58 Santos, Marie, maid, F, W, 18, single, grade H-2, b. New York, lived in the Bronx in 1935, maid in a private family, 42 hours.", "img": "1940-census-Yonkers-ED68-99-sh15B-Kent-crop.jpg", "more": ["1940-census-Yonkers-ED68-99-sh15B-Kent-full.jpg"]},
    cen1950kentF: {"year": "1950", "title": "Francis E. Kent at Matteawan State Hospital, Beacon, 1950", "kind": "Census", "pub": "U.S. Census 1950, Dutchess Co., Beacon City, Enumeration District 14-15 (Matteawan State Hospital, part), institution type 'State Criminal Insane Hosp[ital]', sheet 28, line 1, sheet started 13 April 1950, enumerator Margaret E. McElduff; NARA 1950 population schedules, image 43290879-New_York-170394-0029 (FamilySearch index 6XYQ-QH8P)", "url": "https://1950census.archives.gov/search/?county=Dutchess&ed=14-15&name=Kent&state=NY", "desc": "Matteawan State Hospital, Beacon City, lines 1-30 of the institution. Line 1 Kent, Francis E., dwelling-unit serial 32, relationship blank, W, M, 53, widowed, b. N.Y., 'Inmate' (column 15). Not a sample line, so no further columns. The other 29 lines on the sheet are also inmates.", "img": "1950-census-Beacon-Matteawan-ED14-15-sh28-Kent-crop.jpg", "more": ["1950-census-Beacon-Matteawan-ED14-15-sh28-Kent-full.jpg"]},
    cen1950ladick: {"year": "1950", "title": "Helen Ladick with Alberta, Robert Murphy and three Kent granddaughters, 1950", "kind": "Census", "pub": "U.S. Census 1950, Nassau Co., Oyster Bay town, Enumeration District 30-682 (Massapequa area, bounded by Willow, Clock Blvd., Pine, the town line, Carmans Creek, Merrick Rd. and Sunrise Highway), sheet 15, lines 12-17, enumerator Maxine[?] Nicoll, checked by H. J. Murray 20 April 1950; NARA image 43290879-New_York-218075-0016 (FamilySearch index 6XYW-5QPW)", "url": "https://1950census.archives.gov/search/?county=Nassau&ed=30-682&name=Kent&state=NY", "desc": "38 N. Baldwin Place, dwelling 153, not a farm. Line 12 Ladick, Helen, head, W, F, 69, widowed, b. N.Y., keeping house. Line 13 (sample line) Murphy, Robert, son-in-law, W, M, 45, married, b. N.Y., working, 40 hours, aircraft inspector, aircraft manufacturing, private employer. Line 14 Murphy, Alberta L., daughter, W, F, 39, married, b. N.Y., working, 40 hours, secretarial/private secretary, electric utility company, private. Line 15 Kent, Rose Mary, granddaughter, W, F, 18, never married, b. N.Y., other (not working, not seeking work). Line 16 Kent, Marian, granddaughter, 17, never married, b. N.Y., other. Line 17 Kent, Barbara, granddaughter, 15, never married, b. N.Y., other.", "img": "1950-census-OysterBay-Massapequa-ED30-682-sh15-Ladick-Kent-crop.jpg", "more": ["1950-census-OysterBay-Massapequa-ED30-682-sh15-Ladick-Kent-full.jpg"]},
    cen1910ladick: {"year": "1910", "title": "Albert and Helen Ladick at 506 West 171st Street, 1910", "kind": "Census", "pub": "U.S. Census 1910, New York Co., Manhattan, Ward 12, Supervisor's District 1, Enumeration District 684, sheet 20A (stamped p. 236), lines 13-15, enumerated May 1910 by Edwin A. Z[indel?]; NARA T624; FamilySearch image 3:1:33S7-9RVJ-GT3 (index M53V-DCX, indexed as 'Ladich')", "url": "https://www.familysearch.org/ark:/61903/1:1:M53V-DCX", "desc": "506 West 171st Street (house 506 at line 1; street label 'West 171st Street'), dwelling 14, family 188, rented house. Line 13 Ladich [Ladick], Albert, head, M, W, 33, first marriage, married 10 years, b. New York, father b. Austria (German-speaking), mother b. Austria (German), speaks English, bookkeeper, broker, wage worker, reads and writes. Line 14 Helen, wife, F, W, 31, first marriage, married 10 years, 1 child born / 1 living, b. New York, father b. Ireland (English), mother b. Ireland (English). Line 15 Helen, daughter, 7, single, b. NY, parents b. NY.", "img": "1910-census-Manhattan-ED684-sh20A-Ladick-crop.jpg", "more": ["1910-census-Manhattan-ED684-sh20A-Ladick-full.jpg"]},
    cen1915ladick: {"year": "1915", "title": "The Ladick household at 185 Audubon Avenue, New York State census 1915 (index only)", "kind": "Census", "pub": "New York State Census 1915, New York County (Manhattan), house no. 185 [Audubon Ave], line 1; FamilySearch index only (image held by Ancestry.com)", "url": "https://www.familysearch.org/ark:/61903/1:1:K92J-FJN", "desc": "Index: house 185. Albert Ladick, head, 37 (b. c.1878); Helen Ladick, wife, indexed as 16 (probably a misreading); Helen Ladick Jr, daughter, 12; Alberta Ladick, daughter, 4; Loretta Mulligan, 'sister', 20."},
    cen1920ladick: {"year": "1920", "title": "The Ladicks at 185 Audubon Avenue, 1920", "kind": "Census", "pub": "U.S. Census 1920, New York Co., Manhattan, Assembly District 23, Supervisor's District 2[12?], Enumeration District 1500, sheet 11A, lines 46-49, enumerated 13-14 January 1920 by Mrs. Kathrine H. Gordon; NARA T625; FamilySearch image 3:1:33S7-9RF3-KTB (index MJ1G-P6B)", "url": "https://www.familysearch.org/ark:/61903/1:1:MJ1G-P6B", "desc": "185 Audubon Avenue (house 185 at line 31, street label '185 Audubon Ave'), dwelling 27, family 273, rented. Line 46 Ladick, Albert, head, M, W, 41, married, b. New York, father b. Austria (German), mother b. Austria (German), bookkeeper, Cotton Exchange, salaried. Line 47 Helen, wife, F, W, 40, married, b. New York, father b. Ireland (English), mother b. Ireland (English), no occupation. Line 48 Helen, daughter, 17, single, b. NY, parents b. NY, stenography, drugs [drug company], salaried. Line 49 Alberta, daughter, 9, single, at school, b. NY.", "img": "1920-census-Manhattan-ED1500-sh11A-Ladick-crop.jpg", "more": ["1920-census-Manhattan-ED1500-sh11A-Ladick-full.jpg"]},
    cen1930ladick: {"year": "1930", "title": "The Ladicks at West Amityville (Oyster Bay town), 1930", "kind": "Census", "pub": "U.S. Census 1930, Nassau Co., Oyster Bay town (part), unincorporated place West Amityville, Enumeration District 30-212, Supervisor's District 36, sheet 3A, lines 12-14, enumerated 5 April 1930 by Frederick J. Vogel[?]; NARA T626; FamilySearch image (apid TH-1951-22824-308-51; index X7D9-K59)", "url": "https://www.familysearch.org/ark:/61903/1:1:X7D9-K59", "desc": "Baldwin Place, dwelling 61, family 66; home owned, value $8,000, radio set yes, not a farm. Line 12 Ladick, Albert, head, M, W, 50, married, 20 at first marriage, reads/writes, b. New York, father b. Austria-Vienna, mother b. Austria-Vienna, speaks English, cashier, stock house, wage worker, at work, not a veteran. Line 13 Helen G., wife (homemaker), F, W, 49, married, 19 at first marriage, b. New York, father b. Irish Free State, mother b. Irish Free State, no occupation. Line 14 Alberta, daughter, 19, single, b. NY, parents b. NY, stenographer, wage worker, not at work (unemployment schedule line 6).", "img": "1930-census-OysterBay-WestAmityville-ED30-212-sh3A-Ladick-crop.jpg", "more": ["1930-census-OysterBay-WestAmityville-ED30-212-sh3A-Ladick-full.jpg"]},
    cen1940ladick: {"year": "1940", "title": "Albert and Helen Ladick at Massapequa, 1940", "kind": "Census", "pub": "U.S. Census 1940, Nassau Co., Oyster Bay town, unincorporated place Massapequa (ED covers Massapequa part and West Amityville part), Supervisor's District 1, Enumeration District 30-328, sheet 3A (stamped 5475), lines 3-4, enumerated 9 April 1940 by Gerard F. Klencken[?]; NARA T627; FamilySearch image 3:1:3QS7-L9MB-M7N1 (index K3BQ-XVG)", "url": "https://www.familysearch.org/ark:/61903/1:1:K3BQ-XVG", "desc": "Baldwin Place, household 50, home owned, value $6,250, not a farm. Line 3 Ladick, Albert, head, M, W, 60, married, grade 8, b. New York, same place in 1935, at work, 48 hours, cashier, commodity exchange, private wage worker, 52 weeks in 1939, $3,000 wages, no other income. Line 4 Helen (informant), wife, F, W, 50, married, grade 8, b. New York, same place 1935, housework.", "img": "1940-census-OysterBay-Massapequa-ED30-328-sh3A-Ladick-crop.jpg", "more": ["1940-census-OysterBay-Massapequa-ED30-328-sh3A-Ladick-full.jpg"]},
    cen1940austin: {"year": "1940", "title": "Philip LaSalle and his son Philip in Austin, Texas", "kind": "Census", "pub": "U.S. Census 1940, Austin city, Justice Precinct 3, Travis Co., Texas, ED 227-32, sheet 61A (FamilySearch)", "url": "https://www.familysearch.org/ark:/61903/1:1:K43Y-56F", "desc": "Enumerated 3 April 1940. Lodgers in William F. Wolf's house: Phillip La Salle, 48, married, born New York, living in Yonkers in 1935, civil engineer in building construction; and Phillip Jr., 18, born Ohio, also from Yonkers. The supplementary line gives Phillip's parents' birthplaces as Vermont and Vermont.", "img": "1940-census-Austin-TX-ED227-32-sh61A-LaSalle-crop.jpg", "more": ["1940-census-Austin-TX-ED227-32-sh61A-LaSalle-full.jpg"]},
    cen1950ls: {"year": "1950", "title": "The LaSalle family in Yonkers, 1950", "kind": "Census", "pub": "U.S. Census 1950, Yonkers, Westchester Co., ED 74-191, sheet 2 (National Archives, 1950census.archives.gov; FamilySearch index 6XY7-QMPZ)", "url": "https://1950census.archives.gov/search/?county=Yonkers%2C%20Westchester&ed=74-191&state=NY", "desc": "Enumerated 30 March 1950. Philip J. La Salle, head, 58, born N.Y., civil engineer in construction; wife Mary E., 58; sons John J. 33 (carpenter), Philip J. 29 (born Ohio) and Paul A. 27 (born Missouri); daughter Zoe I. 20 (born New Jersey); and daughter Phyllis Hanrahan, 34.", "img": "1950-census-Yonkers-ED74-191-sh2-LaSalle-crop.jpg", "more": ["1950-census-Yonkers-ED74-191-sh2-LaSalle-full.jpg"]},
    cen1910dover: {"year": "1910", "title": "The Lozelle family at Dover, New Jersey", "kind": "Census", "pub": "U.S. Census 1910, Dover Ward 2, Morris Co., New Jersey, ED 9, sheet 15A (supplemental) (FamilySearch)", "url": "https://www.familysearch.org/ark:/61903/1:1:MKB6-14P", "desc": "George 'Lozlle', 43, born Vermont, driller at the stove works; wife Lina [Delina], 42, born French Canada, married 25 years, 11 children born / 6 living; children Philip 18 (spinner, silk mill), Nettie 16, Dewey 11, Maude 10, Mary 9 and Harold 4, all born New York.", "img": "1910-census-Dover-NJ-ED9-sh15A-Lozlle-crop.jpg", "more": ["1910-census-Dover-NJ-ED9-sh15A-Lozlle-full.jpg"]},
    draft1917PL: {"year": "1917", "title": "Philip Joseph Loselle's WWI draft card", "kind": "Military", "pub": "U.S. World War I Draft Registration Cards, 1917-1918, Troy City no. 3, New York (FamilySearch)", "url": "https://www.familysearch.org/ark:/61903/1:1:WDY6-1DT2", "desc": "Philip Joseph Loselle, 25, of 3117 7th Ave., Troy; born 8 Nov 1891 at Cohoes, N.Y.; natural-born citizen; surveyor for the N.Y. Foundation Co., working at Cincinnati, Ohio; married, with a wife and 2 children; registered in Troy (Ward 13), 1917.", "img": "1917-WWI-draft-card-Philip-Joseph-Loselle-Troy-front.jpg", "more": ["1917-WWI-draft-card-Philip-Joseph-Loselle-Troy-full.jpg"]},
    georgic1952: {"year": "1952", "title": "Agnes Begley arrives in New York", "kind": "Immigration record", "pub": "Manifest of in-bound passengers (aliens), m.v. Georgic, Cobh 8 Aug 1952, arriving New York 15 Aug 1952, manifest no. 105, line 1 (New York Passenger and Crew Lists, FamilySearch)", "url": "https://www.familysearch.org/ark:/61903/1:1:2HMC-XR5", "desc": "Agnes Begley, 19, single, British, going to 1668 York Avenue, New York 28. Probable: the age (19 in Aug 1952) fits Agnes b. 24 Dec 1932, 'British' fits a Northern Ireland birth, and 1952 is the year of her Social Security application; the list gives no birthplace or parents.", "img": "FS_1952_Georgic_manifest_AgnesBegley_crop.jpg", "more": ["FS_1952_Georgic_manifest_AgnesBegley.jpg"]},
    dDavidR1941: {"year": "1941", "title": "David Roche’s death certificate", "kind": "Civil register", "pub": "New York City death certificate, Manhattan 1941, no. 12702", "url": "https://a860-historicalvitalrecords.nyc.gov/", "desc": "David Roche, born 19 Feb 1885 in Ireland, operating engineer at the Metropolitan Opera House, of 115 W. 102nd St, husband of Kathleen, died 11 June 1941 at St Clare's Hospital (natural causes); father Patrick Roche, mother Mary Morrissey, both born in Ireland; informant his daughter; buried St Raymond's 14 June 1941.", "img": "NYC_D-M-1941-0012702-1_crop.jpg", "more": ["NYC_D-M-1941-0012702-1.jpg"]},
    bap1962: { year: "1962", title: "Baptism of Paul Anthony La Salle Jr.", kind: "Church register", pub: "Archdiocese of New York baptism register 209-004, p. 71, no. 3693 (probably Our Lady of Angels, Bronx)",
             url: "https://fromthepage.com/archnyarchives/adnybaptism/work-209-004/display/35841648", img: "baptism-1962-lasalle.jpg",
             desc: "Father Paul Anthony La Salle, mother Rosemary Kent, of 2629 Sedgwick Ave. Sponsors Phillip La Salle and Mary La Salle, probably Paul’s parents." },
    nyt1948a: { year: "1948", title: "Yonkers doctor and patrolman: the death of Helen Kent", kind: "Newspaper", pub: "The New York Times, 2 August 1948", url: "https://www.nytimes.com/1948/08/02/archives/doctor-in-slaying-attempts-suicide-patrolman-in-yonkers-admits.html", desc: "Report of Helen Kent’s death at 19 Heights Drive, Yonkers, on 31 July 1948. Text only; the Times archive needs a subscription." },
    nyt1948b: { year: "1948", title: "Dr. Francis E. Kent indicted", kind: "Newspaper", pub: "The New York Times, 21 August 1948", url: "https://www.nytimes.com/1948/08/21/archives/h000idoctor-indicted-in-death-accused-of-killing-wife-in-yonkers.html", desc: "A Westchester County grand jury indicts Dr. Francis E. Kent for first-degree murder in the death of his wife Helen. Text only; the Times archive needs a subscription." },
    wrl4: { year: "1911", title: "Thomas Naughton (34)", kind: "Irish record", pub: "Census of Ireland 1911, Ballynahown, Croom DED, house 1", url: "https://www.census.nationalarchives.ie/pages/1911/Limerick/Croom/Ballynahown/", desc: "Thomas Naughton, 78, widower, old age pensioner, is listed as 'Father to Wife' in Michael Roche's house, Ballynahown, Croom, 1911", img: "1911_Ballynahown_h1_Roche_Naughton_FormA_crop.jpg", more: ["1911_Ballynahown_h1_Roche_Naughton_FormA.jpg"] },
    wrl5: { year: "1863", title: "Thomas Naughton (34) & Margaret Hanley (35)", kind: "Irish record", pub: "Irish Catholic Parish Registers index (Adare RC)", url: "https://www.familysearch.org/ark:/61903/1:1:6GJ9-HT81", desc: "Catholic baptism of their daughter Ellen at Adare, 27 Dec 1863: parents Thomas Naughton and Margaret Hanley" },
    wrl7: { year: "1901", title: "Patrick Roche (32)", kind: "Irish record", pub: "Census of Ireland 1901, Cloongownagh (Croom DED), house 6", url: "https://www.census.nationalarchives.ie/pages/1901/Limerick/", desc: "1901: Pat Roche 47, widower, shepherd, reads and writes, Cloongownagh house 6, with Thomas 21 shepherd, Annie 19 cook, Pat 18 shepherd, David 15 coachman", img: "1901_Cloongownagh_h6_PatRoche_FormA_crop.jpg", more: ["1901_Cloongownagh_h6_PatRoche_FormA.jpg"] },
    wrl8: { year: "1911", title: "Patrick Roche (32)", kind: "Irish record", pub: "Census of Ireland 1911, Cloongownagh, house 2", url: "https://www.census.nationalarchives.ie/pages/1911/Limerick/", desc: "1911: Patrick Roche 67, widower, shepherd, Cloongownagh house 2, with son Patrick 27, daughter Annie Hayes 29, son-in-law Micheal Hayes 28 (farmer's son), grandsons Willie 2 and Patrick 0", img: "1911_Cloongownagh_h2_PatrickRoche_FormA_crop.jpg", more: ["1911_Cloongownagh_h2_PatrickRoche_FormA.jpg"] },
    wrl9: { year: "1914", title: "Patrick Roche (32)", kind: "Irish record", pub: "Ireland Civil Registration Indexes (deaths)", url: "https://www.familysearch.org/ark:/61903/1:1:FRV2-N2G", desc: "Death of Patrick Roche, Croom registration district, Jan–Mar 1914, aged 64 — the best fit for the shepherd" },
    wrl10: { year: "", title: "Patrick Roche (32) baptism, option A", kind: "Irish record", pub: "Irish Catholic Parish Registers index (Croom)", url: "https://www.familysearch.org/ark:/61903/1:1:6BVK-324D", desc: "Croom RC: Patrick son of Michael Roche and Bridget Purcell, bapt. 23 Mar 1843" },
    wrl11: { year: "1852", title: "Patrick Roche (32) baptism, option B", kind: "Irish record", pub: "Irish Catholic Parish Registers index (Croom); duplicate XMN5-48L5 dated 1854", url: "https://www.familysearch.org/ark:/61903/1:1:XM9F-XCZ5", desc: "Croom RC: Patrick son of Michael Roche and Ellen (O')Flaherty, bapt. 4 May 1852 (indexed again as 4 May 1854)" },
    wrl12: { img: "griffiths_croom_skagh_p172049.jpg", year: "1851", title: "Michael Roche (64?)", kind: "Irish record", pub: "Griffith's Primary Valuation, Croom parish, Barony of Coshma, printed 1851, p.48", url: "https://griffiths.librariesireland.ie/page/172049", desc: "Griffith's 1851: Michael Roche held two houses on Main Street, Town of Croom (Skagh): lot 68 from John Dwyer (house, offices, yard, buildings £4 15s) and lot 69 from the Earl of Dunraven (house, office, yard, c.£2 5s); also 2a 0r 8p of land in Tooreen with Ellen Benson (lessor Miss Elizabeth Harding, £0 16s)" },
    wrl16: { img: "griffiths_adare_p166011.jpg", year: "1850", title: "Hanly family at Ballylongford, Adare (possible family of Margaret Hanly, 35)", kind: "Irish record", pub: "Griffith's Primary Valuation, Adare parish, Barony of Kenry, printed 1850", url: "https://griffiths.librariesireland.ie/page/166011?record=800333", desc: "Griffith's 1850, Ballylongford, Adare parish (Fosbery estate): James Hanly, Catherine Hanly and John Hanly each held a house and land, sharing 10a 1r 5p from Geo. Fosbery Esq. (each £5 4s land + £0 11s buildings = £5 15s)" },
    wq1: { img: "1747-langevin-viger-marriage-left.png", year: "1747", title: "Michel Langevin marries at Montréal, 1747", kind: "Quebec / French record", pub: "Quebec Catholic Parish Registers, Montréal Notre-Dame BMS 1730–1751, image 587 (index X4Q7-4G7Y); image read by me, crops in raw/", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-899Q-ZG4Z", desc: "At his 2nd marriage (24 Oct 1747, Notre-Dame de Montréal, to Thérèse Viger) Michel Langevin, 54, widower of Marguerite Guertin, is named son of the late Michel Langevin and the late Marguerite Sanson, 'de la paroisse de St Sulpice'." },
    wq2: { year: "1747", title: "Michel Langevin", kind: "Quebec / French record", pub: "Same act", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-899Q-ZG4Z", desc: "Witnesses 1747: Antoine Le Noir, 'gendre de l'époux' (husband of Marguerite Langevin, m. 1736); Jacques Viger, bride's brother; Pierre Le Comte; Jean-Baptiste Prévost. Michel signed ('michl langevin'); priest Déat, Sulpician." },
    wq3: { img: "1747-langevin-viger-sanson-detail.png", year: "1693", title: "Michel Langevin’s birth and parents, from his 1747 marriage act", kind: "Quebec / French record", pub: "1747 act; Tanguay vol. 5 LANGEVIN; FamilySearch Find a Grave index 6Z5T-PVK7", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-899Q-ZG4Z", desc: "Born c.1693 (age 54 in Oct 1747; Tanguay vol. 5 also gives b. 1693); died 1 Sep 1757, buried Montréal." },
    wq4: { year: "1714", title: "Michel Langevin × Marguerite Guertin", kind: "Quebec / French record", pub: "FamilySearch index X4QQ-7ZSK; Tanguay vol. 5", url: "https://www.familysearch.org/ark:/61903/1:1:X4QQ-7ZSK", desc: "Marriage indexed 20 Mar 1714 at Contrecoeur (no parents in index); Tanguay gives 23 Apr 1714 at Verchères. Contrecoeur register images for 1714 (3:1:3QS7-899Q-9BTQ, pp.134–135) show only baptisms; the marriage act was not found on film." },
    wq5: { year: "1719", title: "Michel Langevin", kind: "Quebec / French record", pub: "1747 act; FO search", url: "https://www.familysearch.org/ark:/61903/3:1:3QS7-899Q-ZG4Z", desc: "'Paroisse de St Sulpice' in a Montréal Sulpician act with no diocese named most likely means the Quebec parish of Saint-Sulpice (the family baptised children there c.1719), not Saint-Sulpice of Paris as trees say. No Fichier Origine entry for Langevin/Hélie/Sanson." },
    wq6: { year: "1831", title: "Charlotte Adam", kind: "Quebec / French record", pub: "Quebec burials index F2P8-5GW", url: "https://www.familysearch.org/ark:/61903/1:1:F2P8-5GW", desc: "Buried 15 Aug 1831 at Verchères aged 75 → born c.1755–56." },
    wq7: { year: "1754", title: "Ignace Adam × Ursule Lefebvre", kind: "Quebec / French record", pub: "Tanguay vol. 2, ADAM", url: "https://archive.org/details/dictionnairegn02tang", desc: "Tanguay: Ignace Adam [René II], 2nd marriage 4 Nov 1754 Beaumont to Ursule Lefebvre (Boulanger), widow of Antoine Dutil; twins Joseph and Marie b. 15 Aug 1755. Ignace buried 31 Dec 1759." },
    wq8: { year: "1790", title: "Ursule Lefebvre-Boulanger", kind: "Quebec / French record", pub: "Quebec burials index X4QS-45H7; X4Q7-BJWS", url: "https://www.familysearch.org/ark:/61903/1:1:X4QS-45H7", desc: "Ursule Boulanger, wife of Ignace Adam, daughter of Claude Boulanger and Marie Gautron, buried 16 Mar 1790 at Saint-Denis-sur-Richelieu (near Verchères); her Dutil daughter Marie-Anne (wife of Michel Garand) was buried there 1812." },
    wq9: { year: "1742", title: "Rival Charlotte Adams", kind: "Quebec / French record", pub: "Quebec marriage/baptism indexes F2KG-ZJC, X4QM-7CZW", url: "https://www.familysearch.org/ark:/61903/1:1:F2KG-ZJC", desc: "Excluded: Charlotte (Longueuil 1742, Antoine Adam × Charlotte Bouteiller) died 1742; Charlotte (Longueuil 1754, same parents) married Benjamin Desautels 15 Jul 1793 at Longueuil while ours was still Chagnon's wife; Charlotte bapt. 31 Jan 1764 St-Charles (Pierre Adam × Véronique Charron) too young." },
    wq10: { year: "1779", title: "Antoine Chagnon × Charlotte Adam", kind: "Quebec / French record", pub: "Quebec parish indexes (Verchères)", url: "https://www.familysearch.org/ark:/61903/1:1:F2K6-GVR", desc: "Children bapt. Verchères: Marie-Françoise 2 May 1779; Marie-Amable 18 Feb 1781 (m. Joachim Cabana); Marie-Judith 15 Aug 1783 (m. François Duhamel); Marie-Joseph 19 Aug 1785; Josephte (m. Louis Duhamel); Marie bur. 14 Jul 1790; Charlotte (197) m. 24 Nov 1794 Verchères. Antoine buried 11 Nov 1809 Verchères." },
    wq11: { year: "1665", title: "Isaac Pasquier dit Lavallée", kind: "Quebec / French record", pub: "Bouchard/SFRSC Carignan-Salières list; tfcg.ca Pasquier–Meunier biography (cites Gagné, From Soldiers to Settlers vol. 2; PRDH union 3173)", url: "https://dn721206.ca.archive.org/0/items/history-and-genealogy-of-li-exovedes-du-branche-sud/List%20-%20Carignan-Sali%C3%A8res%20Extended.pdf", desc: "Carignan-Salières soldier, La Motte company; arrived Québec 18 Aug 1665 on L'Aigle d'Or; on 1668 roll of soldiers who settled; concession on Île d'Orléans from Mgr de Laval 10 Mar 1670; marriage contract 13 Apr 1670 (notary Paul Vachon), marriage 30 Jun 1670 Château-Richer to Élisabeth Meunier; buried 18 Jun 1702 St-Laurent I.O. No French baptism found; FO has no fiche." },
    wq12: { year: "1633", title: "Jean Beaune dit Lafranchise", kind: "Quebec / French record", pub: "Bouchard/SFRSC list; Tanguay vol. 1 BEAUNE", url: "https://dn721206.ca.archive.org/0/items/history-and-genealogy-of-li-exovedes-du-branche-sud/List%20-%20Carignan-Sali%C3%A8res%20Extended.pdf", desc: "Listed as Carignan-Salières soldier, La Varenne company. Tanguay: b. 1633, son of Gilbert and Jeanne Duron, of St-Claude de Bellenaves, diocese of Bourges; buried 25 Jan 1687 Lachine." },
    wq13: { year: "1665", title: "François Chagnon dit Larose", kind: "Quebec / French record", pub: "Fichier Origine 240770; Bouchard/SFRSC list", url: "https://www.fichierorigine.com/fr/repertoire/chagnon/-larose", desc: "Carignan-Salières soldier, La Fredière company (arr. 1665). FO: bapt. 8 Jul 1640 La Haye-Descartes (St-Georges), son of Pierre Chagnon and Louise Aubry (named Louise Fauvreau in 1669); brother Pierre bapt. 3 May 1638; father remarried 2 Jul 1645 Claude Bouchet." },
    wq14: { year: "1642", title: "André Jarret de Beauregard", kind: "Quebec / French record", pub: "Fichier Origine 242140", url: "https://www.fichierorigine.com/fr/repertoire/jarret/-beauregard", desc: "FO: bapt. 9 Aug 1642 Salagnon (St-Ferréol), Isère, son of Jean Jarret and Pernette Sermet; lieutenant, Carignan-Salières, Contrecoeur company ('contestable' per FO); half-brother of François Jarret de Verchères (mother Claude de Pécaudy), pioneer; brother Jacques bapt. 1646; sister Étiennette m. 1678 Antoine Martin/Dagand; mother buried aged 60 on 2 Nov 1675 at Vignieu; died at Verchères shortly before 13 Apr 1692." },
    wq15: { year: "1672", title: "Jarret de Verchères link", kind: "Quebec / French record", pub: "Dictionary of Canadian Biography (Pierre Jarret de Verchères entry); McCord Museum concession 1672", url: "https://www.biographi.ca/en/bio/jarret_de_vercheres_pierre_2E.html", desc: "DCB: François Jarret de Verchères, son of Jean Jarret and Claudine Pécaudy of Saint-Chef, came as ensign in the company of his uncle Antoine Pécaudy de Contrecoeur; granted the seigneury of Verchères 29 Oct 1672 by Talon; Frontenac sought letters of nobility for him (apparently never obtained). Madeleine de Verchères (heroine of 1692) was his daughter → our André was her half-uncle; JohnPaul descends from André, not from the seigneur." },
    wq16: { year: "1664", title: "Marguerite Antheaume", kind: "Quebec / French record", pub: "Fichier Origine 340002 (ref. FPMCP p.15-16)", url: "https://www.fichierorigine.com/fr/repertoire/antiome/-antheaume", desc: "FO 340002: Paris tutelle 7 Jul 1664 (notary Antoine Ferrand) for Marie (8) and Marguerite (4), daughters of the late Michel Antheaume, exempt de la maréchaussée de France, and Marie Dubois; uncles Antoine, Nicolas, Étienne (and Pierre, deceased); aunt Claude Dubois. Father's métier 'Bourgeois'. Mother's will 1 Apr 1709, rue du Four, St-Sulpice Paris. Marguerite m. (1) 12 Jan 1676 Montréal André Jarret (contract Basset), (2) contract 13 Apr 1692 Pierre Fontaine dit Bienvenue; d. 4 Oct 1699 Varennes; arrived 1675." },
    wq17: { year: "1663", title: "Catherine Pillard", kind: "Quebec / French record", pub: "Fichier Origine 243300", url: "https://www.fichierorigine.com/fr/repertoire/pillat/-pillard", desc: "FO 243300: Fille du roi 1663, born La Rochelle (Notre-Dame-de-Cougnes); parents Pierre Pilliat and Marguerite Moulinet (1665); sisters Marie bapt. 1628 & 1630 Aigrefeuille-d'Aunis; brothers Pierre bapt. 1635, Jean bapt. 1641 La Rochelle (Ste-Marguerite)." },
    wq18: { year: "1635", title: "Pierre Charron", kind: "Quebec / French record", pub: "Fichier Origine 240824 (contract 9 Apr 1661, greffe Chalemot, Meaux)", url: "https://www.fichierorigine.com/fr/repertoire/charron-1", desc: "FO 240824: born 21 Oct, bapt. 28 Oct 1635 at the Protestant temple of Meaux; son of Pierre Charron, maître mégissier, and Judith Martin; engagé 1662; m. 19 Oct 1665 Montréal Catherine Pillard (fille du roi); d. 25 Dec 1700 Montréal." },
    wq19: { year: "1641", title: "Jean Gautier", kind: "Quebec / French record", pub: "Fichier Origine 270047 (Fonds Archange Godbout)", url: "https://www.fichierorigine.com/fr/repertoire/gaultier/-gautier", desc: "FO 270047: from Meschers-sur-Gironde (St-Saturnin); parents Gabriel Gautier and Jeanne Chardavoine (marriage contract 28 Jul 1641; Protestant in 1641); paternal grandparents Jean Gautier & Jeanne Charbonneau; maternal grandparents Isaac Chardavoine & Marthe Bernard; domestique engagé 1665; d. 10 Jan 1717 Montréal." },
    wq20: { year: "1628", title: "Jean Lemelin", kind: "Quebec / French record", pub: "Fichier Origine 23007", url: "https://www.fichierorigine.com/fr/repertoire/lemelin/-tourangeau", desc: "FO 23007: of Chartres; maître menuisier et sculpteur; son of Noël Lemelin, maître chirurgien, and Françoise Melaine; sister Françoise bapt. 23 Dec 1628 Orléans (St-Paterne); brothers André bapt. 1 Nov 1632 and Nicolas 24 Jan 1634 at Tours (St-Pierre-le-Puellier); d. 12 Mar 1717 St-Laurent I.O." },
    wq21: { year: "1619", title: "Abraham Martin dit l'Écossais", kind: "Quebec / French record", pub: "Fichier Origine 290146; DCB vol. 1 p.506-507", url: "https://www.fichierorigine.com/fr/repertoire/martin/-lecossais", desc: "FO 290146: of Dieppe (lived rue d'Écosse, hence the nickname); maître pilote de rivières; arrived 1619; sons Jean bapt. 23 Sep 1616 and Pierre 1 Aug 1630 at Dieppe (St-Jacques); returned to France 1629 after the Kirke capture, back 1632; 'pilote royal en ce pays' (27 Dec 1647, greffe LeCoustre); d. 8 Sep 1664 Québec. The Plains of Abraham are named after him." },
    wq22: { year: "1670", title: "Marie Grandin", kind: "Quebec / French record", pub: "tfcg.ca Baudet–Grandin (cites Gagné, King's Daughters vol.1 p.278; PRDH 3946/3341; BAnQ P351,S9,P3)", url: "https://www.tfcg.ca/baudet-grandin-en", desc: "Fille du roi: arrived Québec 31 Jul 1670 on La Nouvelle-France, dowry/trunk worth 300 livres; contract 7 Sep 1670 (Becquet), married 23 Sep 1670 Notre-Dame de Québec to Jean Baudet; d. 14 Jul 1715 Hôtel-Dieu de Québec. Jean Baudet arrived 25 May 1664 on Le Noir de Hollande; domestique of Nicolas Gaudry 1666; concession 2 Mar 1680 in Lotbinière seigneurie (10×30 arpents)." },
    wq23: { year: "1670", title: "Jeanne-Marguerite Boucault", kind: "Quebec / French record", pub: "Tanguay vol.1 COLOMBE; family trees citing Landry's FdR list", url: "https://archive.org/details/dictionnaireg01tang", desc: "Listed among the 1670 Filles du roi; m. Louis Colombe Sept 1670 (contract 7 Sep 1670). Tanguay's 'b 1661' cannot be right for a 1670 bride; c.1651 is the likely year." },
    wq24: { year: "1670", title: "Madeleine Chrétien", kind: "Quebec / French record", pub: "Family blog/trees", url: "https://maureenchicoine.blogspot.com/2013/05/founding-mothers-la-fille-du-roi.html", desc: "Listed as a 1670 Fille du roi; m. 20 Oct 1670 Montréal Pierre Chicoine. Parents given variously (Toussaint Chrétien × Françoise Bertaut in one tree). FO has no fiche for her." },
    wq25: { year: "1609", title: "Antoine Brassard × Françoise Méry", kind: "Quebec / French record", pub: "Tanguay vol. 1 BROSSARD/BRASSARD", url: "https://archive.org/details/dictionnaireg01tang", desc: "Tanguay: Antoine Brassard, maçon, b. c.1609; Françoise Méry b. c.1621, buried 11 Jul 1671 Québec; children incl. Marguerite b. 23 Jan 1645 Québec, m. 4 Mar 1658 Jean Lemelin (=3143). No origin in Tanguay or FO; Sulte says Normandy, trees say Françoise of Mortagne-au-Perche (possible only). 1666 census: Antoine 57 mason, Françoise 45." },
    wq26: { year: "1641", title: "Tanguay-only immigrants", kind: "Quebec / French record", pub: "Tanguay vol. 1; Fichier Origine search; FamilySearch France indexes", url: "https://archive.org/details/dictionnaireg01tang", desc: "Tanguay vol. 1 gives parents/places: Louis Colombe b.1641, son of Jacques and Boëmie Drieu, Neubourg, diocese of Évreux; Jean Baudet b.1650, son of Sébastien and Marie Baudonnier, Blanzay, diocese of Poitiers; Nicolas Bachand dit Vertefeuille, son of Nicolas and Marie Pineau, St-Cloud, diocese of Paris; Pierre Gipoulon b.1659, son of Jean and Catherine Lanlué, 'Lorinque', diocese of Agen; Jacques Desmarets of St-Sauveur, Paris (son Paul b. 1656 in France). FO, FamilySearch French indexes searched: no matching baptisms." },
    wq27: { year: "1646", title: "Jacques Lussier × Catherine Clérice", kind: "Quebec / French record", pub: "tfcg.ca Lussier–Clérice (notarial sources); FO 250033", url: "https://www.tfcg.ca/jacqueslussier-and-catherineclerice", desc: "Jacques Lussier (b. c.1646, St-Eustache Paris, son of Jacques and Marguerite Darmine): capitaine de milice of the côte du Cap de Varennes; habitant of Boucherville 1669; 1689 bought a habitation in Varennes from seigneur René Gaultier de Varennes; 1712 concession in Verchères; buried 12 Jun 1713 Sorel. Catherine Clérice (St-Sulpice Paris; Pierre Clérice × Marie Lefebvre) fille du roi 1671, dowry 200 livres + King's gift 50; contract 11 Oct 1671 (Becquet), m. 12 Oct 1671 Québec; neither signed; d. 1 Mar 1715 Varennes." },
    wkg01: { year: "1880", title: "Ellen Grady in her brother Morris Powers’s house, Canton", kind: "Census", pub: "US Census 1880, Canton, St. Lawrence Co.", url: "https://www.familysearch.org/ark:/61903/1:1:MZFN-C2Z", desc: "Morris Powers, widower farmer; sisters “Ellen Grada”, 56, widow, and Nora Marona, 75, widow.", img: "1880-census-Canton-ED199-p8-Powers-Grada-crop.jpg", more: ["1880-census-Canton-ED199-p8-Powers-Grada-full.jpg"] },
    wkg02: { year: "1880", title: "The Keefe household at Potsdam", kind: "Census", pub: "US Census 1880, Potsdam", url: "https://www.familysearch.org/ark:/61903/1:1:MZFV-5HC", desc: "Andrew and Mary Keefe with their son Edward, 21, stonecutter, born Massachusetts.", img: "1880-census-Potsdam-ED244-p4-Keef-crop.jpg", more: ["1880-census-Potsdam-ED244-p4-Keef-full.jpg"] },
    wkg03: { year: "1855", title: "Andrew Keefe at Ipswich", kind: "Census", pub: "Massachusetts State Census 1855", url: "https://www.familysearch.org/ark:/61903/1:1:MQ4T-NRH", desc: "Andrew Keefe, 16, in the Kinsman household, Ipswich." },
    wkg08: { year: "1902", title: "Powers and Grady deeds", kind: "Land record", pub: "New York Land Records (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:6ZWC-4GRZ", desc: "Deeds between Morris Powers, Ellen Grady, Patrick Powers and Michael Grady, 1902–07." },
    wkg11: { year: "1901", title: "Edward M. Keefe’s gravestone", kind: "Gravestone", pub: "Find a Grave 100984803", url: "https://www.findagrave.com/memorial/100984803", desc: "“Edward M. Keefe 1858–1901”, lot 50F." },
    wb1: { year: "1901", title: "Begley household, Cregganbane Glebe", kind: "Census", pub: "Census of Ireland 1901 and 1911", url: "https://api-census.nationalarchives.ie/census/query?census_year=1901&county=Armagh&surname__icontains=Begley", desc: "John and Margaret Begley with their son Henry.", img: "1901_CregganBaneGlebe_h26_JohnBegley_FormA_crop.jpg", more: ["1901_CregganBaneGlebe_h26_JohnBegley_FormA.jpg", "1911_CregganBaneGlebe_h25_MargaretBegley_FormA_crop.jpg", "1911_CregganBaneGlebe_h25_MargaretBegley_FormA.jpg"] },
    wb3: { img: "PRONI_VAL12B-12-3A_img81_CregganBaneGlebe_lots11-18_1864-76.jpg", year: "1864", title: "Lot 18, Creggan Bane Glebe", kind: "Land record", pub: "PRONI valuation revision book VAL/12/B/12/3A", url: "https://apps.proni.gov.uk/DCAL_PRONI_Val12b/", desc: "John Begley, lot 18, 6a 3r 25p, £3 15s, lessor Rev. William Barlow, then the Church Temporalities Commissioners." },
    wb4: { img: "PRONI_VAL12B-12-3B_img109_CregganBaneGlebe_lots15-20_1876-87.jpg", year: "1880", title: "The Begley farm bought “In fee”", kind: "Land record", pub: "PRONI valuation revision book VAL/12/B/12/3B", url: "https://apps.proni.gov.uk/DCAL_PRONI_Val12b/", desc: "Lot 16 added 1879, lot 20B 1880; lots 16 and 18 combined and marked In fee c.1880–81." },
    wb5: { year: "1908", title: "John Begley’s death", kind: "Civil register index", pub: "Ireland Civil Registration Indexes (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:FRJS-CMQ", desc: "John Begley, Castleblayney district, Jul–Sep 1908, aged about 68." },
    wb6: { year: "1828", title: "John Begley Sr. and Bridget Leenechan", kind: "Church register index", pub: "Ireland, Catholic Parish Registers (Upper Creggan)", url: "https://www.familysearch.org/ark:/61903/1:1:6NSF-N2JS", desc: "Married 5 Feb 1828, Upper Creggan." },
    wb7: { year: "1812", title: "Children of Terence Begley and Rose Waters", kind: "Church register index", pub: "Ireland, Catholic Parish Registers (Upper Creggan)", url: "https://www.familysearch.org/ark:/61903/1:1:6N8T-4JV6", desc: "Baptisms of Patrick 1812, Mary 1814, Bridget 1817, Catherine 1819, Margaret 1821." },
    wb9: { year: "1935", title: "Catherine McArdle’s will", kind: "Government record", pub: "PRONI Will Calendars", url: "https://apps.proni.gov.uk/WillsCalendar_IE/WillsSearch.aspx", desc: "Catherine McArdle of Cregganbane, spinster, d. 5 Nov 1935; probate to Harry Begley, farmer." },
    wb10: { year: "1827", title: "Francis Rice’s baptism", kind: "Church register index", pub: "Ireland, Catholic Parish Registers (Upper Creggan)", url: "https://www.familysearch.org/ark:/61903/1:1:6NZH-V25V", desc: "Francis, son of Joseph Rice and Bridget McCann, 14 Sep 1827." },
    wb12: { year: "1881", title: "Bernard Quinn Sr.", kind: "Government record", pub: "PRONI Will Calendars; Lower Creggan registers", url: "https://apps.proni.gov.uk/WillsCalendar_IE/WillsSearch.aspx", desc: "Bernard Quinn of Cullyhanna Little d. 7 Jun 1881; administration to his brother Peter." },
    wb13: { year: "1920", title: "Ellen Quinn’s death; an Ellin Smith baptism", kind: "Civil register index", pub: "Ireland Civil Registration Indexes; Lower Creggan registers", url: "https://www.familysearch.org/ark:/61903/1:1:FRLN-NZH", desc: "Ellen Quinn, Castleblayney, Apr–Jun 1920, aged about 74; Ellin Smith baptised 1847, John Smith and Rose Quinn." },
    wl1: { img: "George_Lonzo_1866_FrenchCatholicRutland_card.png", year: "1866", title: "George’s baptism in the French church, Rutland", kind: "Church record", pub: "Vermont Vital Records (card copied from the French Catholic Church, Rutland)", url: "https://familysearch.org/ark:/61903/1:1:XFKM-RYP", desc: "“George Lonzo”, born 11 Feb 1866, father “Flavin Lonzo”, mother Maria “Goeslin” of Pittsford." },
    wl3: { year: "1841", title: "Flavien Loiselle baptised at Saint-Hyacinthe", kind: "Church register index", pub: "Quebec Parish Registers (index)", url: "https://familysearch.org/ark:/61903/1:1:X4Q7-J121", desc: "Son of Laurent-Justinien Loiselle and Marguerite Rémy dit Bellefleur. A possible match for Philip only." },
    wl5: { year: "1862", title: "The Gosselin sisters in Rutland records", kind: "Civil register", pub: "Vermont Vital Records (several cards)", url: "https://familysearch.org/ark:/61903/1:1:XFJ2-JXX", desc: "Maria, Rosalie (“Larose Goeslin”) and Elizabeth (“Libbu Goeslin”) recorded as Gosselins; Harriet’s death names “Sophia Langsway”." },
    kgv1: { img: "Griffiths_KnocknagashelWest_p124104_crop.jpg", more: ["Griffiths_KnocknagashelWest_p124104.jpg"], year: "1853", title: "Joseph Connell’s holdings, Knocknagashel", kind: "Land record", pub: "Griffith’s Valuation, Co. Kerry (printed page)", url: "https://griffiths.librariesireland.ie/page/124104?record=612711", desc: "Knocknagashel West lots 17 and 18 and East lot 6, immediate lessor Lady Anne Headley." },
    kgv2: { img: "gv_124105.jpg", year: "1853", title: "Johanna Long’s holdings, Knocknagashel West", kind: "Land record", pub: "Griffith’s Valuation, Co. Kerry, page 93", url: "https://griffiths.librariesireland.ie/page/124105?record=612771", desc: "Lots 45 and 46, about 61 acres, valued £12 18s; sub-tenants Bresnahan, Tobin and Elizabeth Long." },
    kdJulia: { year: "1924", title: "Julia Connor’s death", kind: "Civil register index", pub: "Ireland Civil Registration Indexes (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:FTN5-DWR", desc: "Julia Connor, Tralee district, Jan–Mar 1924, aged 84." },
    wk1: { year: "1865", title: "John Kent Sr. at White Creek (Eagle Bridge)", kind: "Census", pub: "New York State Census 1865, White Creek ED1, Washington Co.", url: "https://www.familysearch.org/ark:/61903/1:1:QVNF-TSN4", desc: "John Kent, laborer, frame house worth $700; Margaret 60, mother of 12 children; Bridget 24. Indexed as “John Keach”.", img: "1865-NYS-census-WhiteCreek-ED1-p19-20-Kent-crop.jpg", more: ["1865-NYS-census-WhiteCreek-ED1-p19-Kent-full.jpg"] },
    wk2: { year: "1865", title: "John Kent Sr.’s grave", kind: "Burial", pub: "Find a Grave 286451082, St Patrick’s Cemetery, Cambridge NY", url: "https://www.findagrave.com/memorial/286451082", desc: "Died 28 Aug 1865, aged 76. Transcription only; no stone photo yet." },
    wk3: { year: "1874", title: "Margaret Kent’s grave", kind: "Burial", pub: "Find a Grave 286451083, St Patrick’s Cemetery, Cambridge NY", url: "https://www.findagrave.com/memorial/286451083", desc: "Died 8 Feb 1874, aged 67, wife of John." },
    wk5: { year: "1855", title: "The Kent household at Schaghticoke", kind: "Census", pub: "New York State Census 1855, Schaghticoke, Rensselaer Co.", url: "https://www.familysearch.org/ark:/61903/1:1:K63Z-778", desc: "Relationship column: John 56 “Father”, Margaret “Wife”, John Jr. 24 “Child”, with Bridget, Patrick and Thomas." },
    wk6: { year: "1880", title: "Mary Kent and her son Patrick at Hoosick Falls", kind: "Census", pub: "US Census 1880 and NYS Census 1875, Hoosick", url: "https://www.familysearch.org/ark:/61903/1:1:MZF8-XNR", desc: "Mary Kent, widow, with her son Patrick.", img: "1880-census-HoosickFalls-ED159-Kent-crop.jpg", more: ["1880-census-HoosickFalls-ED159-Kent-full.jpg"] },
    wp1: { year: "1860", title: "James Purfield’s naturalization", kind: "Government record", pub: "New York County naturalization records, Court of Common Pleas", url: "https://www.familysearch.org/ark:/61903/1:1:QPCS-NND6", desc: "Naturalized 17 Sep 1860; address 27 Cliff St. Probable match.", img: "1860-naturalization-index-card-James-Purfield-NYC.jpg" },
    wp2: { year: "1876", title: "James Purfield’s death", kind: "Civil register index", pub: "New Jersey Deaths and Burials index", url: "https://www.familysearch.org/ark:/61903/1:1:FZXR-X3L", desc: "Died 1 Jun 1876, Jersey City, aged 41." },
    wp4: { img: "1909-04-08_BrooklynEagle_AnnieSmith_will_citation_Purfield_heirs_crop.png", year: "1909", title: "Annie Smith’s will: the Purfield heirs", kind: "Newspaper", pub: "Brooklyn Daily Eagle, 8 Apr 1909", url: "https://fultonhistory.com/Newspapers%207/Brooklyn%20NY%20Daily%20Eagle/Brooklyn%20NY%20Daily%20Eagle%201909%20Grayscale/Brooklyn%20NY%20Daily%20Eagle%201909%20Grayscale%20-%203514.pdf", desc: "Citation in the estate of Annie Smith naming the children of James Purfield and of Michael Purfield as heirs." },
    ng1: { year: "1688", title: "Louis Chagnon", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 2 (CHAGNON)", url: "https://archive.org/details/dictionnairegn02tang", desc: "Louis Chagnon (b. 1688, bur. 30 May 1760 Verchères), husband of Madeleine Foisy, is the son of the immigrant François Chagnon dit Larose and Catherine Charron." },
    ng2: { year: "1694", title: "Marie-Madeleine Foisy", kind: "Quebec / French record", pub: "Quebec, Catholic Parish Registers index (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:X4Q7-LFNF", desc: "Marie-Madeleine Foisy was baptised 28 Mar 1694 at Varennes, daughter of Martin Foisy and Madeleine Baudoin." },
    ng3: { year: "1643", title: "Martin Foisy dit Lafrenière (immigrant)", kind: "Quebec / French record", pub: "Fichier Origine (Fédération québécoise des sociétés de généalogie) no. 290045", url: "https://www.fichierorigine.com/fr/repertoire/foisy/-lafreniere", desc: "Martin Foisy was baptised 29 Dec 1643 at Bossus-lès-Rumigny (St-Martin), Ardennes; arrived 1661; d. Verchères 12 Jan 1729; son of Pierre Foisy and Marguerite Froment." },
    ng4: { year: "1662", title: "Madeleine Baudoin", kind: "Quebec / French record", pub: "Fichier Origine (Fédération québécoise des sociétés de généalogie) nos. 240248 (Baudouin) and 242271 (Landeau, https://www.fichierorigine.com/fr/repertoire/landeau)", url: "https://www.fichierorigine.com/fr/repertoire/baudouin/-baudoin-1", desc: "Madeleine Baudoin (b. 1662) is the daughter of the immigrant Jean Baudouin (bapt. 27 May 1635 Courcival, Sarthe; d. 1662) and Noëlle Landeau (bapt. 2 Nov 1638 Jauzé, Sarthe), who then remarried Louis Tétreau in 1663." },
    ng5: { year: "1690", title: "Joseph(-David) Jarret dit Beauregard", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 4 (JARRET)", url: "https://archive.org/details/dictionnaireg04tang", desc: "Joseph Jarret (b. 1690, bur. 17 Dec 1759 Verchères) is the son of André Jarret de Beauregard; his first wife Jeanne Joachim died in 1724 and he remarried Charlotte Pinaud on 21 Nov 1725. The \"death c.1724\" in the tree belongs to his first wife." },
    ng6: { year: "1725", title: "Joseph Jarret and Charlotte Pinot", kind: "Quebec / French record", pub: "Quebec, Catholic Parish Registers index (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:X4QW-F5DP", desc: "Joseph Jared married Marie-Charlotte Pinault at Boucherville (Ste-Famille) on 21 Nov 1725." },
    ng7: { year: "1703", title: "Charlotte Pinot dit Laperle", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 6 (PINEAU, Michel [Pierre I] and Simone Baudet [Jean I])", url: "https://archive.org/details/dictionnaireg06tang", desc: "Charlotte Pinot was born 10 Oct 1703, daughter of Michel Pineau (son of Pierre I) and Simone Baudet (daughter of Jean I)." },
    ng8: { year: "1625", title: "Pierre Pinot dit Laperle (immigrant) and Anne Boyer", kind: "Quebec / French record", pub: "Fichier Origine (Fédération québécoise des sociétés de généalogie) nos. 243309 and 240573 (https://www.fichierorigine.com/fr/repertoire/boyer/-bouyer)", url: "https://www.fichierorigine.com/fr/repertoire/pineau/-pinot/-laperle", desc: "Pierre Pineau/Pinot dit Laperle was baptised 20 Nov 1625 at Le Mans (St-Ouen-des-Fossés), Sarthe, son of Pascal Pinot and Jeanne Marteau; he married Anne Boyer (bapt. 2 Dec 1632 La Rochelle, N-D-de-Cougnes, daughter of Pierre Bouyer and Catherine Vinet) at Trois-Rivières 14 May 1658." },
    ng9: { year: "1673", title: "Simone Baudet", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 (BAUDET)", url: "https://archive.org/details/dictionnaireg01tang", desc: "Simone-Anne Baudet (b. 27 Dec 1673) is the daughter of Jean Baudet (b. 1650, son of Sébastien and Marie Baudonnier, of \"Blanzais\", diocese of Poitiers) and Marie Grandin (daughter of Michel and Marie Lejeune, diocese of Orléans); she m. 4 Jul 1689 Michel Pinot at Cap-Santé." },
    ng10: { year: "1693", title: "Michel Langevin", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 5 (LANGEVIN)", url: "https://archive.org/details/dictionnaireg05tang", desc: "Michel Langevin (b. 1693) is the son of Michel Langevin and Marguerite Hélie; he married Marguerite Guertin in 1714 and, secondly, Thérèse Viger at Montréal on 24 Oct 1747." },
    ng11: { year: "1692", title: "Marguerite Guertin", kind: "Quebec / French record", pub: "Quebec, Catholic Parish Registers index (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:X4QW-FK79", desc: "Marguerite Guertin was baptised 15 Sep 1692 at Notre-Dame de Montréal, daughter of Louis Guertin and Madeleine Chicoine." },
    ng12: { year: "1668", title: "Louis Guertin (Jr)", kind: "Quebec / French record", pub: "Quebec, Catholic Parish Registers index (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:X4Q3-1CRD", desc: "Louis Guertin, husband of Madeleine Chicoine, was baptised 3 Jan 1668 at Montréal, son of Louis Guertin and Élisabeth Camus." },
    ng13: { year: "1625", title: "Louis Guertin dit Le Sabotier (immigrant)", kind: "Quebec / French record", pub: "Fichier Origine (Fédération québécoise des sociétés de généalogie) no. 241940", url: "https://www.fichierorigine.com/fr/repertoire/guertin/-gueretin/-le-sabotier", desc: "Louis Guertin was baptised 28 Jun 1625 at Daumeray (St-Martin), Maine-et-Loire (Anjou), son of Louis Gueretin and Georgine Leduc; recruited at La Flèche 24 Apr 1653 (Montréal recruit of 1653); m. Élisabeth Camus at Montréal 1659; d. Pointe-aux-Trembles 8 Dec 1687." },
    ng14: { year: "1659", title: "Élisabeth Camus", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 pp. 288-289 (GUERTIN)", url: "https://archive.org/details/dictionnaireg01tang", desc: "Élisabeth Le Camus, wife of Louis Guertin (m. 26 Jan 1659 Montréal), was the daughter of Pierre Le Camus, physician, and Jeanne Charles, of Paris." },
    ng15: { year: "1690", title: "Madeleine Guertin (wife of Jean Charron)", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 3 (CHARON); baptism FS X43R-V555", url: "https://archive.org/details/dictionnaireg03tang", desc: "Marie-Madeleine Guertin, bapt. 1 Dec 1690 Montréal (daughter of Louis Guertin and Madeleine Chicoine), married Jean Charron (b. 1684, son of Pierre Charron I and Catherine Pillard). She is Marguerite Guertin's sister, so Louis Guertin and Madeleine Chicoine are ancestors twice (3170/3171 and 3190/3191)." },
    ng16: { year: "1796", title: "Marie-Angélique Charron", kind: "Quebec / French record", pub: "Canada, Deaths and Burials (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:F2PQ-XQD", desc: "Marie-Angélique Charron (bur. 22 Jan 1796 Verchères, aged c.68, so b. c.1728) is probably a daughter of Jean Charron and Madeleine Guertin, whose other children were baptised at Saint-Sulpice 1716-1729." },
    ng17: { year: "1736", title: "Marie-Françoise Paquet dit Lavallée", kind: "Quebec / French record", pub: "Canada, Quebec, Births and Baptisms (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:F24J-J31", desc: "Marie-Françoise Paquet was baptised 3 Jun 1736 at Verchères, daughter of Charles Paquet or Lavallée and Charlotte Allaire." },
    ng18: { year: "1704", title: "Charles Paquet (III) and Charles Paquet (II)", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 6 (PAQUET)", url: "https://archive.org/details/dictionnaireg06tang", desc: "Charles Paquet (b. 1704) married Marie-Charlotte Allaire (daughter of François II) at Beaumont 29 Oct 1725; he was the son of Charles Paquet II (b. 25 Mar 1673 Ste-Famille IO, d. 13 Oct 1745 Québec) and Jeanne Colombe (b. 1677, daughter of Louis I)." },
    ng19: { year: "1670", title: "Isaac Pasquier dit Lavallée (immigrant)", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 pp. 465-466 (PASQUIER)", url: "https://archive.org/details/dictionnaireg01tang", desc: "The Paquet immigrant was Isaac Pasquier dit Lavallée, son of Mathurin Pasquier and Marie Frémillon, of St-Jean de Montaigu (Vendée); he married Élisabeth Meusnier (daughter of Mathurin I) at Château-Richer 30 Jun 1670 and was buried 18 Jun 1702 at St-Laurent IO." },
    ng20: { year: "1656", title: "Élisabeth Meusnier and her parents Mathurin Meunier (Lemonnier) and Françoise Fafard (immi", kind: "Quebec / French record", pub: "Fichier Origine (Fédération québécoise des sociétés de généalogie) nos. 242904 and 400064 (https://www.fichierorigine.com/fr/repertoire/fafard-1); Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 (MEUNIER)", url: "https://www.fichierorigine.com/fr/repertoire/meunier/-lemonnier", desc: "Élisabeth Meusnier (b. 17 Feb 1656) was the daughter of Mathurin Meunier/Le Monnier (bapt. 22 Apr 1619 Clermont-Créans (St-Lambert), Sarthe; son of René Lemonnier and Marie Leroux; engagé 1644) and Françoise Fafard (of Argences, Calvados; daughter of Jean Fafard and Élisabeth Thibout), m. 3 Nov 1647 Montréal." },
    ng21: { year: "1677", title: "Jeanne Colombe and her parents Louis Colombe and Jeanne-Marguerite Boucault", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 (COLOMBE)", url: "https://archive.org/details/dictionnaireg01tang", desc: "Jeanne Colombe (b. 19 Apr 1677, m. 1695 Charles Paquet) was the daughter of Louis Colombe (b. 1641, son of Jacques and Boëmie(?) Drieu, of Neubourg, diocese of Évreux) and Jeanne-Marguerite Boucault (b. 1661, daughter of Nicolas and Marguerite Tibaut, of St-Germain, Paris)." },
    ng22: { year: "1694", title: "Marie-Charlotte Allaire and the Allaire line", kind: "Quebec / French record", pub: "Fichier Origine (Fédération québécoise des sociétés de généalogie) nos. 240028 and 241516 (https://www.fichierorigine.com/fr/repertoire/fievre); Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 2 (ALAIRE); Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 6 (PAQUET)", url: "https://www.fichierorigine.com/fr/repertoire/allaire", desc: "Charlotte Allaire is the daughter of Jean-François Allaire (son of Charles I) and Anne Labbé, m. 3 Nov 1694 St-François IO. Charles Allaire was baptised 2 Aug 1637 at St-Philbert-du-Pont-Charrault (Chantonnay), Vendée (son of Sébastien Allaire and Perrine Fleurisson) and married the fille du roi Catherine Fièvre (bapt. 19 Nov 1646 Niort, St-André; daughter of Fiacre Fieubre and Jacquette Du Solle) at Québec 10 Nov 1663." },
    ng23: { year: "1679", title: "Anne Labbé and Pierre Labbé dit Lacroix (immigrant)", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 (LABBÉ); Fichier Origine (Fédération québécoise des sociétés de généalogie) no. 242205 (https://www.fichierorigine.com/fr/repertoire/labbe/-lacroix)", url: "https://archive.org/details/dictionnaireg01tang", desc: "Anne Labbé (b. 17 Jul 1679 St-François IO, m. 3 Nov 1694 François Dalère, d. 20 Aug 1758 Québec) was the daughter of Pierre Labbé dit Lacroix (bapt. 30 Jun 1643 La Ferté-Bernard (N-D-des-Marais), Sarthe; Carignan soldier; son of François Labbé and Marie Fourré/Forest) and his 2nd wife Marguerite Meusnier (daughter of Mathurin I)." },
    ng24: { year: "1719", title: "Marie-Thérèse Desmarais (Marais)", kind: "Quebec / French record", pub: "Quebec, Catholic Parish Registers index (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:X4QM-24RV", desc: "Marie-Thérèse Marais was baptised 18 Aug 1719 at Saint-Sulpice, daughter of Paul Marais and Marguerite Fontaine." },
    ng25: { year: "1687", title: "Paul Desmarets (II and III) and Jacques Desmarets (immigrant)", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 (DESMARETS); Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 3 (DESMARETS)", url: "https://archive.org/details/dictionnaireg01tang", desc: "Paul Desmarets (b. 1687) was the son of Paul Desmarets II (b. 1656 in France) and Marie Tétreau (daughter of Louis Tétreau I and Noëlle Landeau), m. 14 Oct 1681 Champlain. Paul II was the son of Jacques Desmarets, of St-Sauveur, Paris, and Marie-Marthe Laporte." },
    ng26: { year: "1668", title: "Pierre Fontaine dit Bienvenue (immigrant)", kind: "Quebec / French record", pub: "Fichier Origine (Fédération québécoise des sociétés de généalogie) no. 241534 (citing DGFQ p. 425)", url: "https://www.fichierorigine.com/fr/repertoire/fontaine/-bienvenue", desc: "Marguerite Fontaine's father Pierre Fontaine dit Bienvenue was baptised 26 Feb 1668 at Orléans (N-D-de-Recouvrance), Loiret, son of Jacques Fontaine and Claude Giroux; corporal in the Marine troops, arrived 1692, m. Marguerite Anthiaume (widow of André Jarret) 13 Apr 1692 Verchères, d. Varennes 17 Mar 1738." },
    ng27: { year: "1723", title: "Joachim Tétreau dit Ducharme", kind: "Quebec / French record", pub: "Canada, Marriages, 1661-1949 (FamilySearch); baptism FS X43T-X6FY", url: "https://www.familysearch.org/ark:/61903/1:1:F2KG-QNS", desc: "Joachim Tétreau was baptised 9 Jul 1723 at Contrecoeur, son of Joseph Ducharme/Tétreau and Anne Jaret; his 1744 marriage to Marie-Barbe Truteau names Joseph-Marie Tétreau and Marie-Anne Jaret-Beauregard and Charles Truteau and Marie-Madeleine Loisel." },
    ng28: { year: "1721", title: "Marie-Barbe Trudeau", kind: "Quebec / French record", pub: "Quebec, Catholic Parish Registers index (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:X43T-VHDL", desc: "Marie-Barbe Trudeau was baptised 15 Nov 1721 at Longueuil (St-Antoine-de-Padoue), daughter of Charles Trudeau and Madeleine Loysel." },
    ng29: { year: "1684", title: "Charles Truteau and Étienne Truteau (immigrant)", kind: "Quebec / French record", pub: "Fichier Origine (Fédération québécoise des sociétés de généalogie) nos. 243991 and 400004 (https://www.fichierorigine.com/fr/repertoire/barbier/-minime); Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 7 (TRUTEAU)", url: "https://www.fichierorigine.com/fr/repertoire/trudeau/-truteau", desc: "Charles Truteau (b. 1684, bur. 21 Mar 1742 Longueuil) was the son of the immigrant Étienne Trudeau/Truteau, bapt. 15 Sep 1641 La Rochelle (Ste-Marguerite), carpenter, arrived 1659, son of François Truteau and Catherine Matinier, who m. Adrienne Barbier at Montréal 10 Jan 1667. Adrienne was the daughter of Gilbert Barbier dit Minime (bapt. 13 Jan 1617 Decize (St-Aré), Nièvre; son of Pierre Barbier and Claude Vizon; arr. 1642) and Catherine Delavaux." },
    ng30: { year: "1694", title: "Marie-Madeleine Loisel and the Loisel line", kind: "Quebec / French record", pub: "Fichier Origine (Fédération québécoise des sociétés de généalogie) nos. 242609 and 460009 (https://www.fichierorigine.com/fr/repertoire/charlot/-charnot); Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 5 (LOISEL)", url: "https://www.fichierorigine.com/fr/repertoire/loisel/-loysel", desc: "Madeleine Loisel (b. 22 Mar 1694, m. 17 Nov 1710 Charles Truteau) was the daughter of Joseph Loisel (b. 1654, son of Louis I) and Jeanne Langlois (daughter of Honoré I). Louis Loisel/Loysel, master locksmith, was bapt. 2 Jun 1618 at Courseulles-sur-Mer (St-Germain), Calvados, son of Louis Loysel and Jeanne Le Terrier, arr. 1647, m. 13 Jan 1648 Montréal Marguerite Charlot (bapt. 12 Sep 1626 Châteauvillain, Haute-Marne; daughter of François Charnot and Barbe Girardeau)." },
    ng31: { year: "1664", title: "Jeanne Langlois and Honoré Langlois dit Lachapelle", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 (LANGLOIS); Fichier Origine (Fédération québécoise des sociétés de généalogie) no. 243373 (https://www.fichierorigine.com/fr/repertoire/pontonnier/-pontonier)", url: "https://archive.org/details/dictionnaireg01tang", desc: "Jeanne Langlois (b. 16 Jan 1664, m. 7 Apr 1682 Joseph Loisel at Pointe-aux-Trembles) was the daughter of Honoré Langlois dit Lachapelle, hatter, b. 1632, son of Jean Langlois and Jacquette Charpentier, of Paris, and Marie Pontonnier (bapt. 22 Jan 1643 Le Lude (St-Vincent), Sarthe; daughter of Urbain Pontonnier and Félice Jamin; widow of Pierre Martin)." },
    ng32: { year: "1739", title: "Jacques Bachand", kind: "Quebec / French record", pub: "Canada, Quebec, Births and Baptisms (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:F24J-5W5", desc: "Jacques Bachand was baptised 14 Feb 1739 at Verchères, son of Joseph Bachand or Vertefeuille and Angélique Cirier (indexed \"Erie\")." },
    ng33: { year: "1733", title: "Joseph Bachand and Nicolas Bachand dit Vertefeuille (immigrant)", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 (BACHAN); Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 2 (BACHAND)", url: "https://archive.org/details/dictionnaireg01tang", desc: "Joseph Bachand (son of Nicolas I) m. Louise-Angélique Cirier (daughter of Martin II) at Longue-Pointe 14 Jul 1733. Nicolas Bachand dit Vertefeuille, son of Nicolas Bachand and Marie Pineau, of Saint-Cloud, diocese of Paris, m. Anne Lamoureux (daughter of Louis I) at Boucherville 4 Dec 1693." },
    ng34: { year: "1714", title: "Angélique Cirier and Martin Cirier (immigrant)", kind: "Quebec / French record", pub: "Fichier Origine (Fédération québécoise des sociétés de généalogie) no. 15043; Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 3 (CIRIER)", url: "https://www.fichierorigine.com/fr/repertoire/cirier/-argenteuil", desc: "Marie-Louise-Angélique Cirier (b. 28 Jul 1714 Pointe-Claire) was the daughter of Martin Cirier, bapt. 16 Nov 1681 Argenteuil (St-Denis), Val-d'Oise, son of Nicolas Le Cirier and Catherine Prévost, arr. 1703, who m. Marie-Anne Baune at Détroit (Ste-Anne) 12 Jun 1710." },
    ng35: { year: "1678", title: "Marie-Anne Beaune and Jean Beaune dit Lafranchise (immigrant)", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 (BEAUNE); Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 3 (CIRIER)", url: "https://archive.org/details/dictionnaireg01tang", desc: "Marie-Anne Beaune (b. 1678, widow of François Lorry) was the daughter of Jean Beaune dit Lafranchise (b. 1633, son of Gilbert Beaune and Jeanne Duron, of \"St. Claude de Bellanaue\", diocese of Bourges; d. at Lachine) and Marie-Madeleine Bourgery." },
    ng36: { year: "1715", title: "Anne Lamoureux", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 (LAMOUREUX)", url: "https://archive.org/details/dictionnaireg01tang", desc: "Anne Lamoureux, wife of Nicolas Bachand, was the daughter of Louis Lamoureux (bur. 25 Feb 1715 St-François, Île Jésus) and Françoise Boivin." },
    ng37: { year: "1761", title: "Marie Gipoulou and Alexis Gipoulou", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 2 (BACHANT, 1761); Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 4 (GIPOULON)", url: "https://archive.org/details/dictionnairegn02tang", desc: "Marie Gipoulou, who m. Jacques Bachand 19 Jan 1761 at Verchères, was the daughter of Alexis Gipoulou (son of Pierre I) and Catherine Lussier (b. 1704, daughter of Christophe II), m. at Varennes c.1721." },
    ng38: { year: "1659", title: "Pierre Gipoulon (immigrant) and Marie-Anne Antrade", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 (GIPOULON); Fichier Origine (Fédération québécoise des sociétés de généalogie) nos. 240067 (https://www.fichierorigine.com/fr/repertoire/antrade) and 240474 (https://www.fichierorigine.com/fr/repertoire/bouard)", url: "https://archive.org/details/dictionnaireg01tang", desc: "Pierre Gipoulon (b. 1659, son of Jean and Catherine Lanlué, of \"Lorinque\", diocese of Agen; bur. 25 Jul 1754 Grondines) m. Marie-Anne Antrade, daughter of Jacques Antrade (bapt. 19 Apr 1643 Niort, St-André; son of Louis Antrade and Louise Métayer) and the fille du roi Marie Bouard (bapt. 22 Feb 1649 Poitiers, St-Savin; daughter of François Bouard and Jacquette Billaud)." },
    ng39: { year: "1673", title: "Catherine Lussier and the Lussier/Gautier lines", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 (GAULTIER, LUSSIER); Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 5 (LUSSIER); Fichier Origine (Fédération québécoise des sociétés de généalogie) nos. 250033 (https://www.fichierorigine.com/fr/repertoire/clerice/-cleris) and 270047 (https://www.fichierorigine.com/fr/repertoire/gaultier/-gautier)", url: "https://archive.org/details/dictionnaireg01tang", desc: "Catherine Lussier was the daughter of Christophe Lussier (b. 1673, son of Jacques I) and Catherine Gautier (b. 6 Nov 1673, daughter of Jean I), m. 12 Nov 1696 Varennes. Jacques Lussier (b. 1646, son of Jacques and Marguerite Darmine, of St-Eustache, Paris) m. 12 Oct 1671 the fille du roi Catherine Clérice (of Paris; daughter of Pierre Cléris and Marie Lefebvre). Jean Gautier, of Meschers-sur-Gironde (St-Saturnin), son of Gabriel Gautier and Jeanne Chardavoine, m. Jeanne Petit at Trois-Rivières 1671." },
    ng40: { year: "1645", title: "Marguerite Brassard (wife of Jean Lemelin) and Antoine Brassard", kind: "Quebec / French record", pub: "Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 (BRASSARD)", url: "https://archive.org/details/dictionnaireg01tang", desc: "Marguerite Brassard (b. 23 Jan 1645 Québec, m. 4 Mar 1658 Jean Lemelin) was the daughter of Antoine Brassard, mason, b. 1609, and Françoise Méry (b. 1621, d. 11 Jul 1671), m. Québec 14 Jan 1637." },
    ng41: { year: "1753", title: "Charlotte Adam (395)", kind: "Quebec / French record", pub: "Canada, Marriages, 1661-1949 (FamilySearch); burials F2P8-5GW, F2PQ-TGM", url: "https://www.familysearch.org/ark:/61903/1:1:F2KV-XBZ", desc: "Charlotte (Marie-Charlotte) Adam, wife of Antoine Chagnon (b. 1753, bur. 11 Nov 1809 Verchères), was buried 15 Aug 1831 at Verchères. Her parents are not named in any indexed record; the tree's Ignace Adam and Ursule Lefebvre (m. 4 Nov 1754 Beaumont) is unproven." },
    ng42: { year: "1674", title: "Adam line beyond Ignace (contingent)", kind: "Quebec / French record", pub: "Fichier Origine (Fédération québécoise des sociétés de généalogie) nos. 242684 (https://www.fichierorigine.com/fr/repertoire/maillou), 242686, 242885 (https://www.fichierorigine.com/fr/repertoire/mercier-2); Tanguay, Dictionnaire généalogique des familles canadiennes, vol. 1 (ADAM)", url: "https://www.fichierorigine.com/fr/repertoire/maillou-2", desc: "IF Ignace Adam is Charlotte's father: Ignace [René II] was the son of René Adam (b. 10 Feb 1674 Sillery) and Anne Maillou (m. 1 May 1696 Beaumont); René was the son of Jean Adam, royal notary at Lauzon (b. 1636, bur. 3 Sep 1711 Beaumont), and Marie Mézeray (daughter of René I). Anne Maillou came in 1669 with her parents Michel Maillou (bapt. 15 Dec 1641) and Jeanne Mercier (bapt. 18 Mar 1640), from Brie-sous-Matha (St-Pierre), Charente-Maritime." },
    hn1929: { img: "1929-05-17_HastingsNews_RichardDunn_crop1.png", year: "1929", title: "Richard Dunn’s 78th birthday", kind: "Newspaper", pub: "The Hastings News, 17 May 1929", url: "https://fultonhistory.com/Login_18/Hastings%20NY%20Hastings%20on%20the%20Hudson%20News/Hastings%20NY%20Hastings%20on%20the%20Hudson%20News%201929/Hastings%20NY%20Hastings%20on%20the%20Hudson%20News%201929%20-%200349.pdf", desc: "Left Ireland about 1868 aged 17; marble quarry at Hastings; gardener at Bayonne, where he “met and married his first wife, Miss Mary O’Brien, from Traymoore County Waterford”. Guests included Dr. and Mrs. Francis E. Kent and Mrs. A. B. Ladick." },
    tdt1865: { img: "1865-08-21_TroyDailyTimes_dream_crop.png", year: "1865", title: "John Kent of Hoosick Falls, Aug 1865", kind: "Newspaper", pub: "Troy Daily Times, 19 and 21 Aug 1865", url: "https://fultonhistory.com/Login_18/Troy%20NY%20Daily%20Times/Troy%20NY%20Daily%20Times%201865/Troy%20NY%20Daily%20Times%201865%20-%200314.pdf", desc: "John Kent of Hoosick Falls, shoemaker, died near Eagle Bridge on Friday night, 18 Aug 1865; a follow-up item mentions his father at Eagle Bridge." },
    ttr1951: { img: "1951-08-15_TroyTimesRecord_DelinaLoselle_crop.png", year: "1951", title: "Delina Loselle’s obituary", kind: "Newspaper", pub: "Troy Times Record, c.15 Aug 1951", url: "https://fultonhistory.com/Login_18/Troy%20NY%20Times%20Record/Troy%20NY%20Times%20Record%201951/Troy%20NY%20Times%20Record%201951%20-%204994.pdf", desc: "Born in Montreal; survived by her son Philip Loselle of Yonkers." },
    nf1: { year: "1758", title: "Gabriel Gosselin (392) and Marie-Angelique Coursolle (393)", kind: "Quebec / French record", pub: "Register image (Verchères), transcription attached to FS tree LC98-R3L", url: "https://familysearch.org/ark:/61903/3:1:3Q9M-C9B9-XS7D-2", desc: "Marriage 23 Jan 1758 Verchères; groom son of Joseph Gosselin & Marie-Françoise Godbout; bride widow of Charles Bilodeau." },
    nf2: { year: "1710", title: "Joseph Gosselin (784) and Françoise Godbout (785)", kind: "Quebec / French record", pub: "Saint-Laurent-de-l'Île-d'Orléans register image (transcription on FS tree LRNB-5KZ)", url: "https://familysearch.org/ark:/61903/3:1:3QSQ-G99Q-SK9S", desc: "Marriage 25 Nov 1710 Saint-Laurent, Île d'Orléans; Joseph son of Ignace Gosselin & Marie-Anne Ratté; Françoise daughter of Nicolas Godbout & Angélique Lemelin." },
    nf3: { year: "1685", title: "Joseph Gosselin (784)", kind: "Quebec / French record", pub: "Saint-Laurent-de-l'île-d'Orléans Registres paroissiaux", url: "https://familysearch.org/ark:/61903/3:1:3QSQ-G99Q-SJT2", desc: "Baptised 31 Mar 1685 Saint-Laurent IO (born 29th), son of Ignace Gosselin & Marie Ratté." },
    nf4: { year: "1690", title: "Françoise Godbout (785)", kind: "Quebec / French record", pub: "Saint-Laurent-de-l'île-d'Orléans Registres paroissiaux", url: "https://familysearch.org/ark:/61903/3:1:3QSQ-G99Q-SJT1", desc: "Baptised 11 Mar 1690 Saint-Laurent IO, daughter of Nicolas Godebout & Angélique L'Emelin." },
    nf5: { year: "1666", title: "Ignace Gosselin (1568)", kind: "Quebec / French record", pub: "Census of Canada 1666 (image); PRDH family 5364 (https://www.prdh-igd.com/Membership/fr/PRDH/Famille/5364) for Ignace and Marie-Anne Ratté", url: "https://familysearch.org/ark:/61903/3:1:3Q9M-CSVK-Y9PD-S", desc: "1666 census, Île d'Orléans: Gabriel Gausselin 40, habitant; Françoise Leliefvre 30, his wife; son Ignace 10." },
    nf6: { year: "1666", title: "Marie-Anne Ratté (1569)", kind: "Quebec / French record", pub: "Census of Canada 1666 (image; transcription on FS tree L1C5-DLC); PRDH individual 33838", url: "https://familysearch.org/ark:/61903/3:1:3Q9M-CSVK-Y9RJ-J", desc: "1666 census, Beauport: Jacques Ratté 36, menuisier; Anne Martin 21, his wife; daughters Michelle 2 and Marie-Anne 1." },
    nf7: { year: "1624", title: "Gabriel Gosselin, immigrant (3136)", kind: "Quebec / French record", pub: "Fichier Origine (FQSG), fiche 241847", url: "https://www.fichierorigine.com/fr/repertoire/gosselin", desc: "Fichier Origine 241847: from Combray (St-Martin), Calvados, Normandy; born c.1624; arrived 1651 as domestic for Éléonore de Grandmaison; m. Françoise Lelièvre 18 Aug 1653 Québec (celebrated at Sillery; contract Godet 22 Jun 1653); 2nd m. Louise Guillot 4 Oct 1677 Ste-Famille IO; d. Québec 7 Jul 1697. Parents Nicolas Gosselin (procureur) & Marguerite Dubréal; paternal grandparents François Gosselin & Lellonon LeCarpentier." },
    nf8: { year: "1632", title: "Françoise Lelièvre, immigrant (3137)", kind: "Quebec / French record", pub: "Fichier Origine, fiche 242451", url: "https://www.fichierorigine.com/fr/repertoire/lelievre", desc: "Fichier Origine 242451: baptised 2 Jun 1632 Nancy (St-Sébastien), Lorraine; daughter of Christophe Lelièvre/Lhuillier (menuisier, of Malzéville, d. Paris 1640) & Georgette Clément (bapt. 1606 Nancy), m. 27 Nov 1629 Nancy; arrived 1653; d. before 27 Sep 1677." },
    nf9: { year: "1685", title: "Nicolas Godbout (1570) and Marguerite-Angélique Lemelin (1571)", kind: "Quebec / French record", pub: "Register image (transcription on FS tree LJ1J-FDB)", url: "https://familysearch.org/ark:/61903/3:1:3QSQ-G99Q-SJB8", desc: "Marriage 16 Oct 1685 (Île d'Orléans): Nicolas Godebout, 20, son of the late Nicolas Godebout & late Marie-Marthe Bourgoin; Marguerite-Angélique L'Emelin, 17." },
    nf10: { year: "1667", title: "Nicolas Godbout jr (1570)", kind: "Quebec / French record", pub: "Notre-Dame de Québec register image", url: "https://familysearch.org/ark:/61903/3:1:3QS7-8993-F9SM-W", desc: "Baptised 14 Oct 1667 Québec, son of Nicolas Godeboust & Marie-Marthe Bourgoin." },
    nf11: { year: "1668", title: "Marguerite-Angélique Lemelin (1571)", kind: "Quebec / French record", pub: "Notre-Dame de Québec register image", url: "https://familysearch.org/ark:/61903/3:1:3QS7-L993-F99S-7", desc: "Baptised 23 May 1668, daughter of Jean L'Emelin & Marguerite Brassard." },
    nf12: { year: "1635", title: "Nicolas Godbout, immigrant (3140)", kind: "Quebec / French record", pub: "Fichier Origine, fiche 241816", url: "https://www.fichierorigine.com/fr/repertoire/godbout", desc: "Fichier Origine 241816: baptised 18 May 1635 Berneval-le-Grand (Notre-Dame), Seine-Maritime, Normandy; son of Michel Godbout & Colette Caron; sailor; arrived 1654; m. Marie-Marthe Bourgouin 9 Jan 1662 Québec; d. 5 Sep 1674 Hôtel-Dieu de Québec." },
    nf13: { year: "1638", title: "Marie-Marthe Bourgoin, immigrant (3141)", kind: "Quebec / French record", pub: "Fichier Origine, fiche 240544", url: "https://www.fichierorigine.com/fr/repertoire/bourgoin", desc: "Fichier Origine 240544: from Paris; b. c.1638; daughter of Jean Bourgoin & Marie Lefebvre; arrived 1661; m. Nicolas Godbout 1662; d. 19 Dec 1682 St-Laurent IO." },
    nf14: { year: "1631", title: "Jean Lemelin dit Tourangeau, immigrant (3142)", kind: "Quebec / French record", pub: "Fichier Origine, fiche 23007", url: "https://www.fichierorigine.com/fr/repertoire/lemelin/-tourangeau", desc: "Fichier Origine 23007: from Chartres (Eure-et-Loir); b. c.1631; master joiner and sculptor; arrived 1658; m. Marguerite Brassard 24 Mar 1658 Québec; d. 12 Mar 1717 St-Laurent IO; son of Noël Lemelin (master surgeon) & Françoise Melaine." },
    nf15: { year: "1630", title: "Jacques Ratté, immigrant (3138)", kind: "Quebec / French record", pub: "Fichier Origine, fiche 360073", url: "https://www.fichierorigine.com/fr/repertoire/rate/-ratte", desc: "Fichier Origine 360073: baptised 23 Mar 1630 Laleu (St-Pierre), commune of La Rochelle, Aunis; joiner, servant at the Hôtel-Dieu de Québec; arrived 1652; m. Anne Martin 12 Nov 1658 Québec; d. 8 Apr 1699 St-Pierre IO; son of François Ratté & Jacquette Huguet." },
    nf16: { year: "1589", title: "Abraham Martin dit l'Écossais, immigrant (6278)", kind: "Quebec / French record", pub: "Fichier Origine, fiche 290146", url: "https://www.fichierorigine.com/fr/repertoire/martin/-lecossais", desc: "Fichier Origine 290146: from Dieppe, Normandy; b. c.1589; royal river pilot; arrived 1619; m. Marguerite Langlois c.1615; d. Québec 8 Sep 1664 (namesake of the Plains of Abraham). Anne Martin (3139, wife of Jacques Ratté) is his daughter per the tree/PRDH." },
    nf17: { year: "1732", title: "Marie-Angélique Coursolle (393)", kind: "Quebec / French record", pub: "Canada, Québec naissances et baptêmes, 1662-1898", url: "https://familysearch.org/ark:/61903/1:1:F24J-J5J", desc: "Baptised 20 Jan 1732 Saint-François-Xavier de Verchères, daughter of Jacques Coursole & Marguerite Monteil." },
    nf18: { year: "1728", title: "Jacques Coursolle (786) and Marguerite-Renée Monteil (787)", kind: "Quebec / French record", pub: "Canada, Marriages, 1661-1949", url: "https://familysearch.org/ark:/61903/1:1:F2KC-MM5", desc: "Marriage 21 Apr 1728 (index; FO gives 21 Apr 1727) Verchères; groom son of Pierre Coursole & Antoinette Roux; bride daughter of René Monteil & Marguerite Chicoine." },
    nf19: { year: "1705", title: "Jacques Coursolle, immigrant (786)", kind: "Quebec / French record", pub: "Fichier Origine, fiche 241040", url: "https://www.fichierorigine.com/fr/repertoire/coursol/-coursolle-2", desc: "Fichier Origine 241040: born 30 Nov, baptised 1 Dec 1705 La Flotte (Ste-Catherine), Île de Ré (Charente-Maritime); engagé (contract Desbarres, La Rochelle, 19 May 1723); arrived 1723; d. Verchères 1 Oct 1732. Parents Pierre Coursolle (marchand chaudronnier; b. 6 Apr 1673 Lugarde, Cantal, Auvergne; d. 1709 La Rochelle; son of Jean Coursolle & Marguerite Tiblé) and Antoinette Roux (b. 1674 St-Saturnin, Cantal; daughter of Jean Roux & Marguerite Pissain), married 24 Apr 1703 La Rochelle (Notre-Dame)." },
    nf20: { year: "1708", title: "Marguerite-Renée Monteil (787)", kind: "Quebec / French record", pub: "Quebec Parish Registers, 1621-1979", url: "https://familysearch.org/ark:/61903/1:1:X4Q4-PBQ1", desc: "Baptised 23 Jul 1708 Contrecoeur, daughter of René Monteil & Marguerite Chicoine." },
    nf21: { year: "1676", title: "René Sabourault dit Monteil, immigrant (1574)", kind: "Quebec / French record", pub: "Fichier Origine, fiche 280056", url: "https://www.fichierorigine.com/fr/repertoire/sabourault/-monteil/-sansremission", desc: "Fichier Origine 280056: baptised 22 Mar 1676 St-Maurice-la-Clouère (Vienne, Poitou); soldier, troupes de la Marine (cie de Méloise), arrived 1698; later voyageur; m. Marguerite Chicoine 19 Feb 1707 Contrecoeur; d. Contrecoeur 4 Mar 1724; son of Étienne/Antoine Sabouros & Antoinette Lombart." },
    nf22: { year: "1639", title: "Pierre Chicoine, immigrant (3150)", kind: "Quebec / French record", pub: "Fichier Origine, fiche 240904", url: "https://www.fichierorigine.com/fr/repertoire/chicoine/-chicoisne", desc: "Fichier Origine 240904: baptised 7 Feb 1639 Channay-sur-Lathan (St-Quentin), Indre-et-Loire (Touraine); engagé, arrived 1663; m. Madeleine Chrétien 20 Oct 1670 Montréal; son of Gilles Chicoisne & Perrine Boisaubert. Father of Marguerite Chicoine (1575)." },
    nf23: { year: "1755", title: "Antoine Chagnon (394)", kind: "Quebec / French record", pub: "Canada, Québec naissances et baptêmes, 1662-1898", url: "https://familysearch.org/ark:/61903/1:1:F2HL-P24", desc: "Baptised 29 Mar 1755 Verchères, son of Antoine Chagnon & Marie Paquet." },
    nf24: { year: "1727", title: "Antoine Chagnon (788)", kind: "Quebec / French record", pub: "Canada, Québec naissances et baptêmes, 1662-1898", url: "https://familysearch.org/ark:/61903/1:1:F24J-5L9", desc: "Baptised 20 Sep 1727 Verchères, son of Louis Chagnon & Madeleine Foisy; married Marie-Françoise Paquet 15 May 1752 Verchères (image https://familysearch.org/ark:/61903/3:1:3QSQ-G993-F86N)." },
    nf25: { year: "1688", title: "Louis Chagnon (1576)", kind: "Quebec / French record", pub: "FamilySearch Family Tree G6GW-R38", url: "https://www.familysearch.org/tree/person/details/G6GW-R38", desc: "Louis Chagnon (c.1688 Contrecoeur - 1760) son of François Chagnon dit Larose & Catherine Charron." },
    nf26: { year: "1640", title: "François Chagnon dit Larose, immigrant (3152)", kind: "Quebec / French record", pub: "Fichier Origine, fiche 240770", url: "https://www.fichierorigine.com/fr/repertoire/chagnon/-larose", desc: "Fichier Origine 240770: baptised 8 Jul 1640 La Haye-Descartes (St-Georges), Indre-et-Loire (Touraine); arrived 1665; m. Catherine Charron 23 Jul 1679 Contrecoeur (contract Pierre Ménard); d. before 3 Jun 1693; son of Pierre Chagnon & Louise Aubry (also named Fauvreau)." },
    nf27: { year: "1635", title: "Pierre Charron, immigrant (6306)", kind: "Quebec / French record", pub: "Fichier Origine, fiche 240824", url: "https://www.fichierorigine.com/fr/repertoire/charron-1", desc: "Fichier Origine 240824: born 21 Oct 1635 Meaux (Protestant temple), Seine-et-Marne; engagé, arrived 1662; m. Catherine Pillard (fille du roi) 19 Oct 1665 Montréal; d. Montréal 25 Dec 1700. Catherine Charron (3153, b. 1666 Ville-Marie) is their daughter per the tree." },
    nf28: { year: "1800", title: "André Langevin (198) and Cécile Jarret dit Beauregard (199)", kind: "Quebec / French record", pub: "Canada, Marriages, 1661-1949", url: "https://familysearch.org/ark:/61903/1:1:F2K6-PVM", desc: "Marriage 22 Sep 1800 Verchères; groom son of François Langevin & Marie-Barbe Tétreau dit Ducharme; bride daughter of Claude Jarret dit Beauregard & Marie-Françoise Bachand dit Vertefeuille." },
    nf29: { year: "1783", title: "Claude Jarret dit Beauregard (398) and Marie-Reine Bachand (399)", kind: "Quebec / French record", pub: "Canada, Marriages, 1661-1949", url: "https://familysearch.org/ark:/61903/1:1:F2K6-2X3", desc: "Marriage 3 Mar 1783; groom son of Charles (Jarret dit) Beauregard & Marie-Angélique Charon; bride daughter of Jacques Bachand & Marie Gipoulou." },
    nf30: { year: "1729", title: "Charles Jarret dit Beauregard (796)", kind: "Quebec / French record", pub: "Quebec Parish Registers, 1621-1979", url: "https://familysearch.org/ark:/61903/1:1:X43B-HQHY", desc: "Baptised 18 Jun 1729 Sainte-Famille, Boucherville, son of Joseph Jarret/Beauregard & Charlotte Pineault/Laperle; married (Marie-Angélique Charron) 15 Feb 1752 Saint-Charles-sur-Richelieu (X43T-341P)." },
    nf31: { year: "1691", title: "Joseph(-David) Jarret dit Beauregard (1592)", kind: "Quebec / French record", pub: "FS tree L29L-472 citing Tanguay (Ancestry) and marriage image https://familysearch.org/ark:/61903/3:1:3QSQ-G9MB-PC2B", url: "https://www.familysearch.org/tree/person/details/L29L-472", desc: "Son of André Jarret de Beauregard & Marguerite Anthiaume; Tanguay: baptised 12 Sep 1691 Boucherville; first married Jeanne Joachim 26 Nov 1714 Boucherville." },
    nf32: { year: "1642", title: "André Jarret de Beauregard, immigrant (3184 and 3178)", kind: "Quebec / French record", pub: "Fichier Origine, fiche 242140", url: "https://www.fichierorigine.com/fr/repertoire/jarret/-beauregard", desc: "Fichier Origine 242140: baptised 9 Aug 1642 Salagnon (St-Ferréol), Isère, Dauphiné (born at Chapeau-Cornu, Vignieu); lieutenant in the Carignan-Salières regiment, cie de Contrecoeur (contested), arrived 1665; m. Marguerite Anthiaume 12 Jan 1676 Montréal; d. Verchères shortly before 13 Apr 1692; son of Jean Jarret & Pernette Selmet; half-brother of François Jarret de Verchères (father of Madeleine de Verchères). He appears twice in the pedigree: via Charles Jarret (796) and via Marie-Anne Jarret, mother of Joachim Tétreau (794)." },
    nf33: { year: "1744", title: "Joachim Tétreau (794) and Marie-Barbe Trudeau (795)", kind: "Quebec / French record", pub: "Canada, Marriages, 1661-1949", url: "https://familysearch.org/ark:/61903/1:1:F2KG-QNS", desc: "Marriage 13 Jan 1744 Longueuil; groom son of Joseph-Marie Tétreau & Marie-Anne Jarret-Beauregard; bride daughter of Charles Truteau & Marie-Madeleine Loisel." },
    nf34: { year: "1767", title: "Marie-Barbe Tétreau (397)", kind: "Quebec / French record", pub: "Canada, Québec naissances et baptêmes, 1662-1898", url: "https://familysearch.org/ark:/61903/1:1:XLR3-476", desc: "1767 Verchères baptism of Marie-Archange, daughter of François Langevin & Marie Tétreau dit Ducharme, indexes Joachim Tétreau as Marie's father." },
    nf35: { year: "1631", title: "Louis Tétreau, immigrant (3176)", kind: "Quebec / French record", pub: "Fichier Origine, fiche 320087", url: "https://www.fichierorigine.com/fr/repertoire/tetreau", desc: "Fichier Origine 320087: baptised 8 Jan 1631 Tessonnière (Notre-Dame), Deux-Sèvres (Poitou); arrived 1661; m. Noëlle Landeau 9 Jun 1663 Trois-Rivières; d. Champlain 22 Jun 1699; son of Mathurin Tétreau & Marie Bernard." },
    nf36: { year: "1736", title: "Louis Langevin (792)", kind: "Quebec / French record", pub: "Canada, Marriages, 1661-1949", url: "https://familysearch.org/ark:/61903/1:1:F2KC-M5K", desc: "Marriage 19 Nov 1736: Louis Langevin, son of Michel Langevin & Marguerite Guertin, to Marie-Thérèse Marois (Desmarais), daughter of Paul Marois & Marguerite Fontaine." },
    nf37: { year: "1802", title: "François Langevin (396)", kind: "Quebec / French record", pub: "Canada, Deaths and Burials, 1664-1955; FS tree LH3G-Z3P", url: "https://familysearch.org/ark:/61903/1:1:F2PQ-KN5", desc: "François Langevin, buried 2 Sep 1802 Verchères aged c.63 (b. c.1739); the tree makes him son of Louis Langevin & Marie-Thérèse Desmarais (who had Jean-Baptiste bapt. Verchères 28 Aug 1742, F2HL-6BW)." },
    nf38: { year: "1714", title: "Michel Langevin (1584) and Marguerite Guertin (1585)", kind: "Quebec / French record", pub: "Quebec Parish Registers, 1621-1979", url: "https://familysearch.org/ark:/61903/1:1:X4QQ-7ZSK", desc: "Married 20 Mar 1714 Contrecoeur. The tree says Michel was born c.1693 in France (Île-de-France / Paris St-Sulpice), son of Michel Langevin & Marguerite Hélie, and died 1757." },
    nf39: { year: "1760", title: "Judith Gosselin, sister of François-Siméon (Maria's great-aunt)", kind: "Quebec / French record", pub: "Canada, Marriages, 1661-1949", url: "https://familysearch.org/ark:/61903/1:1:F2K6-KPV", desc: "Marie-Judith Gosselin (b. 31 Jan 1760 Verchères, daughter of Gabriel Gosselin & Marie-Angélique Coursolle, XLR3-7NP) married Joseph Loisel (dit Sinotte), son of Toussaint Loisel & Marie-Anne Hoque, 8 Jul 1782 (Verchères). Their many Loiselle dit Sinotte descendants lived around Saint-Charles-sur-Richelieu, Saint-Hyacinthe and Sainte-Rosalie, and several families moved to Addison/Chittenden Co., Vermont in the 1840s-50s." },
    nf40: { year: "1846", title: "Félix Loiselle bapt. 1839 Québec (lead for Philip)", kind: "Quebec / French record", pub: "Quebec Parish Registers, 1621-1979 (also X43P-LM5B; Narcisse family X4QH-DT6Q, X431-7X6L)", url: "https://familysearch.org/ark:/61903/1:1:X43R-DY9N", desc: "Narcisse Loiselle & Marcelline Goulet stayed in Québec City (children baptised/buried Notre-Dame de Québec & Saint-Roch 1846-1857), and a Félix Loiselle married to Elizabeth Lachance had children baptised/buried in Québec City in 1865 and 1867 - while Philip was in Vermont." },
    lqAda: { img: "SophiaAda_Loiselle_1870_card.jpg", year: "1870", title: "Sophia Ada Loiselle’s birth card", kind: "Civil register index", pub: "Vermont vital records, typed card (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:XFKM-PJL", desc: "Born 15 Aug 1870; father Felice [Philip?] Loiselle, mother Maria Gosselin." },
    vt12roster: { year: "1862", title: "Philip Loesel, 12th Vermont Infantry", kind: "Military record", pub: "Revised Roster of Vermont Volunteers, 1892, p. 476", url: "https://archive.org/details/cu31924080774148", desc: "Loesel, Philip, of Rutland, Co. K, 12th Vermont Infantry; enlisted Aug 1862, served Oct 1862 – Jul 1863.", img: "1892-Revised-Roster-Vermont-12th-Inf-p476-Loesel-crop.jpg", more: ["1892-Revised-Roster-Vermont-12th-Inf-p476-Loesel-full.jpg"] },
    pensionPL: { year: "1886", title: "Philip Loeselle’s pension index card", kind: "Military record", pub: "U.S. Civil War pension index (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:KDBH-MPZ", desc: "Loeselle, Philip, K 12 Vt Inf.; widow Maria Loeselle, later Simmons, applied from New York 3 May 1886; minor’s claim 1891.", img: "1886-Civil-War-pension-index-card-Philip-Loeselle.jpg" },
    ttr1941: { year: "1941", title: "George LaSalle’s funeral", kind: "Newspaper", pub: "Troy Times Record, December 1941 (fultonhistory.com)", url: "https://fultonhistory.com/Login_18/Troy%20NY%20Times%20Record/Troy%20NY%20Times%20Record%201941/Troy%20NY%20Times%20Record%201941%20-%207039.pdf", desc: "George LaSalle died 22 Dec 1941; bearers included his sons Philip, Dewey and Harold; burial in St. Mary’s Cemetery." },
    marRQ1894: { year: "1894", title: "Patrick Rice and Catherine Quinn’s marriage", kind: "Civil register index", pub: "Ireland civil marriage index, Castleblayney, Oct–Dec 1894, vol. 1 p. 550 (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:FYHL-4YD", desc: "Patrick Rice and Catherine Quinn on the same register page." },
    bPatRice: { year: "1877", title: "Patrick Rice’s birth and baptism", kind: "Church register index", pub: "Upper Creggan (Crossmaglen) Catholic baptisms (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:6N76-FZZ1", desc: "Born 12 Mar 1877, baptised 13 Mar; parents Francis Rice and Catherine Shevlin." },
    bCathQ: { year: "1872", title: "Catherine Quin’s baptism", kind: "Church register index", pub: "Lower Creggan Catholic baptisms (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:6NWZ-15V3", desc: "Born 6 Nov 1872, baptised 7 Nov; parents Bernard Quin and Ellen Smith, of Cullyhanna Little." },
    marQS1871: { year: "1871", title: "Bernard Quinn and Ellen Smyth’s marriage", kind: "Civil register index", pub: "Ireland civil marriage index, Castleblayney, 1871, vol. 16 p. 549 (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:FYSH-F2C", desc: "Bernard Quinn and Ellen Smyth on the same register page." },
    bapFrancisR: { year: "1827", title: "Francis Rice’s baptism", kind: "Church register index", pub: "Upper Creggan Catholic baptisms (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:6NZH-V25V", desc: "Francis Rice baptised 14 Sep 1827, son of Joseph Rice and Bridget McCann." },
    griffCourt: { year: "1854", title: "The McArdles at Courtbane", kind: "Land record", pub: "Griffith’s Valuation, Courtbane, Creggan parish, Co. Louth", url: "https://griffiths.librariesireland.ie/record/131081", desc: "Henry McArdle and, on the next lot, Fergus McArdle.", img: "Griffiths_Courtbane_p24071_crop.jpg", more: ["Griffiths_Courtbane_p24071.jpg"] },
    dHenryMcA: { year: "1870", title: "Henry McArdle’s death", kind: "Civil register index", pub: "Ireland civil deaths, Dundalk district (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:QGVW-P8CL", desc: "Henry McArdle died 25 Jul 1870 at Creggan, aged 67." },
    bapFelix: { year: "1849", title: "Felix McArdle’s baptism", kind: "Church register index", pub: "Upper Creggan Catholic baptisms (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:6NXQ-X4XG", desc: "Felix McArdle, 22 Feb 1849; parents Henry McArdle and Bridget Hughes." },
    deed1891:{ img: "deed-L1347-p168-zoom.jpg", year: "1891", title: "Richard and Mary Dunn sell land to Maurice Dunn", kind: "Land record", pub: "Westchester County deeds, Liber 1347 p. 168 (FamilySearch image)",
             url: "https://www.familysearch.org/ark:/61903/3:1:3QSQ-G9W8-QN4R", desc: "17 June 1891: “Richard Dunn and Mary his wife of the Town of Yonkers” sell lots 413–418 in Hastings to Maurice Dunn of Greenburgh for $500." },
    kentStone: { year: "1889", title: "The Kent family stone, Hoosick Falls", kind: "Gravestone", pub: "St. Mary’s Cemetery, Hoosick Falls (Find a Grave 116701069)", url: "https://www.findagrave.com/memorial/116701069/john-kent", desc: "“John Kent 1830–1865; Mary his wife 1829–1889”; also James A. Kent and his wife Margaret E. Butler." },
    dThomasKent: { img: "D-B-1914-0000049-1.jpg", year: "1914", title: "Thomas Kent’s death certificate", kind: "Civil register", pub: "New York City death certificate, Bronx 1914, no. 49", url: "https://a860-historicalvitalrecords.nyc.gov/view/4879452", desc: "Thomas Kent, painter, born 2 May 1858; parents John Kent and Mary Kelly, born Ireland; buried St. Mary’s, Hoosick Falls." },
    dJamesKent: { img: "D-M-1922-0007815-1.jpg", year: "1922", title: "James A. Kent’s death certificate", kind: "Civil register", pub: "New York City death certificate, Manhattan 1922, no. 7815", url: "https://a860-historicalvitalrecords.nyc.gov/view/5526027", desc: "James A. Kent, police officer, died 11 Mar 1922; parents John Kent and Mary Kelly." },
    kent1855: { img: "1855-NYS-census-Schaghticoke-Kent-hh292.jpg", year: "1855", title: "The Kents at Schaghticoke", kind: "Census", pub: "New York State census 1855, Schaghticoke, Rensselaer Co. (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:K63Z-776", desc: "John Kent 56, Father; Margaret; John Kent Jr 24, shoemaker; Bridget 18; Patrick 14; Thomas 12; all born Ireland, 5 years in town." },
    kent1860: { img: "1860-census-Easton-John-Kent-shoemaker.jpg", year: "1860", title: "John and Mary Kent at Easton", kind: "Census", pub: "U.S. Census 1860, Easton, Washington Co. (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:MCQP-PMQ", desc: "John Kent 28, shoemaker; Mary 30; children John, Thomas and Delia." },
    kent1860wc: { img: "1860-census-WhiteCreek-Kent-in-McDermott-hh.jpg", year: "1860", title: "The elder Kents at White Creek", kind: "Census", pub: "U.S. Census 1860, White Creek, Washington Co. (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:MCQD-JHB", desc: "In the household of Rev. John McDermott, born Castlerea, Ireland: John Kent 60, Margaret 56, Bridget 20, Thomas 14." },
    kent1865: { img: "1865-NYS-census-Hoosick-Kent-hh16.jpg", year: "1865", title: "The Kents at Hoosick", kind: "Census", pub: "New York State census 1865, Hoosick (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:QVNN-3NV1", desc: "John Kent 34, born Ireland, naturalized; Mary, mother of 7 children; their children." },
    purfStone: { year: "1876", title: "The Purfield stone, Calvary Cemetery", kind: "Gravestone", pub: "Calvary Cemetery, Woodside, Queens (Find a Grave 241255849)", url: "https://www.findagrave.com/memorial/241255849/james-purfield", desc: "“James Purfield died June 1, 1876 aged 39; Ellen his wife died May 17, 1908 aged 65”; infant daughters Annie and Nellie." },
    marRN1898: { year: "1898", title: "Michael Roche and Margaret Naughton’s marriage", kind: "Civil register index", pub: "Ireland civil marriage index, Croom, Oct–Dec 1898, vol. 5 p. 127 (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:FYZD-9TB", desc: "Michael Roche and Margaret Naughton indexed on the same register page." },
    bPatrickR: { year: "1902", title: "Patrick Roche’s birth", kind: "Civil register index", pub: "Ireland civil birth index, Croom, Apr–Jun 1902, vol. 5 p. 172 (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:FBKN-ZM5", desc: "The only Patrick Roche birth in Croom district that year." },
    draftPR: { year: "1942", title: "Patrick Roche’s WWII draft card", kind: "Military record", pub: "U.S. WWII Draft Registration, 1942, Manhattan (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:W8WL-HG2M", desc: "Patrick Roche, born 10 May 1902, Limerick; working at the Riverside Coal Yard, 144th St & Harlem River.", img: "FS_1942_draftcard_PatrickRoche.jpg" },
    bMichaelR: { year: "1872", title: "Michael Roche’s birth", kind: "Civil register", pub: "Ireland civil births, Croom (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:QP5B-ZKTW", desc: "Michael Roche, born 13 Oct 1872; father Patrick Roche, mother Mary Morrissy." },
    rocheKids: { year: "1872", title: "Children of Patrick Roche and Mary Morrissy", kind: "Civil register", pub: "Ireland civil births, Croom district (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:QGYW-QD8R", desc: "Michael 1872, Mary 1875, Bridget 1876, Ann 1878, Thomas 1879, registered at Croom; Mondellihy." },
    dThomasFR: { year: "1940", title: "Thomas Francis Roche’s death certificate", kind: "Civil register", pub: "New York City death certificate, Manhattan 1940, no. 17893", url: "https://a860-historicalvitalrecords.nyc.gov/view/6904306", desc: "Thomas Francis Roche, born 29 Nov 1881 Ireland, died 24 Aug 1940; parents Patrick Roche and Mary Morrissy.", img: "NYC_D-M-1940-0017893-1_crop.jpg", more: ["NYC_D-M-1940-0017893-1.jpg"] },
    marDavidR: { year: "1919", title: "David Roche’s marriage certificate", kind: "Civil register", pub: "New York City marriage, Manhattan 1919, no. 27717", url: "https://a860-historicalvitalrecords.nyc.gov/view/6979693", desc: "David Roche, 34, engineer, married Kathleen M. Reardon at St Stephen’s; parents Patrick Roche and Mary Morrissy.", img: "NYC_M-M-1919-0027717-1.jpg" },
    marPatrickR: { year: "1924", title: "Patrick Roche’s marriage certificate", kind: "Civil register", pub: "New York City marriage, Manhattan 1924, no. 19306", url: "https://a860-historicalvitalrecords.nyc.gov/view/9418591", desc: "Patrick Roche, 38, plumber, born Co. Limerick, married Catherine Collins at St Vincent Ferrer; parents Patrick Roche and Mary Morrissy; witness Thomas Roche.", img: "NYC_M-M-1924-0019306-1.jpg" },
    bMargaretN: { year: "1872", title: "Margaret Naughton’s birth", kind: "Civil register", pub: "Ireland births (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:FPTP-6P1", desc: "Born 13 May 1872, Adare (Croom district); father Thomas Naughton, mother Margaret Hanly." },
    marNH1859: { year: "1859", title: "Thomas Naughton and Margaret Hanly’s marriage", kind: "Church register index", pub: "Catholic parish of Adare, 27 Nov 1859 (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:6GCN-6T89", desc: "Thomas Naughten and Margarita Hanly; children baptised 1860–1872." },
    lqBirth: { year: "1866", title: "George’s birth at Pittsford", kind: "Civil register index", pub: "Vermont vital records (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:XFK9-SGS", desc: "Born 14 Feb 1866, Pittsford; father Phillip, born Canada, shoemaker; mother Maria, born Rutland (surname written “Lourett”).", img: "1866-Vermont-birth-card-George-Lourett-Pittsford.jpg" },
    lqCen1870: { year: "1870", title: "The Lasell family at Pittsford", kind: "Census", pub: "U.S. Census 1870, Pittsford, Vermont (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:M6RZ-TTS", desc: "Philip Lasell 30, born Canada East; Maria 26, Vermont; Nellie 6, George 4, Elizabeth 2.", img: "1870-census-Pittsford-VT-p28-Lasell-crop.jpg", more: ["1870-census-Pittsford-VT-p28-Lasell-full.jpg"] },
    lqCen1900: { year: "1900", title: "George and Delina in Rye", kind: "Census", pub: "U.S. Census 1900, Rye, Westchester (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:MSP4-86B", desc: "George Lazell, married 14 years; his father born Canada, mother Vermont; Delina born Canada.", img: "1900-census-PortChester-Rye-ED114-sh12A-Lazell-crop.jpg", more: ["1900-census-PortChester-Rye-ED114-sh12A-Lazell-full.jpg"] },
    lqDeath: { year: "1941", title: "George Lozelle’s death", kind: "Government index", pub: "New York State death index (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:QGGS-V2RS", desc: "George Lozelle died 22 Dec 1941, Troy." },
    lqMar1862: { year: "1862", title: "Philip and Maria’s marriage", kind: "Civil register index", pub: "Vermont marriages, Rutland, 30 Aug 1862 (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:XFVH-43T", desc: "Groom 21, shoemaker, born Canada E.; bride Maria Joslin, 18, daughter of Francis Joslin and Sophia.", img: "1862-Vermont-marriage-card-Philip-Griswold-Maria-Joslin-Rutland.jpg" },
    lqAddie: { year: "1870", title: "Addie Lasell’s birth", kind: "Civil register index", pub: "Vermont vital records (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:XF9K-HYW", desc: "Addie Lasell, born 16 Aug 1870; parents Phillip Lasell and Maria Joslin." },
    lqCen1850: { year: "1850", title: "The Joslin (Gosselin) family at Rutland", kind: "Census", pub: "U.S. Census 1850, Rutland, Vermont (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:MC26-TYL", desc: "Francis Joslin 44 and Sophia 40, both born Canada, with their children.", img: "1850-census-Rutland-VT-p31-Joslin-crop.jpg", more: ["1850-census-Rutland-VT-p31-Joslin-full.jpg"] },
    lqHarriet: { year: "1909", title: "Harriet Joslin’s death record", kind: "Civil register index", pub: "Vermont deaths, Bristol (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:KFYB-JMZ", desc: "Maria’s sister; parents Frank Joshlyn and Sophia “Langsway”." },
    lqMar1826: { year: "1826", title: "François-Xavier Gosselin and Sophie Langevin marry", kind: "Church register index", pub: "Saint-François-Xavier de Verchères, Quebec (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:F2KV-JYB", desc: "Married 24 Jan 1826 at Verchères.", img: "1826-marriage-Vercheres-Gosselin-Langevin-crop.jpg", more: ["1826-marriage-Vercheres-Gosselin-Langevin-full.jpg"] },
    lqBap1802: { year: "1802", title: "François-Xavier Gosselin’s baptism", kind: "Church register index", pub: "Saint-François-Xavier de Verchères (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:XLR7-FG7", desc: "Born 15 Aug 1802, baptised 16 Aug, son of François Gosselin and Charlotte Chagnon.", img: "1802-baptism-Vercheres-Francois-Xavier-Gosselin-crop.jpg", more: ["1802-baptism-Vercheres-Francois-Xavier-Gosselin-full.jpg"] },
    lqBap1773: { year: "1773", title: "François-Siméon Gosselin’s baptism and marriage", kind: "Church register index", pub: "Saint-François-Xavier de Verchères (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:F2K6-GVT", desc: "Baptised 28 Feb 1773, son of Gabriel Gosselin and Marie-Angélique Coursolle; married Charlotte Chagnon 1794." },
    lqBur1860: { year: "1860", title: "François Gosselin’s burial", kind: "Church register index", pub: "Verchères (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:F2PT-VZP", desc: "Buried 25 Aug 1860." },
    lqT1758: { year: "1758", title: "Gabriel Gosselin and Marie-Angélique Coursolle", kind: "Compiled tree", pub: "FamilySearch Family Tree L8D4-MH1 (Quebec parish register citations)", url: "https://www.familysearch.org/tree/person/details/L8D4-MH1", desc: "Married 23 Jan 1758, Verchères." },
    lqT1710: { year: "1710", title: "Joseph Gosselin and Françoise Godbout", kind: "Compiled tree", pub: "FamilySearch Family Tree LRNB-5KZ (Quebec parish register citations)", url: "https://www.familysearch.org/tree/person/details/LRNB-5KZ", desc: "Married 25 Nov 1710, Saint-Laurent, Île d’Orléans." },
    lqT1683: { year: "1683", title: "Ignace Gosselin and Marie-Anne Ratté", kind: "Compiled tree", pub: "FamilySearch Family Tree LCRL-SSC (Quebec parish register citations)", url: "https://www.familysearch.org/tree/person/details/LCRL-SSC", desc: "Married 23 Nov 1683, Saint-Pierre, Île d’Orléans; son of Gabriel Gosselin and Françoise Lelièvre." },
    lqOrigin: { year: "1653", title: "Gabriel Gosselin’s French origin", kind: "Origins index", pub: "Fichier Origine / Quebec Federation of Genealogical Societies (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:QKDB-H9SB", desc: "Born c.1621 Combray (Saint-Martin), Calvados; son of Nicolas Gosselin and Marguerite Dubréal; married Françoise Lelièvre at Québec, 18 Aug 1653; died 1697." },
    kgBirth: { year: "1858", title: "Edmund Keefe’s birth", kind: "Civil register index", pub: "Massachusetts births (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:FXC5-4FV", desc: "Born 30 Jan 1858, Ipswich, Mass.; parents Andrew and Mary Keefe.", img: "1858-Ipswich-births-register-p213-Edmund-Keefe-crop.jpg", more: ["1858-Ipswich-births-register-p213-Edmund-Keefe-full.jpg"] },
    kgCen1900: { year: "1900", title: "The Keefe family in Potsdam", kind: "Census", pub: "U.S. Census 1900, Potsdam (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:MSG3-CV8", desc: "Edward Keefe, born Massachusetts; wife Mary, married 13 years; children Mary E., Edward A., Bernard F.", img: "1900-census-Potsdam-ED136-sh11A-Keefe-crop.jpg", more: ["1900-census-Potsdam-ED136-sh11A-Keefe-full.jpg"] },
    kgDeathE: { year: "1901", title: "Edward Keefe’s death", kind: "Government index", pub: "New York State death index, 1901, no. 417 (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:QPHZ-SDQR", desc: "Died 11 Oct 1901, Potsdam.", img: "1901-NYS-death-index-p441-Keefe-Edward-crop.jpg", more: ["1901-NYS-death-index-p441-Keefe-Edward-full.jpg"] },
    kgBernard: { year: "1925", title: "Bernard F. Keefe’s marriage", kind: "Civil register index", pub: "New York county marriages (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:KZ9F-3TR", desc: "Bernard Francis Keefe married Irene Mae Hardy, 4 Aug 1925; parents Edward Keefe and Mary Grady." },
    kgCen1910: { year: "1910", title: "Mary Keefe and her mother in Potsdam", kind: "Census", pub: "U.S. Census 1910, Potsdam (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:M54Q-C4W", desc: "Mary Keefe, widow; her mother Ellen O’Grady, 88, widow, born Ireland.", img: "1910-census-Potsdam-ED175-sh8B-Keefe-OGrady-crop.jpg", more: ["1910-census-Potsdam-ED175-sh8B-Keefe-OGrady-full.jpg"] },
    kgDeathM: { year: "1918", title: "Mary (Grady) Keefe’s death", kind: "Government index", pub: "New York State death index, 1918, no. 57241 (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:XHZB-L6PL", desc: "Died 8 Sep 1918, Potsdam; obituary indexed with parents Patrick and Ellen Grady.", img: "1918-NYS-death-index-p283-Keefe-Mary-crop.jpg", more: ["1918-NYS-death-index-p283-Keefe-Mary-full.jpg"] },
    kgMichael: { year: "1945", title: "Michael Grady’s obituary", kind: "Newspaper", pub: "Canton Commercial Advertiser, 5 Jun 1945 (FamilySearch index)", url: "https://www.familysearch.org/ark:/61903/1:1:XH7Y-R7MW", desc: "Names his mother as Ellen Powers Grady and his uncles Maurice and Patrick Powers." },
    kgCen1860: { year: "1860", title: "The Grady family at Lansingburgh", kind: "Census", pub: "U.S. Census 1860, Lansingburgh, Rensselaer Co. (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:MC77-LKB", desc: "Mickle Grady 30, Ellen 30, Mary 3, Mickle 9 months.", img: "1860-census-Lansingburgh-p69-Grady-crop.jpg", more: ["1860-census-Lansingburgh-p69-Grady-full.jpg"] },
    kgMar1856: { year: "1856", title: "Andrew Keefe and Mary Cronin’s marriage", kind: "Civil register", pub: "Massachusetts marriages, Newburyport, 14 Jan 1856 (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:NWBR-1CL", desc: "Both of Ipswich, born Ireland; his parents Edmund and Mary Keif, hers Cornelius and Catherine Cronin.", img: "1856-Newburyport-marriages-p199-Keif-Cronin-crop.jpg", more: ["1856-Newburyport-marriages-p199-Keif-Cronin-full.jpg"] },
    kgCen1865: { year: "1865", title: "The Keefes at Ipswich", kind: "Census", pub: "Massachusetts state census 1865, Ipswich (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:MQH5-6J2", desc: "Andrew Keefe 31 and Mary 31, born Ireland, with Edward and siblings.", img: "1865-Mass-census-Ipswich-Keefe-crop.jpg", more: ["1865-Mass-census-Ipswich-Keefe-full.jpg"] },
    kgCen1870: { year: "1870", title: "The Keefes at Potsdam", kind: "Census", pub: "U.S. Census 1870, Potsdam (FamilySearch)", url: "https://www.familysearch.org/ark:/61903/1:1:MZFV-5HC", desc: "Andrew Keef 35, Mary 35, Ireland; Edward 12, Kate 10, Cornelius…" },
    hs1945:  { year: "1945", title: "Paul Anthony LaSalle promoted", kind: "Newspaper", pub: "Herald Statesman, Yonkers, 17 Nov 1945",
             url: "https://fultonhistory.com/Newspaper%2010/Yonkers%20NY%20Herald%20Statesman/Yonkers%20NY%20Herald%20Statesman%201945%20Grayscale/Yonkers%20NY%20Herald%20Statesman%201945%20Grayscale%20-%203848.pdf",
             desc: "Paul Anthony LaSalle, son of Mr. and Mrs. Philip LaSalle, promoted to staff sergeant with the Army medical service in Korea after three years’ service." },
    hs1950b: { img: "1950-09-06_YonkersHeraldStatesman_p1-1.jpg", year: "1950", title: "Philip J. LaSalle Jr.’s obituary", kind: "Newspaper", pub: "Herald Statesman, Yonkers, 6 Sep 1950, p. 1",
             url: "https://fultonhistory.com/Newspaper%2010/Yonkers%20NY%20Herald%20Statesman/Yonkers%20NY%20Herald%20Statesman%201950%20Grayscale/Yonkers%20NY%20Herald%20Statesman%201950%20Grayscale%20-%204282.pdf",
             desc: "Roosevelt High School and the University of Texas; 78th Infantry Division; son of Philip and Mary LaSalle; brothers John and Paul; sisters Marjorie Bodnar, Phyllis Hanrahan and Zoe La Salle." },
    hs1967:  { img: "1967-05-20_YonkersHeraldStatesman_obitpage-1.jpg", year: "1967", title: "Phillip J. LaSalle’s obituary", kind: "Newspaper", pub: "Herald Statesman, Yonkers, 20 May 1967",
             url: "https://fultonhistory.com/Newspaper%2010/Yonkers%20NY%20Herald%20Statesman/Yonkers%20NY%20Herald%20Statesman%201967%20%20Grayscale/Yonkers%20NY%20Herald%20Statesman%201967%20%20Grayscale%20-%206166.pdf",
             desc: "Died 19 May 1967, aged 75; 38 years in Yonkers; civil engineer and construction superintendent with the Foundation Co. of New York; widow Mary Keefe LaSalle; buried Holy Mount Cemetery." },
    mhp1989: { year: "1989", title: "Mary (Begley) McGeever’s obituary", kind: "Newspaper", pub: "Mid-Hudson Post, Highland NY, 8 Nov 1989, p. 6",
             url: "https://fultonhistory.com/Newspapers%2021/Highland%20NY%20Highland%20Post/Highland%20NY%20Mid%20Hudson%20Post%201989/Highland%20NY%20Mid%20Hudson%20Post%201989%2000875_1.pdf",
             desc: "Mary McGeever, born 27 Nov 1926 in Ireland, daughter of Henry and Agnes Rice Begley; survivors include her sisters Agnes Roche of Croton Falls and Margaret Clyne.", img: "1989-11-08_MidHudsonPost_McGeever_obit_crop.jpg" },
    bDavidOC:{ year: "1867", title: "David Connell’s birth", kind: "Civil register index", pub: "Ireland civil birth records, Tralee district (FamilySearch)",
             url: "https://www.familysearch.org/ark:/61903/1:1:QL3W-DBZR", desc: "David Connell, born 8 Jul 1867, baptised at Brosna; parents Joseph Connell and Mary Horan." },
    bJuliaOC:{ year: "1869", title: "Julia Connor’s birth", kind: "Civil register index", pub: "Ireland civil birth records, Tralee district (FamilySearch)",
             url: "https://www.familysearch.org/ark:/61903/1:1:QGV3-CWPX", desc: "Julia Connor, born 19 May 1869, Knocknagashel; parents David Connor and Julia Long." },
    marOC1893:{ year: "1893", title: "David O’Connell and Julia O’Connor’s marriage", kind: "Civil register index", pub: "Ireland civil marriage index, Tralee, Jan–Mar 1893, vol. 5 p. 435 (FamilySearch)",
             url: "https://www.familysearch.org/ark:/61903/1:1:FYC7-R27", desc: "David O’Connell and Julia O’Connor indexed on the same register page." },
    kerLong1901:{ year: "1901", title: "Julia Connor and Johanna Long in Knocknagashel", kind: "Census", pub: "Census of Ireland 1901, Knocknagashel Village, house 35",
             url: "https://api-census.nationalarchives.ie/census/query?census_year=1901&surname__icontains=Long&county=Kerry&townland=Knocknagashel",
             desc: "Julia O’Connor 59, widow, farmer; sons David 26, Denis 22, John 19; her mother Johanna Long 94.", img: "1901_KnocknagashelVillage_h35_OConnor_Long_FormA_crop.jpg", more: ["1901_KnocknagashelVillage_h35_OConnor_Long_FormA.jpg"] },
    griffKnock:{ year: "1853", title: "Knocknagashel in Griffith’s Valuation", kind: "Land record", pub: "Griffith’s Valuation, Co. Kerry, 1853",
             url: "https://griffiths.librariesireland.ie/", desc: "Joseph Connell among the occupiers of Knocknagashel; Johanna Long holds two lots in Knocknagashel West.", img: "Griffiths_KnocknagashelWest_p124104_crop.jpg", more: ["Griffiths_KnocknagashelWest_p124104.jpg"] },
    ssHelenD:{ year: "", title: "Helen G. (Dunn) Ladick’s Social Security claim", kind: "Government record", pub: "U.S. Social Security NUMIDENT (FamilySearch index)",
             url: "https://www.familysearch.org/ark:/61903/1:1:6KMT-PY9K", desc: "Helen Gertrude Dunn, born 7 Aug 1877, Hastings-on-Hudson; parents Richard Dunn and Mary Bryan." },
    dRichardDunn:{ img: "D-B-1940-0000457-1.jpg", year: "1940", title: "Richard Dunn’s death certificate", kind: "Civil register", pub: "New York City death certificate, Bronx 1940, no. 457",
             url: "https://a860-historicalvitalrecords.nyc.gov/view/6836885", desc: "Richard Dunn, gardener, born 12 May 1851, died 12 Jan 1940 at 305 E 239th St; husband of Catherine Murphy Dunn; buried St. Joseph’s Cemetery, Yonkers." },
    obRichardDunn:{ img: "obit1940.jpg", year: "1940", title: "Richard Dunn’s obituary", kind: "Newspaper", pub: "Herald Statesman, Yonkers, 13 Jan 1940 (FamilySearch Memories 125584534)",
             url: "https://www.familysearch.org/photos/artifacts/125584534", desc: "Born in County Waterford; came to the U.S. at 18; three years in Bayonne; sixty years supervising estates in Hastings, 25 as superintendent of the Robert Behr estate; former road commissioner." },
    dAgnesDunne:{ img: "D-R-1908-0000945-1.jpg", year: "1908", title: "Agnes Dunne’s death certificate", kind: "Civil register", pub: "New York City death certificate, Richmond 1908, no. 945",
             url: "https://a860-historicalvitalrecords.nyc.gov/view/4168407", desc: "Names her mother as Mary O’Bryan." },
    cen1880dunn:{ year: "1880", title: "The Dunn family in 1880", kind: "Census", pub: "U.S. Census 1880, Yonkers ED 141 (FamilySearch)",
             url: "https://www.familysearch.org/ark:/61903/1:1:MZNV-4X8", desc: "Richard 30, gardener; Mary 35; Mary c.1874, Thomas c.1876, Ellen 2, Annie.", img: "1880-census-Yonkers-ED141-p3-Dunn-crop.jpg", more: ["1880-census-Yonkers-ED141-p3-Dunn-full.jpg"] },
    cen1940roche:{ year: "1940", title: "The Roche family in the Bronx", kind: "Census", pub: "U.S. Census 1940, Bronx, ED 3-71, sheet 4B (FamilySearch)",
             url: "https://www.familysearch.org/ark:/61903/1:1:K3TJ-F8R", desc: "Patrick Roche 38, Mary 35, Thomas 10, Marion 9.", img: "FS_1940census_Bronx_ED3-71_Roche_crop.jpg", more: ["FS_1940census_Bronx_ED3-71_Roche.jpg"] },
    bDavidRoche:{ year: "1904", title: "David Roche’s birth, Croom", kind: "Civil register index", pub: "Ireland civil birth records (FamilySearch)",
             url: "https://www.familysearch.org/ark:/61903/1:1:QPJX-XTYF", desc: "David Roche, born 5 Feb 1904 at Ballinshown, Croom; parents Michael Roche and Margaret Naughton." },
    arr1922: { year: "1922", title: "Mary O’Connell arrives at Ellis Island", kind: "Passenger list", pub: "S.S. Centennial State, 20 March 1922 (FamilySearch index)",
             url: "https://www.familysearch.org/ark:/61903/1:1:JNGS-TPP", desc: "Mary O’Connell, 18, of Knocknagoshel; father David; going to her cousin Mrs Nellie Brosnahan.", img: "FS_1922_CentennialState_manifest_OConnell_crop.jpg", more: ["FS_1922_CentennialState_manifest_OConnell.jpg", "FS_1922_CentennialState_manifest_sheet2_OConnell_crop.jpg"] },
    ssAgnes: { year: "1952", title: "Agnes Begley’s Social Security application", kind: "Government record", pub: "U.S. Social Security NUMIDENT (FamilySearch index)",
             url: "https://www.familysearch.org/ark:/61903/1:1:6KMP-R828", desc: "Agnes Roche, born 24 Dec 1932, Crossmaglen; father Henry Begley, mother Agnes Rice; died 6 Feb 2005." },
    ssMary:  { year: "", title: "Mary Begley’s Social Security application", kind: "Government record", pub: "U.S. Social Security NUMIDENT (FamilySearch index)",
             url: "https://www.familysearch.org/ark:/61903/1:1:6K9M-TL2Q", desc: "Mary, born 27 Nov 1926 at Creggan Bane; parents Henry Begley and Agnes Rice; died 2 Nov 1989." },
    ssMargaret:{ year: "", title: "Margaret Begley’s Social Security application", kind: "Government record", pub: "U.S. Social Security NUMIDENT (FamilySearch index)",
             url: "https://www.familysearch.org/ark:/61903/1:1:6K9Q-VYRL", desc: "Margaret, born 17 Jan 1928 at Cregganbane; parents Henry Begley and Agnes Rice; died 9 Apr 2002." },
    bHenryBirth:{ year: "1874", title: "Henry Begley’s birth", kind: "Civil register index", pub: "Ireland civil birth index (FamilySearch)",
             url: "https://www.familysearch.org/ark:/61903/1:1:QGV3-Q2QP", desc: "Henry Begley, born 14 June 1874, son of John Begley and Margaret McArdle." },
    riceC1901:{ year: "1901", title: "The Rice family in Creggan Bane Glebe", kind: "Census", pub: "Census of Ireland 1901, Creggan Bane Glebe, house 55",
             url: "https://api-census.nationalarchives.ie/census/query?census_year=1901&surname__icontains=Rice&county=Armagh&townland=Creggan",
             desc: "Patrick Rice 24, Catherine 26, Michael 5, Mary E 3, Rose A 2, Agnes 0.", img: "1901_CregganbaneGlebe_h55_Rice_FormA_crop.jpg", more: ["1901_CregganbaneGlebe_h55_Rice_FormA.jpg"] },
    riceC1911:{ year: "1911", title: "The Rice family at Sheetrim", kind: "Census", pub: "Census of Ireland 1911, Sheetrim, Co. Armagh",
             url: "https://api-census.nationalarchives.ie/census/query?census_year=1911&surname__icontains=Rice&county=Armagh&townland=Sheetrim",
             desc: "Patrick 36, Catherine 38, married 17 years; Michael Joe, Minnie, Roseann, Agness 10, Francis, Cecilia, Stephen, Bernard.", img: "1911_Sheetrim_h15_Rice_FormA_crop.jpg", more: ["1911_Sheetrim_h15_Rice_FormA.jpg"] },
    riceMarM:{ year: "", title: "Michael J. Rice’s New York marriage", kind: "Civil register index", pub: "New York City marriage records (FamilySearch)",
             url: "https://www.familysearch.org/ark:/61903/1:1:24DK-YM6", desc: "Michael J. Rice, born 1896; parents Patrick Rice and Catherine Quinn." },
    riceMarF:{ year: "", title: "Francis Rice’s New York marriage", kind: "Civil register index", pub: "New York City marriage records (FamilySearch)",
             url: "https://www.familysearch.org/ark:/61903/1:1:Q2CV-HMKV", desc: "Francis Rice, born 1903, married Anna May Clarke Wingerter; parents Patrick Rice and Catherine Quinn." },
    ssFrancis:{ year: "", title: "Francis E. Kent’s Social Security application", kind: "Government record", pub: "U.S. Social Security NUMIDENT (FamilySearch index)",
             url: "https://www.familysearch.org/ark:/61903/1:1:6KMT-FCWH", desc: "Francis Eugene Kent, born 23 Jul 1896, New York; parents Patrick Kent and Mary Purfield." },
    draft1942:{ year: "1942", title: "Francis E. Kent’s WWII draft card", kind: "Military record", pub: "U.S. WWII Draft Registration Cards, 1942 (FamilySearch)",
             url: "https://www.familysearch.org/ark:/61903/1:1:QKV7-KJ87", desc: "Francis E. Kent of Yonkers, born 23 Jul 1896.", img: "1942-WWII-draft-card-Francis-E-Kent-Yonkers.jpg" },
    cen1900kent:{ year: "1900", title: "The Kent family in 1900", kind: "Census", pub: "U.S. Census 1900, Manhattan (FamilySearch)",
             url: "https://www.familysearch.org/ark:/61903/1:1:MSKB-WL5", desc: "Patrick Kent, born Nov 1863, parents born Ireland; wife Mary, married 11 years; son Frank, born Jul 1896.", img: "1900-census-Manhattan-ED888-Kent-crop.jpg", more: ["1900-census-Manhattan-ED888-Kent-full.jpg"] },
    dPatrickKent:{ year: "1901", title: "Patrick Kent’s death", kind: "Civil register index", pub: "New York City deaths, certificate 21296 (FamilySearch index)",
             url: "https://www.familysearch.org/ark:/61903/1:1:2WXC-YCK", desc: "Patrick Kent, policeman, died 9 Jul 1901 at 1247 Park Avenue; parents John Kent and Mary, born Ireland." },
    dMaryKent:{ img: "D-B-1934-0002388-1.jpg", year: "1934", title: "Mary (Purfield) Kent’s death certificate", kind: "Civil register", pub: "New York City death certificate, Bronx 1934",
             url: "https://a860-historicalvitalrecords.nyc.gov/view/6260394", desc: "Mary Kent, widow of Patrick, born 4 Dec 1863 Newark NJ, died 11 Mar 1934 at 4004 Carpenter Ave; parents James Purfield and Ellen Cronin, born Ireland; buried Calvary." },
    bapMaryP:{ year: "1863", title: "Mary Anne Purfield’s baptism", kind: "Church register index", pub: "St Patrick’s Pro-Cathedral, Newark (FamilySearch)",
             url: "https://www.familysearch.org/ark:/61903/1:1:FZCP-H4F", desc: "Mary Anne Purfield, baptised 25 Dec 1863; parents James Purfield and Ellen Cronin." },
    dEllenP: { img: "D-B-1908-0002656-1.jpg", year: "1908", title: "Ellen Purfield’s death certificate", kind: "Civil register", pub: "New York City death certificate, Bronx 1908",
             url: "https://a860-historicalvitalrecords.nyc.gov/view/4201670", desc: "Ellen E. Purfield, widow, died 17 May 1908; parents Denis Cronan and Ann Walsh." },
    cen1930ls:{ year: "1930", title: "The LaSalle family in Yonkers", kind: "Census", pub: "U.S. Census 1930, Yonkers (FamilySearch)",
             url: "https://www.familysearch.org/ark:/61903/1:1:X4GP-WT1", desc: "Phillip J. Lasalle 38, born NY (father born Vermont, mother Canada); Mary 36; Margene 16, Phyllis 15, John 12, Philip 8 (Ohio), Paul 7 (Missouri), Joe 0 (New Jersey).", img: "1930-census-Yonkers-ED60-70-sh2B-LaSalle-crop.jpg", more: ["1930-census-Yonkers-ED60-70-sh2B-LaSalle-full.jpg"] },
    fsPhilip:{ year: "", title: "Philip Joseph LaSalle in the FamilySearch tree", kind: "Compiled tree", pub: "FamilySearch Family Tree GGRY-FRH (with WWI draft card, 1900–1950 censuses)",
             url: "https://www.familysearch.org/tree/person/details/GGRY-FRH", desc: "Born 8 Nov 1891 Cohoes NY; died 19 May 1967 Yonkers; married Mary Mae Keefe 2 Feb 1913, Troy NY." },
    fsMary:  { year: "", title: "Mary Mae Keefe in the FamilySearch tree", kind: "Compiled tree", pub: "FamilySearch Family Tree LCX7-BT5 (with 1900–1950 censuses)",
             url: "https://www.familysearch.org/tree/person/details/LCX7-BT5", desc: "Born 11 Feb 1894 Potsdam NY; died 19 Sep 1977 Massena NY; parents Edward Keefe and Mary Grady." },
    c1911bal:{ year: "1911", title: "The Roche family at Ballynahown, Croom", kind: "Census", pub: "Census of Ireland 1911, Ballynahown, Co. Limerick, Form A",
             url: "https://api-census.nationalarchives.ie/census/image/nai002722762.pdf", img: "census-1911-ballynahown.jpg",
             desc: "Micheal Roche 37, labourer; Margaret 36; Mary 11, Bridget 10, Patrick 8½, David 7, Thomas 3½, James 2, John 2½ months; Thomas Naughton 78, ‘Father to Wife’, widower, old-age pensioner." },
    c1901clo:{ img: "1901_cloongownagh_michael_roche_formA.jpg", year: "1901", title: "Michael and Margaret Roche at Cloongownagh", kind: "Census", pub: "Census of Ireland 1901, Cloongownagh, Adare North, Co. Limerick",
             url: "https://api-census.nationalarchives.ie/census/image/nai000978629.pdf",
             desc: "Michl Roche 27, Margt 25, and their daughter Mary, 15 months." },
    cedric1926:{ year: "1926", title: "Patrick Roche arrives in New York", kind: "Passenger list", pub: "S.S. Cedric, April 1926 (Ellis Island arrival record)",
             url: "https://www.statueofliberty.org/arrival-details/?id=KXL8-SR8",
             desc: "Patrick Roche, 23, labourer, of Croom; nearest relative his father at Ballinahown, Croom; going to his uncle Thomas Roche in New York.", img: "FS_1926_Cedric_manifest_PatrickRoche_crop.jpg", more: ["FS_1926_Cedric_manifest_PatrickRoche.jpg", "FS_1926_Cedric_manifest_sheet2_PatrickRoche_crop.jpg"] },
    nysdi1950:{ img: "nys_death_index_1950_n835_LaSalle_Phillip_J_row.jpg", year: "1950", title: "Phillip J. LaSalle in the state death index", kind: "Government index", pub: "New York State Death Index, 1950",
             url: "https://archive.org/download/New_York_State_Death_Index_1950/page/n835.jpg",
             desc: "LASALLE PHILLIP J, Utica, age 29, 5 Sep 1950, certificate 54790." },
    nysmi1950:{ img: "nys_marriage_index_1950_grooms_n613_LaSalle_John_J_row.jpg", year: "1950", title: "John J. LaSalle’s marriage", kind: "Government index", pub: "New York State Marriage Index, 1950 (grooms)",
             url: "https://archive.org/download/New_York_State_Marriage_Index_1950_Grooms/page/n613.jpg",
             desc: "LASALLE JOHN J, licence Eastchester, bride’s surname beginning CROC-, married 2 Sep 1950, certificate 39867." },
    goh:     { year: "2005", title: "Agnes and Thomas P. Roche’s grave", kind: "Burial", pub: "Gate of Heaven Cemetery, Hawthorne, NY (Catholic cemeteries burial search; Find a Grave 219547755)",
             url: "https://calvaryandalliedcemeteries.com/burial-search/",
             desc: "Agnes Roche, 72, buried 10 Feb 2005; Thomas P. Roche, 91, of Melville, died 4 Dec 2020, same grave (Section 24, Block 2, Row 62)." },
    proni1912:{ img: "PRONI_VAL12B-12-3E_lot16-18a_John_to_Henry_Begley_zoom.png", year: "1912", title: "The farm passes from John to Henry Begley", kind: "Land record", pub: "PRONI valuation revision book, Creggan Bane Glebe, VAL/12/B/12/3E",
             url: "https://apps.proni.gov.uk/DCAL_PRONI_Val12b/Large%20JPeg/IRELBEL1D_028/IRELBEL1D_VAL12B-12-3E/IRELBEL1D_VAL12B-12-3E_M_00039.jpg",
             desc: "Lot 16/18a, house, offices and land: occupier changed from John to Henry Begley in 1912; Henry also holds lot 20B, and both through 1924–29." },
    griff18: { year: "1864", title: "John Begley’s holding in Griffith’s Valuation", kind: "Land record", pub: "Griffith’s Valuation, Creggan Bane Glebe, map ref. 18",
             url: "https://griffiths.librariesireland.ie/record/125051",
             desc: "John Begley holds lot 18, the same holding Henry took over in 1912.", img: "Griffiths_CregganBaneGlebe_p20032_crop.jpg", more: ["Griffiths_CregganBaneGlebe_p20032.jpg"] },
    mar1937: { img: "L-B-1937-0004245_p2_certificate.jpg", year: "1937", title: "Alberta Ladick’s marriage record", kind: "Civil register", pub: "NYC marriage license, Bronx 1937 no. 4245",
             url: "https://a860-historicalvitalrecords.nyc.gov/view/12229068",
             desc: "Alberta Ladick, born 15 Nov 1910 in New York City, daughter of Albert B. Ladick and Helen Gertrude Dunn, married Robert J. Murphy on 29 May 1937 at St. Martin of Tours, Amityville. Her sister Helen Ladick Kent of Yonkers was a witness." },
    mpw1915: { year: "1915", title: "Albert B. Ladick, film buyer", kind: "Magazine", pub: "Moving Picture World, 12 June 1915, p. 1756",
             url: "https://archive.org/details/movingpicturewor24newy/page/1756", img: "albert-ladick-1915.jpg",
             desc: "Profile and portrait of Albert B. Ladick, New York representative of a London film distributor since 1913." },
    trow1915:{ year: "1915", title: "Trow’s New York City directory", kind: "Directory", pub: "Trow’s General Directory, 1915",
             url: "https://archive.org/details/trowsgeneraldire1915trow",
             desc: "Albert Ladick at 185 Audubon Avenue; Hoffman-Ladick Trading Co., 1600 Broadway." },
    nysdi1944:{ img: "NYS_death_index_1944_Ladick_crop.jpg", year: "1944", title: "Albert B. Ladick in the state death index", kind: "Government index", pub: "New York State Death Index, 1944",
             url: "https://archive.org/details/New_York_State_Death_Index_1944/page/n763",
             desc: "LADICK ALBERT B, Oyster Bay, age 65, 12 Feb 1944, certificate 10827." },
    obPL:    { year: "2016", title: "Paul LaSalle obituary", kind: "Newspaper", pub: "Westchester Funeral Home, Jan 2016",
             url: "https://www.westchesterfuneralhome.com/memorials/LaSalle-Paul/2369031/obituary.php",
             desc: "Born 11 Feb 1923 to Mary and Philip LaSalle; died 28 Jan 2016 in Wallingford, CT. WWII medic, Iona College, City College MBA; buried at St Mary’s Cemetery, Yonkers." },
    enlPL:   { year: "1943", title: "Paul A. La Salle’s Army enlistment", kind: "Military record", pub: "NARA, WWII Army Enlistment Records, serial 32806348",
             url: "https://aad.archives.gov/aad/record-detail.jsp?dt=893&mtch=46&cat=all&tf=F&q=SALLE+PAUL&bc=,sl,fd&rpp=50&pg=1&rid=3311504",
             desc: "Born 1923 in Missouri; resident of Westchester County; enlisted in New York City, 15 Feb 1943; single." },
    enlPJ:   { year: "1943", title: "Phillip J. La Salle’s Army enlistment", kind: "Military record", pub: "NARA, WWII Army Enlistment Records, serial 32828273",
             url: "https://aad.archives.gov/aad/record-detail.jsp?dt=893&mtch=12&cat=all&tf=F&q=SALLE+PHILLIP&bc=,sl,fd&rpp=50&pg=1&rid=3331265",
             desc: "Born 1921 in Ohio; Westchester County; surveyor, three years of college; enlisted in New York City, 9 Mar 1943." },
    kdf1950: { year: "1950", title: "Philip La Salle Jr., best man at his brother’s wedding", kind: "Newspaper", pub: "Kingston Daily Freeman, 6 Sep 1950",
             url: "https://archive.org/details/kingston-daily-freeman-1950-09-06",
             desc: "Philip La Salle, 29, of Yonkers; his mother, Mrs. Philip La Salle, says he had been best man at his brother John’s wedding in Bronxville that weekend." },
    austin1939:{ year: "1939", title: "Rebuilding the Austin Dam", kind: "Magazine", pub: "Compressed Air Magazine, June 1939",
             url: "https://archive.org/details/sim_compressed-air_1939-06_44_6",
             desc: "Names a Philip La Salle, job engineer, among men who had worked 15–20 years for The Foundation Company. A possible match for Paul’s father." },
    ker1911: { year: "1911", title: "The O’Connells of Knocknagashel West", kind: "Census", pub: "Census of Ireland 1911, Knocknagashel West, Co. Kerry, house 15",
             url: "https://api-census.nationalarchives.ie/census/query?census_year=1911&surname__icontains=Connell&county=Kerry&townland=Knocknagashel,%20West",
             desc: "David J. O’Connell, 44, farmer, and Julia, 42, married 18 years, nine children all living, including Mary, 6, and Julia, 3.", img: "1911_KnocknagashelWest_h15_OConnell_FormA_crop.jpg", more: ["1911_KnocknagashelWest_h15_OConnell_FormA.jpg"] },
    ker1901: { year: "1901", title: "The O’Connells in 1901", kind: "Census", pub: "Census of Ireland 1901, Knocknagashel West, Co. Kerry, house 1",
             url: "https://api-census.nationalarchives.ie/census/query?census_year=1901&county=Kerry&townland=Knocknagashel,%20West",
             desc: "David, 34, farmer; Julia, 31; Joseph 7, David 6, Thomas 3, Hannah 1. Irish and English speakers.", img: "1901_KnocknagashelWest_h1_OConnell_FormA_crop.jpg", more: ["1901_KnocknagashelWest_h1_OConnell_FormA.jpg"] },
    kerPet:  { year: "1916", title: "Knocknagoshel parish petition", kind: "Church record", pub: "Petition to divide Brosna parish, 1916 (transcription)",
             url: "https://igp-web.com/Kerry/parishpet.html",
             desc: "Signed by a David O’Connell of Knocknagoshel; the family’s baptisms would be in the Brosna registers." },
    bHenry:  { year: "2023", title: "Henry Begley death notice", kind: "Newspaper", pub: "RIP.ie / Armagh I, June 2023",
             url: "https://rip.ie/death-notice/henry-begley-armagh-crossmaglen-520854",
             desc: "Henry Begley of Cregganbane Road, Crossmaglen: predeceased by his parents Henry and Agnes; brother of the late Mary, Peggy, Agnes, Bridget, John and Pat." },
    bBridget:{ year: "2019", title: "Bridget Begley Wingerter obituary", kind: "Newspaper", pub: "Hennessey’s Funeral Home, Nov 2019",
             url: "https://www.hennesseysfuneralhome.com/obituaries/bridget-wingerter",
             desc: "Born 11 Sep 1929 in Co. Armagh to Henry and Agnes Begley; grew up on the farm on Cregganbane Road; at 19 joined her two older sisters in New York City." },
    bPat:    { year: "2019", title: "Pat Begley death notice", kind: "Newspaper", pub: "Funeral Times, Oct 2019",
             url: "https://www.funeraltimes.com/patbegley6790097",
             desc: "Pat Begley of Silverbridge, brother of Henry, Brigid and the late John, Mary, Peggy and Agnes." },
    ucMass:  { year: "2013", title: "Family anniversary Mass, Upper Creggan", kind: "Parish bulletin", pub: "Upper Creggan parish bulletins, 2012–2026",
             url: "https://www.uppercreggan.co.uk/resources/26th%20April%202026.pdf",
             desc: "Yearly Mass for “John Begley, Margaret Clyne & Agnes Roche, Cregganbane & New York”: ties Agnes’s married name to the Cregganbane Begleys." },
    fagPL:   { year: "2016", title: "Paul Anthony LaSalle memorial", kind: "Burial", pub: "Find a Grave 176248665, St Mary’s Cemetery, Yonkers",
             url: "https://www.findagrave.com/memorial/176248665/paul-anthony-lasalle",
             desc: "Born 11 Feb 1923 to Mary and Philip LaSalle; WWII medic; Iona College and City College MBA; died 28 Jan 2016; funeral Mass at Annunciation, Crestwood." },
    amd1929: { year: "1929", title: "American Medical Directory: Francis Eugene Kent", kind: "Directory", pub: "American Medical Directory, 1929, p. 1099",
             url: "https://archive.org/details/bwb_T3-BRL-424/page/n1098", img: "amd-1929-kent.jpg",
             desc: "“Kent, Francis Eugene, b’96”: born 1896, graduated from Long Island College Hospital 1926, licensed 1926, National Board 1928; 601 W. 190th St." },
    amdyonk: { year: "1938", title: "Dr. Kent in Yonkers", kind: "Directory", pub: "American Medical Directory, 1938–1943",
             url: "https://archive.org/details/medicaldirectory38medi",
             desc: "Kent, Francis E., 928 McLean Ave., Yonkers; L.I.C. Hosp. 1926; assistant surgeon, Roosevelt Hospital outpatient department." },
    col1923: { year: "1923", title: "Columbia College, A.B. 1923", kind: "School record", pub: "Columbia University catalogues, 1919–1923",
             url: "https://archive.org/details/catalogue1923colu",
             desc: "Francis Eugene Kent among degrees conferred; earlier catalogues list him as a College student at 510 W. 171st St." },
    lich:    { year: "1961", title: "Long Island College Hospital, class of 1926", kind: "School record", pub: "LICH history and alumni register, 1961",
             url: "https://archive.org/details/historyoflongisl00unse_0",
             desc: "“KENT, Francis Eugene” in the medical class of 1926." },
    vote1924:{ year: "1924", title: "Kents at 510 W. 171st Street", kind: "Voter list", pub: "Registered voters, Manhattan 23rd A.D., 1924",
             url: "https://archive.org/details/RegisteredVotersNYC1924ManhattanAD23",
             desc: "Francis E., John F. and Mary L. Kent registered at the same address: probably one household." },
    cct1961: { year: "1961", title: "Columbia remembers Dr. Kent", kind: "Newspaper", pub: "Columbia College Today, April 1961",
             url: "https://archive.org/details/ldpd_12981092_008",
             desc: "Lists Dr. Francis E. Kent, class of 1923, among alumni deaths." },
    fagHK:   { year: "1948", title: "Helen L. Ladick Kent memorial", kind: "Burial", pub: "Find a Grave 36316628, Trinity R.C. Cemetery, North Amityville",
             url: "https://www.findagrave.com/memorial/36316628/helen-l-kent",
             desc: "Born 24 Aug 1902, New York. Buried in the Ladick family plot; the stone names Albert B., Helen L. Kent and Helen G." },
    fagAL:   { year: "1944", title: "Albert B. Ladick memorial", kind: "Burial", pub: "Find a Grave 36316630",
             url: "https://www.findagrave.com/memorial/36316630/albert_b-ladick",
             desc: "Died 12 Feb 1944, aged 65 years 9 months 22 days." },
    fagHG:   { year: "1967", title: "Helen G. Ladick memorial", kind: "Burial", pub: "Find a Grave 36316629",
             url: "https://www.findagrave.com/memorial/36316629/helen_g-ladick",
             desc: "Died 24 May 1967, aged 89. The memorial (not the stone) gives the maiden name Dunn." },
    cen1950: { year: "1950", title: "The Roche household in the Bronx", kind: "Census", pub: "1950 U.S. census, Bronx, ED 3-1001, sheet 13, lines 13–15",
             url: "https://1950census.archives.gov/search/?state=NY&county=Bronx&ed=3-1001&name=Roche", img: "census-1950-roche.jpg",
             desc: "2170 Washington Avenue: Mary T. Roche, 43, separated, born in Ireland, nurse’s helper; Thomas P., 20, office worker at a broadcasting company; Marion P., 19, telephone operator." },
    mar1929: { year: "1929", title: "Patrick Roche marries Mary O’Connell", kind: "Civil register", pub: "NYC marriage certificate, Manhattan 1929 no. 3468",
             url: "https://a860-historicalvitalrecords.nyc.gov/view/9403409",
             desc: "St Ignatius Loyola, 980 Park Ave, 10 Feb 1929. Patrick, 25, laborer, born Limerick, son of Michael Roche and Margaret Naughton. Mary, 23, born Kerry, daughter of David O’Connell and Julia O’Connor.", img: "NYC_M-M-1929-0003468-1.jpg", more: ["NYC_M-M-1929-0003468-2.jpg"] },
    ob:    { year: "2015", title: "Rosemary LaSalle obituary", kind: "Newspaper", pub: "The Journal News, 13–14 Jan 2015",
             url: "https://www.legacy.com/us/obituaries/lohud/name/rosemary-lasalle-obituary?id=22499937",
             desc: "Four generations in one notice: her parents Francis and Helen Kent, her husband Paul A. LaSalle, her children including Rosemary (Tom) Roche, and her grandchildren including JohnPaul." },
    mar:   { year: "1952", title: "Bronx marriage license no. 4622", kind: "Government index", pub: "NYC City Clerk index, via Reclaim the Records",
             url: "https://archive.org/details/nycmarriageindex_1950-1995_data_csv",
             desc: "Rosemary Kent and Paul La Salle. The index gives the year and license number; the application itself would name both sets of parents." },
    award: { year: "2010", title: "Paul LaSalle receives the Gabriel Award", kind: "Newspaper", pub: "The Annunciator, June 2010, p. 3",
             url: "https://annunciation-fatima.com/wp-content/uploads/2016/07/annunciation_newsletter_June_2010.pdf#page=3",
             desc: "Profiles Paul as a Eucharistic minister with his wife Rosemary who opened the church daily, and lists their children." },
    class: { year: "2011", title: "“Rosemary LaSalle Roche ’83”", kind: "Newspaper", pub: "The Annunciator, Feb 2011, p. 8",
             url: "https://school.annunciationcrestwood.com/wp-content/uploads/2017/07/annunciation_newsletter_Feb_2011-1.pdf#page=8",
             desc: "Joins the LaSalle and Roche names in one line, class of 1983." },
    school:{ year: "2015", title: "Remembered at Annunciation", kind: "Newspaper", pub: "The Annunciator, Feb 2015, p. 17",
             url: "https://rd.uqam.ca/Tekakwitha/I/Feigeler/Annunciator2015.02.pdf#page=17",
             img: "annunciator-2015.png",
             desc: "The school’s memorial list names the elder Rosemary, with Philip and Rosemary ’83 among her children." },
    prep:  { year: "2015", title: "Fordham Prep remembers a teacher", kind: "Newspaper", pub: "Ramview, Winter 2015, p. 14",
             url: "https://www.fordhamprep.org/uploaded/assets/pdf/ramview/ramview-pdf-35-2.pdf#page=14",
             desc: "Lists Rosemary LaSalle as former faculty and staff." },
    ram:   { year: "1997", title: "Ramkin yearbook, faculty pages", kind: "Yearbook", pub: "Fordham Preparatory School",
             url: "https://www.yumpu.com/en/document/view/58252172/1997-yearbook-ramkin",
             desc: "Rosemary LaSalle, Religious Studies I. The faculty pages may include a portrait." },
    town:  { year: "Atlas", title: "Creggan Bane Glebe townland", kind: "Place", pub: "Townlands.ie",
             url: "https://www.townlands.ie/armagh/fews-upper/creggan/crossmaglen/creggan-bane-glebe/",
             desc: "An Creagán Bán, “the white rocky place”: Creggan civil parish, Crossmaglen, barony of Fews Upper, County Armagh." },
    c0:    { year: "1901", title: "Margaret Begley’s household", kind: "Census", pub: "Census of Ireland 1901, Creggan Bane Glebe, form 25",
             url: "https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000393853", img: "census-1901-25.jpg",
             desc: "Margaret, 40, widowed farmer, with Bridget 87, Patrick 16, Peter 14 and Katie 5." },
    c1:    { year: "1901", title: "John and Margaret Begley", kind: "Census", pub: "Census of Ireland 1901, Creggan Bane Glebe, form 26",
             url: "https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000393854", img: "census-1901-26.jpg",
             desc: "John, 57, and Margaret, 58, with Henry 25, Bridget 23 and Annie 18." },
    c2:    { year: "1901", title: "Michael Begley, farmer", kind: "Census", pub: "Census of Ireland 1901, Creggan Bane Glebe, form 28",
             url: "https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000393855", img: "census-1901-28.jpg",
             desc: "Michael, a widower of 75, living alone." },
    c3:    { year: "1901", title: "Bridget Begley with the Murrays", kind: "Census", pub: "Census of Ireland 1901, Creggan Bane Glebe, form 35",
             url: "https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai000393862", img: "census-1901-35.jpg",
             desc: "Bridget, 13, a niece in James Murray’s house." },
    c4:    { year: "1911", title: "Margaret, Patrick and Katie", kind: "Census", pub: "Census of Ireland 1911, Creggan Bane Glebe, form 23",
             url: "https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai001647473", img: "census-1911-23.jpg",
             desc: "Margaret, widowed farmer, with Patrick 24 and Katie 15." },
    c5:    { year: "1911", title: "Margaret, Henry and Anny", kind: "Census", pub: "Census of Ireland 1911, Creggan Bane Glebe, form 25",
             url: "https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai001647477", img: "census-1911-25.jpg",
             desc: "Margaret, 72, born in County Louth, with her son Henry 36 and daughter Anny 28." },
    c6:    { year: "1911", title: "Michael Begley, widower", kind: "Census", pub: "Census of Ireland 1911, Creggan Bane Glebe, form 26",
             url: "https://nationalarchives.ie/collections/search-the-census/view-pdf/?doc=nai001647480", img: "census-1911-26.jpg",
             desc: "Michael, 74, farmer." },
    val:   { year: "1864", title: "Griffith’s Valuation, Creggan", kind: "Land record", pub: "Transcription, Irish Genealogy Hub",
             url: "https://www.irishgenealogyhub.com/armagh/griffiths-valuation/creggan-parish.php",
             desc: "Bridget, Daniel, James, John, Michael and Patrick Begley all held land in Creggan Bane Glebe." },
    tithe: { year: "1828", title: "Tithe Applotment, Creggan", kind: "Land record", pub: "Transcription, Irish Genealogy Hub",
             url: "https://www.irishgenealogyhub.com/armagh/tithe-applotments/creggan-parish.php",
             desc: "Daniel Begley and a widow Begley at Cregganbane: the earliest Begleys on record there." }
  },

  timeline: [
    { year: 1621, label: "c.1621", branch: "lasalle", text: "Gabriel Gosselin is born at Combray in Normandy, France.", src: "lqOrigin" },
    { year: 1653, branch: "lasalle", text: "Gabriel Gosselin marries Françoise Lelièvre at Québec, New France; they settle on the Île d’Orléans.", src: "lqOrigin" },
    { year: 1758, branch: "lasalle", text: "Gabriel Gosselin, his great-grandson, marries at Verchères on the St. Lawrence.", src: "lqT1758" },
    { year: 1826, branch: "lasalle", text: "François-Xavier Gosselin marries Sophie Langevin at Verchères; around 1840 they move to Rutland, Vermont, and become “the Joslins”.", src: "lqMar1826" },
    { year: 1862, branch: "lasalle", text: "Philip Loiselle, a French-Canadian shoemaker, enlists in the 12th Vermont Infantry and the same month marries Maria Joslin (Gosselin) at Rutland.", src: "vt12roster" },
    { year: 1866, branch: "lasalle", text: "George LaSalle is born at Pittsford, Vermont.", src: "lqBirth" },
    { year: 1807, label: "c.1807", branch: "roche", text: "Johanna Long is born in Co. Kerry; she will live to see 1901, aged 94, in Knocknagashel.", src: "kerLong1901" },
    { year: 1867, branch: "roche", text: "David Connell is born on 8 July near Knocknagashel, Co. Kerry, son of Joseph Connell and Mary Horan.", src: "bDavidOC" },
    { year: 1869, branch: "roche", text: "Julia Connor is born on 19 May at Knocknagashel, daughter of David Connor and Julia Long.", src: "bJuliaOC" },
    { year: 1893, branch: "roche", text: "David O’Connell and Julia O’Connor marry in Tralee district.", src: "marOC1893" },
    { year: 1854, branch: "begley", text: "Griffith’s Valuation: John Begley farms lot 18 at Creggan Bane Glebe, and Henry McArdle farms at Courtbane just over the Louth border.", src: "griffCourt" },
    { year: 1871, branch: "begley", text: "Bernard Quinn marries Ellen Smyth; they farm at Cullyhanna Little.", src: "marQS1871" },
    { year: 1894, branch: "begley", text: "Patrick Rice marries Catherine Quinn; their daughter Agnes, born in 1900, will marry Henry Begley.", src: "marRQ1894" },
    { year: 1850, label: "c.1850", branch: "kent", text: "John and Margaret Kent and their children, among them John Jr., a shoemaker, arrive from Ireland and settle in Rensselaer County, New York.", src: "kent1855" },
    { year: 1865, branch: "kent", text: "John Kent, shoemaker, dies at Hoosick aged about 35, leaving Mary Kelly Kent with seven children.", src: "kentStone" },
    { year: 1876, branch: "kent", text: "James Purfield dies in Jersey City, aged 39.", src: "purfStone" },
    { year: 1856, branch: "lasalle", text: "Andrew Keefe and Mary Cronin, both from Ireland, marry at Newburyport, Massachusetts.", src: "kgMar1856" },
    { year: 1858, branch: "lasalle", text: "Edmund (Edward) Keefe is born in Ipswich, Massachusetts; the family later moves to Potsdam, New York.", src: "kgBirth" },
    { year: 1863, branch: "kent", text: "Mary Anne Purfield is born in Newark, New Jersey, to Irish parents, and baptised on Christmas Day.", src: "bapMaryP" },
    { year: 1874, branch: "begley", text: "Henry Begley is born on 14 June at Creggan Bane, son of John Begley and Margaret McArdle.", src: "bHenryBirth" },
    { year: 1869, branch: "kent", text: "Richard Dunn, 18, emigrates from County Waterford; he becomes an estate gardener at Hastings-on-Hudson.", src: "obRichardDunn" },
    { year: 1891, branch: "lasalle", text: "Philip Joseph LaSalle is born on 8 November in Cohoes, New York.", src: "fsPhilip" },
    { year: 1894, branch: "lasalle", text: "Mary Mae Keefe is born on 11 February in Potsdam, New York.", src: "fsMary" },
    { year: 1900, branch: "begley", text: "Agnes Rice is born at Creggan Bane Glebe, a neighbour of the Begleys.", src: "riceC1901" },
    { year: 1901, branch: "kent", text: "Patrick Kent, a New York City policeman, dies on 9 July, leaving Minnie with seven children.", src: "dPatrickKent" },
    { year: 1913, branch: "lasalle", text: "Philip LaSalle and Mary Mae Keefe marry in Troy, New York.", src: "fsPhilip" },
    { year: 1934, branch: "kent", text: "Minnie (Purfield) Kent dies in the Bronx.", src: "dMaryKent" },
    { year: 1828, branch: "begley", text: "Daniel Begley and a widow Begley pay tithes at Cregganbane, Co. Armagh.", src: "tithe" },
    { year: 1864, branch: "begley", text: "Griffith’s Valuation lists six Begley landholders in Creggan Bane Glebe.", src: "val" },
    { year: 1901, branch: "begley", text: "Four Begley households are counted in Creggan Bane Glebe on census night.", src: "c1" },
    { year: 1929, branch: "begley", text: "Bridget Begley, Agnes’s younger sister, is born on the Cregganbane farm on 11 September.", src: "bBridget" },
    { year: 1932, branch: "begley", text: "Agnes Begley is born at Cregganbane, Crossmaglen, to Henry Begley and Agnes Rice." },
    { year: 1948, label: "c.1948", branch: "begley", text: "Bridget Begley, 19, joins her older sisters Mary and Peggy in New York; Agnes follows later.", src: "bBridget" },
    { year: 2005, branch: "begley", text: "Agnes (Begley) Roche dies on 6 February and is buried at Gate of Heaven, Hawthorne.", src: "goh" },
    { year: 2020, branch: "roche", text: "Thomas Patrick Roche dies on 4 December, aged 91, and is buried with Agnes.", src: "goh" },
    { year: 1912, branch: "begley", text: "Henry Begley takes over the family farm at Creggan Bane Glebe from his father John.", src: "proni1912" },
    { year: 1911, branch: "begley", text: "Two widows named Margaret Begley head farms in the townland.", src: "c5" },
    { year: 1911, branch: "roche", text: "Mary O’Connell, 6, lives with her parents and eight brothers and sisters at Knocknagashel West, Co. Kerry.", src: "ker1911" },
    { year: 1859, branch: "roche", text: "Thomas Naughton marries Margaret Hanly in the Catholic parish of Adare, Co. Limerick.", src: "marNH1859" },
    { year: 1872, branch: "roche", text: "Two future in-laws are born in Co. Limerick: Margaret Naughton at Adare on 13 May, Michael Roche, son of a shepherd, on 13 October.", src: "bMichaelR" },
    { year: 1898, branch: "roche", text: "Michael Roche marries Margaret Naughton in Croom district; their first child Mary is born the next winter.", src: "marRN1898" },
    { year: 1902, branch: "roche", text: "Patrick Roche is born on 10 May in Co. Limerick.", src: "draftPR" },
    { year: 1911, branch: "roche", text: "The Roches at Ballynahown, Croom: Michael, Margaret, seven children including Patrick, 8, and Margaret’s father Thomas Naughton, 78.", src: "c1911bal" },
    { year: 1922, branch: "roche", text: "Mary O’Connell, 18, lands at Ellis Island from Knocknagoshel, Co. Kerry, to join a cousin in New York.", src: "arr1922" },
    { year: 1940, branch: "roche", text: "Census: Patrick, Mary, Thomas (10) and Marion (9) Roche together in the Bronx.", src: "cen1940roche" },
    { year: 1926, branch: "roche", text: "Patrick Roche, 23, sails from Ireland on the Cedric to join his uncle Thomas Roche in New York.", src: "cedric1926" },
    { year: 1929, branch: "roche", text: "Patrick Roche of Limerick marries Mary O’Connell of Kerry at St Ignatius Loyola, Manhattan, in February. Their son Thomas Patrick is born later that year.", src: "mar1929" },
    { year: 1950, branch: "roche", text: "Mary T. Roche, separated, lives in the Bronx with Thomas P., 20, and Marion, 19.", src: "cen1950" },
    { year: 1896, branch: "kent", text: "Francis Eugene Kent is born.", src: "amd1929" },
    { year: 1902, branch: "kent", text: "Helen L. Ladick is born in New York on 24 August.", src: "fagHK" },
    { year: 1923, branch: "kent", text: "Francis Kent graduates from Columbia College.", src: "col1923" },
    { year: 1926, branch: "kent", text: "Francis Kent earns his M.D. at Long Island College Hospital.", src: "lich" },
    { year: 1931, branch: "kent", text: "Rosemary Kent is born to Francis and Helen Kent.", src: "ob" },
    { year: 1921, branch: "lasalle", text: "Philip J. LaSalle Jr., Paul’s older brother, is born in Ohio on 25 May.", src: "enlPJ" },
    { year: 1923, branch: "lasalle", text: "Paul Anthony LaSalle is born in Missouri on 11 February to Philip and Mary LaSalle.", src: "enlPL" },
    { year: 1939, branch: "lasalle", text: "A Philip La Salle, job engineer, works on rebuilding the Austin Dam in Texas (possibly Paul’s father).", src: "austin1939" },
    { year: 1950, branch: "lasalle", text: "John LaSalle marries in Bronxville; days later his brother Philip Jr. dies.", src: "kdf1950" },
    { year: 1943, branch: "lasalle", text: "Paul and his brother Philip enlist in the Army in New York City, in February and March. Paul serves as a medic; Philip as first sergeant of an engineer combat battalion.", src: "enlPL" },
    { year: 2016, branch: "lasalle", text: "Paul A. LaSalle dies on 28 January, a year after Rosemary.", src: "fagPL" },
    { year: 1952, branch: "lasalle", text: "Paul La Salle and Rosemary Kent take out marriage license no. 4622 in the Bronx.", src: "mar" },
    { year: 1983, branch: "lasalle", text: "Rosemary LaSalle graduates from Annunciation School, Crestwood.", src: "class" },
    { year: 1997, branch: "kent", text: "Rosemary Kent LaSalle teaches Religious Studies at Fordham Prep.", src: "ram" },
    { year: 2010, branch: "lasalle", text: "Paul LaSalle receives Annunciation parish’s Gabriel Award.", src: "award" },
    { year: 2015, branch: "kent", text: "Rosemary Kent LaSalle dies after 62 years of marriage.", src: "ob" }
  ],

  places: [
 {
  "name": "Creggan Bane Glebe",
  "sub": "Crossmaglen, Co. Armagh, Northern Ireland",
  "lat": 54.0845,
  "lng": -6.5682,
  "approx": false,
  "branch": "begley",
  "people": [
   20,
   21,
   10,
   11,
   22,
   23
  ],
  "years": "1864–1952",
  "text": "The Begley farm: the valuation books show John Begley renting lot 18 from 1864, owning lots 16 and 18 “in fee” by about 1880–81, and passing the farm to his son Henry in 1912. The 1901 census lists John, Margaret and Henry here, with Patrick and Catherine Rice and their baby Agnes nearby; Henry and Agnes Rice’s daughters Mary (1926) and Margaret (1928) gave Creggan Bane as their birthplace.",
  "src": [
   "griff18",
   "wb3",
   "wb4",
   "proni1912",
   "c1",
   "c5",
   "riceC1901",
   "ssMary",
   "ssMargaret",
   "town"
  ]
 },
 {
  "name": "Crossmaglen",
  "sub": "Upper Creggan parish, Co. Armagh, Northern Ireland",
  "lat": 54.0772,
  "lng": -6.6074,
  "approx": false,
  "branch": "begley",
  "people": [
   44,
   45,
   22,
   5,
   88,
   89,
   40,
   41,
   80,
   81
  ],
  "years": "1827–1932",
  "text": "Francis Rice lived in Crossmaglen and died there in 1887; his son Patrick was born here on 12 March 1877, and his widow Catherine (Shevlin) lived on North Street in 1901. Agnes Begley’s Social Security record gives Crossmaglen as her birthplace (24 December 1932), and the Upper Creggan registers hold Francis Rice’s baptism (1827) and Henry Begley’s (1874). Possible earlier Begleys (unproven links): John Begley Sr. married Bridget Leenechan at Upper Creggan in 1828, and Terence Begley and Rose Waters had children baptised there in 1812–21.",
  "src": [
   "bPatRice",
   "wb10",
   "bapFrancisR",
   "ssAgnes",
   "bHenryBirth",
   "wb6",
   "wb7"
  ]
 },
 {
  "name": "Sheetrim",
  "sub": "near Cullyhanna, Co. Armagh, Northern Ireland",
  "lat": 54.1117,
  "lng": -6.6082,
  "approx": false,
  "branch": "begley",
  "people": [
   22,
   23,
   11
  ],
  "years": "1911",
  "text": "In the 1911 census Patrick Rice, farm labourer, and Catherine (Quinn) lived at Sheetrim in Cullyhanna DED with eight children, among them Agness, 10, who became Agnes Begley.",
  "src": [
   "riceC1911"
  ]
 },
 {
  "name": "Cullyhanna Little",
  "sub": "Lower Creggan parish, Co. Armagh, Northern Ireland",
  "lat": 54.1242,
  "lng": -6.6001,
  "approx": false,
  "branch": "begley",
  "people": [
   46,
   47,
   23,
   92,
   93,
   94,
   95
  ],
  "years": "1871–1911",
  "text": "Bernard Quinn and Ellen Smyth farmed here; Catherine Quin was born on 6 November 1872 to “Bernard Quin and Ellen Smith, of Cullyhanna Little”. In 1911 Bernard, 67, said he had been married 40 years. A Bernard Quinn, possibly his father, farmed here and died here in 1881; an Ellin Smith baptised at Lower Creggan in 1847 to John Smith and Rose Quinn may be Ellen (possible only).",
  "src": [
   "bCathQ",
   "marQS1871",
   "wb12",
   "wb13"
  ]
 },
 {
  "name": "Courtbane",
  "sub": "Creggan parish, Co. Louth, Ireland",
  "lat": 54.0492,
  "lng": -6.5681,
  "approx": false,
  "branch": "begley",
  "people": [
   42,
   43,
   21
  ],
  "years": "1849–1901",
  "text": "Griffith’s Valuation (1854) shows Henry McArdle farming at Courtbane, with Fergus McArdle on the next lot; he died at Creggan on 25 July 1870, aged 67. His probable daughter Margaret, who married John Begley, gave County Louth as her birthplace in 1911.",
  "src": [
   "griffCourt",
   "dHenryMcA",
   "bapFelix",
   "c5"
  ]
 },
 {
  "name": "Ballynahown",
  "sub": "near Croom, Co. Limerick, Ireland",
  "lat": 52.5315,
  "lng": -8.7389,
  "approx": false,
  "branch": "roche",
  "people": [
   16,
   17,
   8,
   34
  ],
  "years": "1904–1926",
  "text": "In the 1911 census Michael Roche, labourer, and Margaret (Naughton) lived here with seven children, Patrick, 8½, among them, and Margaret’s widowed father Thomas Naughton, 78. Their son David was born at “Ballinshown”, Croom, in 1904, and in 1926 Patrick gave his father’s address as Ballinahown when he sailed for New York.",
  "src": [
   "c1911bal",
   "bDavidRoche",
   "cedric1926"
  ]
 },
 {
  "name": "Cloongownagh",
  "sub": "Adare North, Co. Limerick, Ireland",
  "lat": 52.5962,
  "lng": -8.8164,
  "approx": false,
  "branch": "roche",
  "people": [
   16,
   17,
   32
  ],
  "years": "1901–1911",
  "text": "In 1901 Michael and Margaret Roche lived here with their baby Mary, a few doors from Michael’s widowed father Pat Roche, 47, a shepherd, and his younger children; Pat was still a shepherd here in 1911. The townland was part of George Fosbery’s estate.",
  "src": [
   "c1901clo",
   "rocheKids",
   "wrl7"
  ]
 },
 {
  "name": "Mondellihy",
  "sub": "near Adare, Co. Limerick, Ireland",
  "lat": 52.5835,
  "lng": -8.7774,
  "approx": false,
  "branch": "roche",
  "people": [
   32,
   33
  ],
  "years": "1872–1880s",
  "text": "Patrick Roche, shepherd, and Mary Morrissy registered their children at Croom from 1872; Bridget’s birth record (1876) gives the family’s home as Mondellihy, also Fosbery-estate land.",
  "src": [
   "rocheKids",
   "bMichaelR"
  ]
 },
 {
  "name": "Croom",
  "sub": "Co. Limerick, Ireland",
  "lat": 52.5155,
  "lng": -8.7198,
  "approx": false,
  "branch": "roche",
  "people": [
   8,
   16,
   32,
   33
  ],
  "years": "1851–1926",
  "text": "Michael Roche (1872) and his son Patrick (1902) were born in Croom registration district, where Michael’s marriage to Margaret Naughton was registered in 1898; Patrick, 23, labourer, “of Croom”, sailed for New York in 1926. In 1851 a Michael Roche and a John Morrissy were next-door householders on Main Street, Croom (possible kin).",
  "src": [
   "bMichaelR",
   "marRN1898",
   "bPatrickR",
   "cedric1926",
   "wrl12"
  ]
 },
 {
  "name": "Adare",
  "sub": "Co. Limerick, Ireland",
  "lat": 52.5637,
  "lng": -8.7924,
  "approx": false,
  "branch": "roche",
  "people": [
   34,
   35,
   17
  ],
  "years": "1859–1872",
  "text": "Thomas Naughton married Margaret Hanly in the Catholic parish of Adare on 27 November 1859; their daughter Ellen was baptised here in 1863, and Margaret Naughton was born at Adare on 13 May 1872.",
  "src": [
   "marNH1859",
   "wrl5",
   "bMargaretN"
  ]
 },
 {
  "name": "Knocknagashel West",
  "sub": "Knocknagoshel, Co. Kerry, Ireland",
  "lat": 52.3344,
  "lng": -9.3997,
  "approx": false,
  "branch": "roche",
  "people": [
   18,
   19,
   9,
   36,
   79
  ],
  "years": "1853–1922",
  "text": "Griffith’s Valuation (1853) shows Joseph Connell holding lots 17 and 18 here (and lot 6 in Knocknagashel East) and Johanna Long holding lots 45–46, about 61 acres. David J. O’Connell farmed here with Julia (O’Connor) in 1901 and 1911, with nine children, Mary among them, and Mary gave Knocknagoshel as her home when she sailed in 1922.",
  "src": [
   "griffKnock",
   "kgv1",
   "kgv2",
   "ker1901",
   "ker1911",
   "arr1922"
  ]
 },
 {
  "name": "Knocknagashel Village",
  "sub": "Knocknagoshel, Co. Kerry, Ireland",
  "lat": 52.3233,
  "lng": -9.3827,
  "approx": false,
  "branch": "roche",
  "people": [
   38,
   39,
   79,
   19,
   18
  ],
  "years": "1869–1924",
  "text": "Julia O’Connor was born at Knocknagashel on 19 May 1869 to David Connor and Julia Long; in 1901 the widowed Julia O’Connor, 59, farmed in Knocknagashel Village with three sons and her mother Johanna Long, 94. In 1916 a David O’Connell of Knocknagoshel signed the petition to make it a parish separate from Brosna.",
  "src": [
   "bJuliaOC",
   "kerLong1901",
   "kdJulia",
   "kerPet"
  ]
 },
 {
  "name": "Brosna",
  "sub": "Co. Kerry, Ireland",
  "lat": 52.312,
  "lng": -9.2662,
  "approx": false,
  "branch": "roche",
  "people": [
   36,
   37,
   18
  ],
  "years": "1867–1916",
  "text": "David Connell, son of Joseph Connell and Mary Horan, was born on 8 July 1867 and baptised at Brosna; Knocknagoshel belonged to Brosna parish until 1916, so the family’s baptisms are in the Brosna registers.",
  "src": [
   "bDavidOC",
   "kerPet"
  ]
 },
 {
  "name": "Tramore",
  "sub": "Co. Waterford, Ireland",
  "lat": 52.1836,
  "lng": -7.1496,
  "approx": false,
  "branch": "kent",
  "people": [
   63
  ],
  "years": "before c.1870",
  "text": "A 1929 Hastings News article on Richard Dunn’s 78th birthday says his first wife, Mary O’Brien, was “from Traymoore, County Waterford”, almost certainly Tramore. Richard was born in County Waterford in 1851; his town is not recorded.",
  "src": [
   "hn1929",
   "obRichardDunn"
  ]
 },
 {
  "name": "Castlerea",
  "sub": "Co. Roscommon, Ireland",
  "lat": 53.7616,
  "lng": -8.4858,
  "approx": false,
  "branch": "kent",
  "people": [
   112,
   113
  ],
  "years": "before c.1850",
  "text": "Possible origin only: in 1860 the elder Kents were servants in the house of Rev. John McDermott at White Creek, New York, whose birthplace was written “Castleray”, and the census taker dittoed it for them.",
  "src": [
   "kent1860wc"
  ]
 },
 {
  "name": "Schaghticoke",
  "sub": "Rensselaer County, New York",
  "lat": 42.8944,
  "lng": -73.5872,
  "approx": false,
  "branch": "kent",
  "people": [
   112,
   113,
   56
  ],
  "years": "c.1850–1855",
  "text": "The 1855 state census lists John Kent, 56, “Father”, his wife Margaret, John Kent Jr., 24, shoemaker, and Bridget, Patrick and Thomas, all born in Ireland and five years in the town.",
  "src": [
   "kent1855",
   "wk5"
  ]
 },
 {
  "name": "Easton",
  "sub": "Washington County, New York",
  "lat": 42.9934,
  "lng": -73.5523,
  "approx": false,
  "branch": "kent",
  "people": [
   56,
   57
  ],
  "years": "1860",
  "text": "The 1860 census finds John Kent, 28, shoemaker, and Mary, 30, with their children John, Thomas and Delia at Easton.",
  "src": [
   "kent1860"
  ]
 },
 {
  "name": "White Creek",
  "sub": "Washington County, New York",
  "lat": 42.9701,
  "lng": -73.2912,
  "approx": false,
  "branch": "kent",
  "people": [
   112,
   113
  ],
  "years": "1860–1874",
  "text": "In 1860 John Kent, 60, Margaret, 56, Bridget and Thomas worked in the household of Rev. John McDermott at White Creek; in 1870 the widowed Margaret headed a household here with her daughter Bridget Doyle’s family.",
  "src": [
   "kent1860wc",
   "wk1"
  ]
 },
 {
  "name": "Eagle Bridge",
  "sub": "Hoosick / White Creek, New York",
  "lat": 42.9501,
  "lng": -73.3962,
  "approx": false,
  "branch": "kent",
  "people": [
   112,
   113,
   56
  ],
  "years": "1865",
  "text": "In June 1865 John Kent Sr. lived in a $700 frame house at White Creek ED 1 (Eagle Bridge) with Margaret, “mother of 12 children”. On 18 August 1865 his son John, a Hoosick Falls shoemaker, was killed by the Troy & Boston express just above Eagle Bridge, and John Sr. died ten days later, aged 76.",
  "src": [
   "wk1",
   "tdt1865",
   "wk2"
  ]
 },
 {
  "name": "Cambridge",
  "sub": "Washington County, New York",
  "lat": 43.0281,
  "lng": -73.3812,
  "approx": false,
  "branch": "kent",
  "people": [
   112,
   113
  ],
  "years": "1865–1874",
  "text": "John Kent Sr. (d. 1865, aged 76) and Margaret (d. 1874, aged 67) are buried at St. Patrick’s Cemetery, Cambridge, Section C, Row 11.",
  "src": [
   "wk2",
   "wk3"
  ]
 },
 {
  "name": "Hoosick Falls",
  "sub": "Rensselaer County, New York",
  "lat": 42.9007,
  "lng": -73.3516,
  "approx": false,
  "branch": "kent",
  "people": [
   56,
   57,
   28,
   29
  ],
  "years": "1865–1891",
  "text": "John Kent, shoemaker, was at Hoosick by 1865; his widow Mary (Kelly) kept house at Hoosick Falls in 1880 with her son Patrick, 19, a moulder, and died there in 1889. Patrick and Minnie Kent’s first sons were born here (1888/89 and 1891), and the family stone at St. Mary’s reads “John Kent 1830–1865; Mary his wife 1829–1889”.",
  "src": [
   "kent1865",
   "wk6",
   "kentStone",
   "dThomasKent",
   "dJamesKent"
  ]
 },
 {
  "name": "1247 Park Avenue",
  "sub": "Manhattan, New York City",
  "lat": 40.7867,
  "lng": -73.9516,
  "approx": false,
  "branch": "kent",
  "people": [
   28,
   29
  ],
  "years": "1901",
  "text": "Patrick Kent, a New York City policeman, died here on 9 July 1901, leaving Minnie with seven young children.",
  "src": [
   "dPatrickKent"
  ]
 },
 {
  "name": "Washington Heights",
  "sub": "Upper Manhattan, New York City",
  "lat": 40.846,
  "lng": -73.936,
  "approx": false,
  "branch": "kent",
  "people": [
   29,
   14,
   30,
   31,
   15
  ],
  "years": "1915–1929",
  "text": "The Kents and Ladicks lived a few blocks apart: Albert and Helen Ladick at 185 Audubon Avenue (1915), and Minnie Kent with Francis, John F. and Mary L. at 510 West 171st Street (1924 voter list). Dr. Francis E. Kent was at 601 West 190th Street in 1929.",
  "src": [
   "trow1915",
   "vote1924",
   "col1923",
   "amd1929"
  ]
 },
 {
  "name": "Columbia College",
  "sub": "Morningside Heights, Manhattan",
  "lat": 40.8075,
  "lng": -73.9626,
  "approx": false,
  "branch": "kent",
  "people": [
   14
  ],
  "years": "1923",
  "text": "Francis Eugene Kent took his A.B. at Columbia College in 1923.",
  "src": [
   "col1923",
   "cct1961"
  ]
 },
 {
  "name": "Roosevelt Hospital",
  "sub": "Midtown West, Manhattan",
  "lat": 40.77,
  "lng": -73.987,
  "approx": false,
  "branch": "kent",
  "people": [
   14
  ],
  "years": "c.1938",
  "text": "Dr. Francis E. Kent was an assistant surgeon in the outpatient department of Roosevelt Hospital (American Medical Directory).",
  "src": [
   "amdyonk"
  ]
 },
 {
  "name": "Long Island College Hospital",
  "sub": "Cobble Hill, Brooklyn",
  "lat": 40.69,
  "lng": -73.9975,
  "approx": false,
  "branch": "kent",
  "people": [
   14
  ],
  "years": "1926",
  "text": "Francis Eugene Kent graduated in medicine from Long Island College Hospital in the class of 1926.",
  "src": [
   "lich",
   "amd1929"
  ]
 },
 {
  "name": "Cliff Street",
  "sub": "Lower Manhattan, New York City",
  "lat": 40.7086,
  "lng": -74.005,
  "approx": false,
  "branch": "kent",
  "people": [
   58
  ],
  "years": "1860",
  "text": "James Purfield was naturalized in the New York Court of Common Pleas on 17 September 1860, giving his address as 27 Cliff Street (probable match).",
  "src": [
   "wp1"
  ]
 },
 {
  "name": "Ellis Island",
  "sub": "New York Harbor",
  "lat": 40.6995,
  "lng": -74.0396,
  "approx": false,
  "branch": "roche",
  "people": [
   9,
   8
  ],
  "years": "1922–1926",
  "text": "Mary O’Connell, 18, of Knocknagoshel, landed at Ellis Island from the Centennial State on 20 March 1922, going to her cousin Mrs Nellie Brosnahan. Patrick Roche, 23, labourer of Croom, arrived at New York on the Cedric on 20 April 1926.",
  "src": [
   "arr1922",
   "cedric1926"
  ]
 },
 {
  "name": "West 102nd Street",
  "sub": "Manhattan Valley, New York City",
  "lat": 40.7975,
  "lng": -73.9655,
  "approx": false,
  "branch": "roche",
  "people": [
   8
  ],
  "years": "1926",
  "text": "Patrick Roche’s destination in April 1926: his uncle Thomas Roche at 126 West 102nd Street.",
  "src": [
   "cedric1926"
  ]
 },
 {
  "name": "St Ignatius Loyola",
  "sub": "Park Avenue, Upper East Side, Manhattan",
  "lat": 40.7795,
  "lng": -73.9578,
  "approx": false,
  "branch": "roche",
  "people": [
   8,
   9
  ],
  "years": "1929",
  "text": "Patrick Roche and Mary O’Connell married at St Ignatius Loyola, 980 Park Avenue, on 10 February 1929; Mary was then living at 1109 Madison Avenue.",
  "src": [
   "mar1929"
  ]
 },
 {
  "name": "Mott Haven",
  "sub": "South Bronx, New York City",
  "lat": 40.8097,
  "lng": -73.9227,
  "approx": true,
  "branch": "roche",
  "people": [
   8
  ],
  "years": "1929",
  "text": "At his 1929 marriage Patrick Roche, labourer, gave his address as 351 East 136th (or 138th) Street, in Mott Haven.",
  "src": [
   "mar1929"
  ]
 },
 {
  "name": "East Harlem",
  "sub": "Manhattan, New York City",
  "lat": 40.8026,
  "lng": -73.9365,
  "approx": false,
  "branch": "roche",
  "people": [
   8
  ],
  "years": "1942",
  "text": "Patrick Roche’s 1942 draft card gives 186 East 123rd Street and his work at the Riverside Coal Yard, 144th Street and the Harlem River.",
  "src": [
   "draftPR"
  ]
 },
 {
  "name": "Washington Avenue, Tremont",
  "sub": "Bronx, New York City",
  "lat": 40.8527,
  "lng": -73.893,
  "approx": true,
  "branch": "roche",
  "people": [
   8,
   9,
   4
  ],
  "years": "1940–1950",
  "text": "The 1940 census finds Patrick, Mary, Thomas, 10, and Marion, 9, in the Bronx. In 1950 Mary T. Roche, separated, a nurse’s helper, lived at 2170 Washington Avenue with Thomas P., 20, an office worker at a broadcasting company, and Marion, 19.",
  "src": [
   "cen1940roche",
   "cen1950"
  ]
 },
 {
  "name": "Kingsbridge Heights",
  "sub": "Bronx, New York City",
  "lat": 40.8712,
  "lng": -73.9033,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6,
   7
  ],
  "years": "1952–1962",
  "text": "Paul La Salle and Rosemary Kent took out their marriage licence in the Bronx in 1952 (no. 4622); Archdiocese of New York baptism registers give their address as 2629 Sedgwick Avenue from 1954 to 1962.",
  "src": [
   "mar"
  ]
 },
 {
  "name": "Carpenter Avenue, Williamsbridge",
  "sub": "Bronx, New York City",
  "lat": 40.8885,
  "lng": -73.8607,
  "approx": true,
  "branch": "kent",
  "people": [
   29
  ],
  "years": "1908–1934",
  "text": "Mary (Minnie) Kent died at 4004 Carpenter Avenue on 11 March 1934; her mother Ellen Purfield had also died in the Bronx, on 17 May 1908.",
  "src": [
   "dMaryKent",
   "dEllenP"
  ]
 },
 {
  "name": "East 239th Street, Wakefield",
  "sub": "Bronx, New York City",
  "lat": 40.8993,
  "lng": -73.8582,
  "approx": true,
  "branch": "kent",
  "people": [
   62
  ],
  "years": "1940",
  "text": "Richard Dunn, gardener, died at 305 East 239th Street on 12 January 1940, aged 88, attended by Dr. Francis E. Kent; he is buried at St. Joseph’s Cemetery, Yonkers.",
  "src": [
   "dRichardDunn"
  ]
 },
 {
  "name": "Calvary Cemetery",
  "sub": "Queens, New York City",
  "lat": 40.7332,
  "lng": -73.931,
  "approx": false,
  "branch": "kent",
  "people": [
   58,
   59,
   29
  ],
  "years": "1876–1934",
  "text": "The Purfield stone reads “James Purfield died June 1, 1876 aged 39; Ellen his wife died May 17, 1908 aged 65”, with infant daughters Annie and Nellie; Mary (Purfield) Kent was buried at Calvary in 1934.",
  "src": [
   "purfStone",
   "dMaryKent"
  ]
 },
 {
  "name": "Newark",
  "sub": "Essex County, New Jersey",
  "lat": 40.7357,
  "lng": -74.1724,
  "approx": false,
  "branch": "kent",
  "people": [
   58,
   59,
   29
  ],
  "years": "1863",
  "text": "Mary Anne Purfield was born in Newark on 4 December 1863 and baptised at St Patrick’s Pro-Cathedral on Christmas Day; her parents James Purfield and Ellen Cronin lived in Newark in the 1860s.",
  "src": [
   "bapMaryP",
   "dMaryKent"
  ]
 },
 {
  "name": "Jersey City",
  "sub": "Hudson County, New Jersey",
  "lat": 40.7178,
  "lng": -74.0431,
  "approx": false,
  "branch": "kent",
  "people": [
   58,
   59
  ],
  "years": "1876",
  "text": "James Purfield died at 218 Scott Street, Jersey City, on 1 June 1876.",
  "src": [
   "wp2",
   "purfStone"
  ]
 },
 {
  "name": "Bayonne",
  "sub": "Hudson County, New Jersey",
  "lat": 40.6687,
  "lng": -74.1143,
  "approx": false,
  "branch": "kent",
  "people": [
   62,
   63
  ],
  "years": "c.1870–1873",
  "text": "Richard Dunn worked as a gardener at Bayonne for about three years and there “met and married his first wife, Miss Mary O’Brien” (Hastings News, 1929).",
  "src": [
   "hn1929",
   "obRichardDunn"
  ]
 },
 {
  "name": "Dover",
  "sub": "Morris County, New Jersey",
  "lat": 40.884,
  "lng": -74.5621,
  "approx": false,
  "branch": "lasalle",
  "people": [
   24,
   12
  ],
  "years": "1910",
  "text": "The 1910 census finds George Lozlle with his son Philip, 18, at Dover, New Jersey.",
  "src": [],
  "ref": "FamilySearch tree harvest (work/agents/familysearch), 1910 US census"
 },
 {
  "name": "Hastings-on-Hudson",
  "sub": "Westchester County, New York",
  "lat": 40.9945,
  "lng": -73.879,
  "approx": false,
  "branch": "kent",
  "people": [
   62,
   63,
   31
  ],
  "years": "1868–1940",
  "text": "Richard Dunn came to Hastings about 1868, aged 17, and worked in the marble quarry, then spent sixty years as a gardener and estate superintendent here, 25 of them on the Robert Behr estate. Helen Gertrude Dunn was born here on 7 August 1877, and in 1891 Richard “and Mary his wife” sold six Hastings building lots to Maurice Dunn.",
  "src": [
   "hn1929",
   "obRichardDunn",
   "ssHelenD",
   "deed1891",
   "cen1880dunn"
  ]
 },
 {
  "name": "Yonkers",
  "sub": "Westchester County, New York",
  "lat": 40.9312,
  "lng": -73.8988,
  "approx": false,
  "branch": "lasalle",
  "people": [
   12,
   13,
   6
  ],
  "years": "c.1929–2016",
  "text": "The 1930 census finds Phillip J. LaSalle, Mary and their children, Paul, 7, among them, in Yonkers; Philip Jr. went to Roosevelt High School, and Philip died here on 19 May 1967 after 38 years in the city. Paul is buried at St. Mary’s Cemetery, Yonkers.",
  "src": [
   "cen1930ls",
   "hs1950b",
   "hs1967",
   "obPL"
  ]
 },
 {
  "name": "McLean Avenue, Yonkers",
  "sub": "Westchester County, New York",
  "lat": 40.904,
  "lng": -73.865,
  "approx": true,
  "branch": "kent",
  "people": [
   14,
   15,
   7
  ],
  "years": "1938–1948",
  "text": "Dr. Francis E. Kent practised at 928 McLean Avenue by 1938 and registered for the 1942 draft from Yonkers; the New York Times gives the family home in 1948 as 19 Heights Drive, Yonkers.",
  "src": [
   "amdyonk",
   "draft1942",
   "nyt1948a"
  ]
 },
 {
  "name": "Crestwood",
  "sub": "Yonkers, Westchester County, New York",
  "lat": 40.9579,
  "lng": -73.8207,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6,
   7
  ],
  "years": "c.1964–2016",
  "text": "Paul and Rosemary LaSalle lived in Crestwood from the mid-1960s; Annunciation parish gave Paul its Gabriel Award in 2010 and held his funeral Mass in 2016, and the parish school remembers Rosemary.",
  "src": [
   "award",
   "fagPL",
   "school"
  ]
 },
 {
  "name": "Holy Mount Cemetery",
  "sub": "Eastchester, Westchester County, New York",
  "lat": 40.9645,
  "lng": -73.8037,
  "approx": false,
  "branch": "lasalle",
  "people": [
   12
  ],
  "years": "1950–1967",
  "text": "Philip J. LaSalle was buried at Holy Mount Cemetery in 1967, as his son Philip Jr. had been in 1950.",
  "src": [
   "hs1967",
   "hs1950b"
  ],
  "relatives": [
   "Philip J. LaSalle Jr. (brother of 6)"
  ]
 },
 {
  "name": "Gate of Heaven Cemetery",
  "sub": "Hawthorne, Westchester County, New York",
  "lat": 41.0881,
  "lng": -73.7954,
  "approx": false,
  "branch": "roche",
  "people": [
   5,
   4
  ],
  "years": "2005–2020",
  "text": "Agnes Roche, 72, was buried here on 10 February 2005, and Thomas P. Roche, 91, in the same grave in December 2020 (Section 24, Block 2, Row 62).",
  "src": [
   "goh"
  ]
 },
 {
  "name": "Croton Falls",
  "sub": "Westchester County, New York",
  "lat": 41.3481,
  "lng": -73.6622,
  "approx": false,
  "branch": "begley",
  "people": [
   5
  ],
  "years": "1989",
  "text": "Mary (Begley) McGeever’s 1989 obituary names her sister “Agnes Roche of Croton Falls”.",
  "src": [
   "mhp1989"
  ]
 },
 {
  "name": "Melville",
  "sub": "Suffolk County, New York",
  "lat": 40.7836,
  "lng": -73.4076,
  "approx": false,
  "branch": "roche",
  "people": [
   4
  ],
  "years": "2020",
  "text": "Thomas P. Roche, 91, “of Melville, NY”, died on 4 December 2020 (cemetery and Find a Grave record).",
  "src": [
   "goh"
  ]
 },
 {
  "name": "Amityville",
  "sub": "Suffolk County, New York",
  "lat": 40.679,
  "lng": -73.4171,
  "approx": false,
  "branch": "kent",
  "people": [
   30,
   31,
   15
  ],
  "years": "1926–1967",
  "text": "The Ladicks had moved to Amityville by 1926; their daughter Alberta married at St. Martin of Tours here in 1937, with her sister Helen Ladick Kent as witness. Albert (d. 1944), Helen G. (d. 1967) and their daughter Helen Kent are buried in the Ladick plot at Trinity R.C. Cemetery, North Amityville.",
  "src": [
   "mar1937",
   "nysdi1944",
   "fagAL",
   "fagHG",
   "fagHK"
  ]
 },
 {
  "name": "Port Chester",
  "sub": "Town of Rye, Westchester County, New York",
  "lat": 41.0018,
  "lng": -73.6657,
  "approx": false,
  "branch": "lasalle",
  "people": [
   24,
   25,
   12
  ],
  "years": "1896–1900",
  "text": "In 1900 George Lazell, born February 1866 in Vermont, his wife “Lerna” and their sons George, 13, and Phillip, 8, lived at Port Chester; in 1896 a Civil War pension was granted to the “minor of Philip Loeselle, Port Chester”.",
  "src": [
   "lqCen1900",
   "pensionPL"
  ]
 },
 {
  "name": "Cohoes",
  "sub": "Albany County, New York",
  "lat": 42.7742,
  "lng": -73.7001,
  "approx": false,
  "branch": "lasalle",
  "people": [
   12,
   24,
   25
  ],
  "years": "1891",
  "text": "Philip Joseph LaSalle (Loselle) was born at Cohoes, a mill town with a large French-Canadian community, on 8 November 1891, as his World War I draft registration records.",
  "src": [
   "fsPhilip"
  ]
 },
 {
  "name": "Troy",
  "sub": "Rensselaer County, New York",
  "lat": 42.7284,
  "lng": -73.6918,
  "approx": false,
  "branch": "lasalle",
  "people": [
   12,
   13,
   24,
   25
  ],
  "years": "1913–1951",
  "text": "Philip J. LaSalle and Mary Mae Keefe married at Troy on 2 February 1913. George LaSalle died in Troy on 22 December 1941 and was buried in St. Mary’s Cemetery; Delina, who “came to Troy as a young girl”, died here in August 1951.",
  "src": [
   "fsPhilip",
   "lqDeath",
   "ttr1941",
   "ttr1951"
  ]
 },
 {
  "name": "Green Island",
  "sub": "Albany County, New York",
  "lat": 42.7444,
  "lng": -73.6915,
  "approx": false,
  "branch": "lasalle",
  "people": [
   24,
   25
  ],
  "years": "1930",
  "text": "George and Delina were living at Green Island at the 1930 census, near their daughter Maude Dunphy.",
  "src": [],
  "ref": "site/research.js details #25 (1930 US census)"
 },
 {
  "name": "Lansingburgh",
  "sub": "Troy, Rensselaer County, New York",
  "lat": 42.7702,
  "lng": -73.6753,
  "approx": false,
  "branch": "lasalle",
  "people": [
   54,
   55,
   27
  ],
  "years": "1860",
  "text": "Possible: the 1860 census at Lansingburgh shows “Mickle” Grady, 30, a day labourer, Ellen, 30, Mary, 3, and Mickle, 9 months, a family that fits Mary Grady and her brother Michael.",
  "src": [
   "kgCen1860"
  ]
 },
 {
  "name": "Potsdam",
  "sub": "St. Lawrence County, New York",
  "lat": 44.6698,
  "lng": -74.9813,
  "approx": false,
  "branch": "lasalle",
  "people": [
   52,
   53,
   26,
   27,
   13,
   55
  ],
  "years": "c.1868–1918",
  "text": "The Keefes moved from Ipswich to Potsdam about 1868; Andrew worked for the Clarkson family and died here in 1908, and his son Edward, a stonecutter, married Mary Grady, whose daughter Mary Mae was born here on 11 February 1894. Edward died in 1901 (Old St Mary’s Cemetery, lot 50F); Mary kept house here with her mother Ellen until Ellen’s death in 1911, and died herself in 1918.",
  "src": [
   "kgCen1870",
   "wkg02",
   "kgCen1900",
   "kgCen1910",
   "kgDeathE",
   "wkg11",
   "kgDeathM",
   "fsMary"
  ]
 },
 {
  "name": "Canton",
  "sub": "St. Lawrence County, New York",
  "lat": 44.5956,
  "lng": -75.1691,
  "approx": false,
  "branch": "lasalle",
  "people": [
   55,
   27
  ],
  "years": "1870–1911",
  "text": "Ellen (Powers) Grady lived at Canton from 1870, keeping house for her widowed brother Morris Powers in 1880; her daughter Mary Grady was a dressmaker in Dr. Jonas Conkey’s household here in 1880. Ellen is buried at St. Mary’s, Canton.",
  "src": [
   "wkg01",
   "kgMichael",
   "wkg08"
  ]
 },
 {
  "name": "Oswegatchie",
  "sub": "near Ogdensburg, St. Lawrence County, New York",
  "lat": 44.6975,
  "lng": -75.4925,
  "approx": true,
  "branch": "lasalle",
  "people": [
   27
  ],
  "years": "1870",
  "text": "In 1870 Mary O’Grady, 13, was living at Oswegatchie with Edmund and Elizabeth Powers, probably her uncle and aunt.",
  "src": [],
  "ref": "site/research.js details #27 (1870 US census)"
 },
 {
  "name": "Massena",
  "sub": "St. Lawrence County, New York",
  "lat": 44.9301,
  "lng": -74.8922,
  "approx": false,
  "branch": "lasalle",
  "people": [
   13
  ],
  "years": "1977",
  "text": "Mary Mae (Keefe) LaSalle died at Massena on 19 September 1977.",
  "src": [
   "fsMary"
  ]
 },
 {
  "name": "Utica",
  "sub": "Oneida County, New York",
  "lat": 43.1009,
  "lng": -75.2327,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6
  ],
  "years": "1950",
  "text": "Paul’s older brother Philip J. LaSalle Jr., 29, of Yonkers, died at Faxton Hospital, Utica, on 5 September 1950 of burns from the Robinson Airlines crash of the day before.",
  "src": [
   "nysdi1950",
   "kdf1950",
   "hs1950b"
  ],
  "relatives": [
   "Philip J. LaSalle Jr. (brother of 6)"
  ]
 },
 {
  "name": "Ipswich",
  "sub": "Essex County, Massachusetts",
  "lat": 42.6793,
  "lng": -70.8412,
  "approx": false,
  "branch": "lasalle",
  "people": [
   52,
   53,
   26
  ],
  "years": "1855–c.1868",
  "text": "Andrew Keefe was 16 in Moses Kinsman’s Ipswich household in 1855, and he and Mary Cronin were both “of Ipswich” when they married; their son Edmund (Edward) was born here on 30 January 1858.",
  "src": [
   "wkg03",
   "kgMar1856",
   "kgBirth",
   "kgCen1865"
  ]
 },
 {
  "name": "Newburyport",
  "sub": "Essex County, Massachusetts",
  "lat": 42.8117,
  "lng": -70.8719,
  "approx": false,
  "branch": "lasalle",
  "people": [
   52,
   53
  ],
  "years": "1856",
  "text": "Andrew Keefe and Mary Cronin married at Newburyport on 14 January 1856; the record names his parents as Edmund and Mary Keif and hers as Cornelius and Catherine Cronin.",
  "src": [
   "kgMar1856"
  ]
 },
 {
  "name": "Rutland",
  "sub": "Rutland County, Vermont",
  "lat": 43.6106,
  "lng": -72.9726,
  "approx": false,
  "branch": "lasalle",
  "people": [
   98,
   99,
   49,
   48
  ],
  "years": "1844–1874",
  "text": "The 1850 census lists Francis Joslin (Gosselin), 44, and Sophia, 40, both born in Canada, with their children at Rutland. Maria Joslin married Philip (Loiselle), a shoemaker, here in August 1862, the month he enlisted in Co. K, 12th Vermont Infantry, and Rutland’s French Catholic church recorded their children George (1866) and Sophia Ada (1870).",
  "src": [
   "lqCen1850",
   "lqMar1862",
   "vt12roster",
   "wl1",
   "lqAda",
   "wl5"
  ]
 },
 {
  "name": "Pittsford",
  "sub": "Rutland County, Vermont",
  "lat": 43.7064,
  "lng": -73.0278,
  "approx": false,
  "branch": "lasalle",
  "people": [
   48,
   49,
   24
  ],
  "years": "1866–1870",
  "text": "George was born at Pittsford in February 1866 (town and French-church records; his mother Maria “of Pittsford”); the 1870 census lists Philip Lasell, 30, shoemaker, Maria, 26, Nellie, George, 4, and Elizabeth here.",
  "src": [
   "lqBirth",
   "wl1",
   "lqCen1870"
  ]
 },
 {
  "name": "Defences of Washington",
  "sub": "Washington, D.C. area",
  "lat": 38.88,
  "lng": -77.1,
  "approx": true,
  "branch": "lasalle",
  "people": [
   48
  ],
  "years": "1862–1863",
  "text": "Philip Loesel of Rutland served in Co. K, 12th Vermont Infantry, from October 1862 to July 1863, the regiment’s nine months in the defences of Washington.",
  "src": [
   "vt12roster",
   "pensionPL"
  ]
 },
 {
  "name": "Wallingford",
  "sub": "New Haven County, Connecticut",
  "lat": 41.457,
  "lng": -72.8231,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6
  ],
  "years": "2016",
  "text": "Paul A. LaSalle died at Wallingford, Connecticut, on 28 January 2016 (obituary).",
  "src": [
   "obPL"
  ]
 },
 {
  "name": "Kansas City",
  "sub": "Missouri",
  "lat": 39.0997,
  "lng": -94.5786,
  "approx": false,
  "branch": "lasalle",
  "people": [
   12,
   13,
   6
  ],
  "years": "1920–1923",
  "text": "The 1920 census finds Philip Laselle, 27, and Mary with their children in Kansas City (Ward 7). Paul was born in Missouri on 11 February 1923 (Army enlistment, 1930 census), in Kansas City according to the FamilySearch tree.",
  "src": [
   "enlPL",
   "cen1930ls",
   "fsPhilip"
  ]
 },
 {
  "name": "Ohio",
  "sub": "town not yet known",
  "lat": 40.2,
  "lng": -82.8,
  "approx": true,
  "branch": "lasalle",
  "people": [
   12,
   13
  ],
  "years": "1921",
  "text": "Philip J. LaSalle Jr. was born in Ohio on 25 May 1921 (Army enlistment, 1930 census); the town is not yet known.",
  "src": [
   "enlPJ",
   "cen1930ls"
  ],
  "relatives": [
   "Philip J. LaSalle Jr. (brother of 6)"
  ]
 },
 {
  "name": "Austin Dam",
  "sub": "Austin, Travis County, Texas",
  "lat": 30.2952,
  "lng": -97.7856,
  "approx": false,
  "branch": "lasalle",
  "people": [
   12
  ],
  "years": "1939–1940",
  "text": "In 1940 Phillip LaSalle, 48, born in New York, was a lodger in Austin with his son Phillip, 18. A 1939 article on rebuilding the Austin Dam names a “Philip La Salle, job engineer” of The Foundation Company (possible match), and Philip Jr. later attended the University of Texas.",
  "src": [
   "austin1939",
   "hs1950b"
  ]
 },
 {
  "name": "Korea",
  "sub": "Korea (US Army, 1945)",
  "lat": 37.5665,
  "lng": 126.978,
  "approx": true,
  "branch": "lasalle",
  "people": [
   6
  ],
  "years": "1945",
  "text": "In 1945 the Herald Statesman reported Paul Anthony LaSalle promoted to staff sergeant with the Army medical service in Korea, after three years’ service.",
  "src": [
   "hs1945"
  ]
 },
 {
  "name": "Détroit",
  "sub": "Fort Pontchartrain, Michigan",
  "lat": 42.3314,
  "lng": -83.0458,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3194,
   3195
  ],
  "years": "1710",
  "text": "Martin Cirier, from Argenteuil, married Marie-Anne Beaune at Détroit on 12 June 1710.",
  "src": [
   "ng34"
  ]
 },
 {
  "name": "Québec",
  "sub": "Québec City, Quebec, Canada",
  "lat": 46.8128,
  "lng": -71.206,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6278,
   6279,
   3139,
   3136,
   3137,
   3140,
   3141,
   1570,
   6316,
   6317,
   6374,
   6375,
   6396,
   6397,
   3156,
   3159
  ],
  "years": "1619–1758",
  "text": "Abraham Martin arrived here in 1619 and died here in 1664; Gabriel Gosselin married Françoise Lelièvre here on 18 August 1653, and Charles Allaire married Catherine Fièvre in 1663. Nicolas Godbout died here in 1674, Jean Baudet landed in 1664, and the filles du roi Marie Grandin (1670) and Catherine Clérice (1671) married Jean Baudet and Jacques Lussier at Notre-Dame de Québec.",
  "src": [
   "nf16",
   "wq21",
   "nf5",
   "nf7",
   "nf12",
   "nf10",
   "ng22",
   "ng9",
   "wq22",
   "ng39",
   "wq27",
   "ng18",
   "ng23"
  ]
 },
 {
  "name": "Saint-Pierre, Île d’Orléans",
  "sub": "Île d’Orléans, Quebec, Canada",
  "lat": 46.8875,
  "lng": -71.0749,
  "approx": false,
  "branch": "lasalle",
  "people": [
   1568,
   1569,
   3138,
   3136,
   3137
  ],
  "years": "1683–1699",
  "text": "Ignace Gosselin, son of the immigrant Gabriel, married Marie-Anne Ratté at Saint-Pierre on 23 November 1683, and her father Jacques Ratté died here in 1699. Gabriel Gosselin and Françoise Lelièvre had settled on the island, where Gabriel died in 1697.",
  "src": [
   "lqT1683",
   "nf5",
   "nf15",
   "lqOrigin"
  ]
 },
 {
  "name": "Saint-Laurent, Île d’Orléans",
  "sub": "Île d’Orléans, Quebec, Canada",
  "lat": 46.8602,
  "lng": -71.0065,
  "approx": false,
  "branch": "lasalle",
  "people": [
   784,
   785,
   3141,
   3142,
   6312,
   6314
  ],
  "years": "1670–1717",
  "text": "Joseph Gosselin married Françoise Godbout at Saint-Laurent on 25 November 1710. Marie-Marthe Bourgoin (1682), Isaac Pasquier dit Lavallée (1702, granted land near the church in 1670) and Jean Lemelin (1717) died here, and Louis Colombe settled here.",
  "src": [
   "lqT1710",
   "nf13",
   "nf14",
   "ng19",
   "wq11",
   "ng21"
  ]
 },
 {
  "name": "Sainte-Famille, Île d’Orléans",
  "sub": "Île d’Orléans, Quebec, Canada",
  "lat": 46.9729,
  "lng": -70.9627,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3156
  ],
  "years": "1673",
  "text": "Charles Paquet was born at Sainte-Famille on 25 March 1673.",
  "src": [
   "ng18"
  ]
 },
 {
  "name": "Saint-François, Île d’Orléans",
  "sub": "Île d’Orléans, Quebec, Canada",
  "lat": 47.0019,
  "lng": -70.8129,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3158,
   3159,
   6318,
   6319
  ],
  "years": "1679–1709",
  "text": "Anne Labbé was born here on 17 July 1679 and married Jean-François Allaire here in 1694; her father Pierre Labbé dit Lacroix, a Carignan soldier, died here in 1709.",
  "src": [
   "ng22",
   "ng23"
  ]
 },
 {
  "name": "Château-Richer",
  "sub": "Côte-de-Beaupré, Quebec, Canada",
  "lat": 46.9711,
  "lng": -71.0177,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6312,
   6313
  ],
  "years": "1670",
  "text": "Isaac Pasquier dit Lavallée married Élisabeth Meusnier at Château-Richer on 30 June 1670.",
  "src": [
   "ng19",
   "wq11"
  ]
 },
 {
  "name": "Sainte-Anne-de-Beaupré",
  "sub": "Côte-de-Beaupré, Quebec, Canada",
  "lat": 47.0261,
  "lng": -70.9253,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6313,
   12626,
   12627,
   6312,
   12638,
   12639
  ],
  "years": "1656–1702",
  "text": "Élisabeth Meunier was born at Sainte-Anne on 17 February 1656, and her marriage contract with Isaac Pasquier was signed at her parents’ home here in 1670; her mother Françoise Fafard died at Beaupré in 1702.",
  "src": [
   "ng20",
   "wq11"
  ]
 },
 {
  "name": "Beauport",
  "sub": "Québec City, Quebec, Canada",
  "lat": 46.8983,
  "lng": -71.2063,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6315
  ],
  "years": "1696",
  "text": "Jeanne-Marguerite Boucault, from Saint-Germain in Paris, died at Beauport on 25 January 1696.",
  "src": [
   "ng21",
   "wq23"
  ]
 },
 {
  "name": "Beaumont",
  "sub": "Bellechasse, Quebec, Canada",
  "lat": 46.8294,
  "lng": -71.0105,
  "approx": false,
  "branch": "lasalle",
  "people": [
   1578,
   1579,
   3158,
   1580,
   1581,
   3160,
   790,
   791,
   395
  ],
  "years": "1696–1755",
  "text": "Charles Paquet dit Lavallée married Marie-Charlotte Allaire at Beaumont on 29 October 1725, and her father Jean-François Allaire died here in 1721. The possible Adam line also centres here: René Adam married Anne Maillou here in 1696, Ignace Adam remarried here in 1754, and the tree gives Charlotte Adam’s birth (c.1755) at Saint-Étienne de Beaumont.",
  "src": [
   "ng17",
   "ng22",
   "ng42",
   "wq7",
   "ng41"
  ]
 },
 {
  "name": "Saint-Vallier",
  "sub": "Bellechasse, Quebec, Canada",
  "lat": 46.8926,
  "lng": -70.8234,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3162
  ],
  "years": "1728",
  "text": "Michel Maillou (possible line) died at Saint-Vallier on 2 July 1728.",
  "src": [
   "ng42"
  ]
 },
 {
  "name": "Sillery",
  "sub": "Québec City, Quebec, Canada",
  "lat": 46.7798,
  "lng": -71.2502,
  "approx": false,
  "branch": "lasalle",
  "people": [
   1580
  ],
  "years": "1674",
  "text": "René Adam (possible line) was born at Sillery on 10 February 1674.",
  "src": [
   "ng42"
  ]
 },
 {
  "name": "Trois-Rivières",
  "sub": "Mauricie, Quebec, Canada",
  "lat": 46.3432,
  "lng": -72.5428,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6372,
   6373,
   6310,
   6311,
   6398,
   6399,
   3177,
   6347
  ],
  "years": "1658–1671",
  "text": "Pierre Pinot dit Laperle married Anne Boyer at Trois-Rivières on 14 May 1658, Jean Baudouin married Noëlle Landeau here on 12 August 1659, and Jean Gautier married Jeanne Petit here in 1671.",
  "src": [
   "ng8",
   "ng4",
   "ng39"
  ]
 },
 {
  "name": "Champlain",
  "sub": "Mauricie, Quebec, Canada",
  "lat": 46.4414,
  "lng": -72.3439,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3172,
   3173
  ],
  "years": "1681",
  "text": "Paul Desmarets married Marie Tétreau at Champlain on 14 October 1681.",
  "src": [
   "ng25"
  ]
 },
 {
  "name": "Cap-Santé",
  "sub": "Portneuf, Quebec, Canada",
  "lat": 46.6702,
  "lng": -71.7751,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3186,
   3187
  ],
  "years": "1689",
  "text": "Michel Pinot dit Laperle married Simone Baudet at Cap-Santé on 4 July 1689.",
  "src": [
   "ng7"
  ]
 },
 {
  "name": "Grondines",
  "sub": "Portneuf, Quebec, Canada",
  "lat": 46.5927,
  "lng": -72.0406,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3196
  ],
  "years": "1754",
  "text": "Pierre Gipoulon, from the diocese of Agen, died at Grondines on 25 July 1754.",
  "src": [
   "ng38"
  ]
 },
 {
  "name": "Lotbinière",
  "sub": "Chaudière-Appalaches, Quebec, Canada",
  "lat": 46.6121,
  "lng": -71.9358,
  "approx": true,
  "branch": "lasalle",
  "people": [
   6374
  ],
  "years": "1680",
  "text": "Jean Baudet was granted a concession of 10 by 30 arpents in the seigneurie of Lotbinière on 2 March 1680.",
  "src": [
   "ng9",
   "wq26"
  ]
 },
 {
  "name": "Montréal",
  "sub": "Ville-Marie, Quebec, Canada",
  "lat": 45.5046,
  "lng": -73.5562,
  "approx": false,
  "branch": "lasalle",
  "people": [
   12626,
   12627,
   6340,
   6341,
   6306,
   6307,
   3180,
   3181,
   3178,
   3175,
   6311,
   1584,
   792,
   6398,
   3153,
   25,
   3184,
   3179,
   3185,
   3188,
   3189,
   3177,
   6347,
   12638,
   12639
  ],
  "years": "1647–1867",
  "text": "Mathurin Meunier married Françoise Fafard here in 1647, Louis Guertin married Élisabeth Camus in 1659, Pierre Charron married the fille du roi Catherine Pillard in 1665, Étienne Trudeau married in 1667 and André Jarret de Beauregard married Marguerite Anthiaume at Notre-Dame in 1676. Michel Langevin remarried at Notre-Dame in 1747 and died here in 1757, and Delina LaSalle was born in Montreal in 1867 (her obituary).",
  "src": [
   "ng20",
   "ng13",
   "ng12",
   "nf27",
   "wq18",
   "wq17",
   "ng29",
   "wq14",
   "wq16",
   "wq1",
   "ng4",
   "wq19",
   "ttr1951"
  ]
 },
 {
  "name": "Pointe-aux-Trembles",
  "sub": "Montréal, Quebec, Canada",
  "lat": 45.6747,
  "lng": -73.5062,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6340,
   3182,
   3183
  ],
  "years": "1682–1687",
  "text": "Joseph Loisel married Jeanne Langlois at Pointe-aux-Trembles on 7 April 1682, and Louis Guertin dit Le Sabotier died here on 8 December 1687.",
  "src": [
   "ng30",
   "ng13"
  ]
 },
 {
  "name": "Longue-Pointe",
  "sub": "Montréal, Quebec, Canada",
  "lat": 45.579,
  "lng": -73.5384,
  "approx": true,
  "branch": "lasalle",
  "people": [
   1596,
   1597
  ],
  "years": "1733",
  "text": "Joseph Bachand dit Vertefeuille married Angélique Cirier at Longue-Pointe on 14 July 1733.",
  "src": [
   "ng33",
   "ng32"
  ]
 },
 {
  "name": "Pointe-Claire",
  "sub": "Montréal, Quebec, Canada",
  "lat": 45.4567,
  "lng": -73.8067,
  "approx": false,
  "branch": "lasalle",
  "people": [
   1597
  ],
  "years": "1714",
  "text": "Marie-Louise-Angélique Cirier was born at Pointe-Claire on 28 July 1714.",
  "src": [
   "ng34"
  ]
 },
 {
  "name": "Lachine",
  "sub": "Montréal, Quebec, Canada",
  "lat": 45.4351,
  "lng": -73.6838,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6390
  ],
  "years": "1687",
  "text": "Jean Beaune dit Lafranchise, a soldier of the Carignan-Salières Regiment, was buried at Lachine on 25 January 1687.",
  "src": [
   "ng35",
   "wq12"
  ]
 },
 {
  "name": "Saint-François, Île Jésus",
  "sub": "Laval, Quebec, Canada",
  "lat": 45.6639,
  "lng": -73.5839,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6386
  ],
  "years": "1715",
  "text": "Louis Lamoureux died at Saint-François, Île Jésus, on 25 February 1715.",
  "src": [
   "ng36"
  ]
 },
 {
  "name": "Longueuil",
  "sub": "Montérégie, Quebec, Canada",
  "lat": 45.5219,
  "lng": -73.4645,
  "approx": false,
  "branch": "lasalle",
  "people": [
   794,
   795
  ],
  "years": "1744",
  "text": "Joachim Tétreau dit Ducharme married Marie-Barbe Trudeau at Longueuil on 13 January 1744.",
  "src": [
   "nf33"
  ]
 },
 {
  "name": "Boucherville",
  "sub": "Montérégie, Quebec, Canada",
  "lat": 45.605,
  "lng": -73.4526,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3192,
   3193,
   1592,
   1593,
   796
  ],
  "years": "1693–1729",
  "text": "Nicolas Bachand dit Vertefeuille married Anne Lamoureux here on 4 December 1693; Joseph Jarret married Charlotte Pinault here on 21 November 1725, and their son Charles was baptised here in 1729.",
  "src": [
   "ng33",
   "ng6",
   "nf30"
  ]
 },
 {
  "name": "Varennes",
  "sub": "Montérégie, Quebec, Canada",
  "lat": 45.6835,
  "lng": -73.4363,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6396,
   6397,
   3198,
   3199,
   1598,
   1599,
   3175,
   3174,
   3179,
   3185
  ],
  "years": "1689–1738",
  "text": "Jacques Lussier bought a habitation at Varennes from René Gaultier de Varennes in 1689, and Catherine Clérice was buried here in 1715; their son Christophe married here in 1696. Marguerite Anthiaume died here in 1699 and Pierre Fontaine dit Bienvenue in 1738.",
  "src": [
   "ng39",
   "wq27",
   "ng37",
   "ng26"
  ]
 },
 {
  "name": "Verchères",
  "sub": "Montérégie, Quebec, Canada",
  "lat": 45.7728,
  "lng": -73.3554,
  "approx": false,
  "branch": "lasalle",
  "people": [
   98,
   99,
   196,
   197,
   198,
   199,
   392,
   393,
   394,
   395,
   396,
   397,
   786,
   788,
   789,
   3178,
   3154,
   3170,
   3174,
   3184,
   3190
  ],
  "years": "1692–1860",
  "text": "Home of the Gosselin line for a century: André Jarret de Beauregard died here in 1692, and Martin Foisy (1729), Jacques Coursolle (1732) and Louis Guertin (1745) died here. Gabriel Gosselin married Marie-Angélique Coursolle at Saint-François-Xavier de Verchères in 1758, François-Siméon Gosselin was baptised here in 1773 and buried here in 1860, and François-Xavier was baptised here in 1802 and married Sophie Langevin here in 1826.",
  "src": [
   "lqT1758",
   "lqBap1773",
   "lqBur1860",
   "lqBap1802",
   "lqMar1826",
   "nf23",
   "nf24",
   "nf28",
   "nf19",
   "ng3",
   "ng12",
   "ng26",
   "wq10",
   "wq14"
  ]
 },
 {
  "name": "Contrecoeur",
  "sub": "Montérégie, Quebec, Canada",
  "lat": 45.8574,
  "lng": -73.2374,
  "approx": false,
  "branch": "lasalle",
  "people": [
   1576,
   787,
   1574,
   1575,
   1584,
   1585
  ],
  "years": "1688–1724",
  "text": "Louis Chagnon was born here about 1688; Marguerite-Renée Monteil was baptised here on 23 July 1708, and her father René Sabourault dit Monteil died here in 1724. One index places Michel Langevin’s 1714 marriage to Marguerite Guertin here.",
  "src": [
   "nf25",
   "nf20",
   "nf21",
   "nf38"
  ]
 },
 {
  "name": "Saint-Sulpice",
  "sub": "Lanaudière, Quebec, Canada",
  "lat": 45.8266,
  "lng": -73.3581,
  "approx": false,
  "branch": "lasalle",
  "people": [
   1584,
   1594,
   1595
  ],
  "years": "c.1693–1729",
  "text": "Michel Langevin’s 1747 marriage act calls him “of the parish of St Sulpice”, probably this parish rather than Paris; Jean Charron and Madeleine Guertin’s children were baptised at Saint-Sulpice from 1716 to 1729.",
  "src": [
   "wq1",
   "wq3",
   "ng15"
  ]
 },
 {
  "name": "Saint-Charles-sur-Richelieu",
  "sub": "Montérégie, Quebec, Canada",
  "lat": 45.69,
  "lng": -73.1858,
  "approx": false,
  "branch": "lasalle",
  "people": [
   796,
   797
  ],
  "years": "1752",
  "text": "Charles Jarret dit Beauregard married Marie-Angélique Charron at Saint-Charles-sur-Richelieu on 15 February 1752.",
  "src": [
   "nf30",
   "nf29"
  ]
 },
 {
  "name": "La Présentation",
  "sub": "Montérégie, Quebec, Canada",
  "lat": 45.6656,
  "lng": -73.0498,
  "approx": false,
  "branch": "lasalle",
  "people": [
   398
  ],
  "years": "1821",
  "text": "Claude Jarret dit Beauregard was buried at La Présentation on 12 December 1821.",
  "src": [
   "nf29"
  ]
 },
 {
  "name": "Saint-Denis-sur-Richelieu",
  "sub": "Montérégie, Quebec, Canada",
  "lat": 45.7861,
  "lng": -73.1572,
  "approx": false,
  "branch": "lasalle",
  "people": [
   791
  ],
  "years": "1790",
  "text": "Ursule Lefebvre-Boulanger, wife of Ignace Adam, was buried at Saint-Denis-sur-Richelieu on 16 March 1790 (index; the Adam link is probable).",
  "src": [
   "wq8"
  ]
 },
 {
  "name": "Saint-Césaire",
  "sub": "Rouville, Quebec, Canada",
  "lat": 45.41,
  "lng": -73.0027,
  "approx": false,
  "branch": "lasalle",
  "people": [
   98,
   99
  ],
  "years": "c.1830s–1840",
  "text": "François-Xavier Gosselin and Sophie Langevin’s children were baptised at Verchères and Saint-Césaire until 1840, when the family left for Rutland, Vermont.",
  "src": [
   "lqCen1850",
   "wl5"
  ]
 },
 {
  "name": "Saint-Hyacinthe",
  "sub": "Montérégie, Quebec, Canada",
  "lat": 45.6275,
  "lng": -72.9406,
  "approx": false,
  "branch": "lasalle",
  "people": [
   48
  ],
  "years": "1841",
  "text": "Possible only: a Flavien Loiselle was baptised at Saint-Hyacinthe on 18 June 1841, son of Laurent-Justinien Loiselle and Marguerite Rémy dit Bellefleur, the best candidate yet for Philip (“Flavin”) Loiselle.",
  "src": [
   "wl3"
  ]
 },
 {
  "name": "Sorel",
  "sub": "Montérégie, Quebec, Canada",
  "lat": 46.0435,
  "lng": -73.1165,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6396
  ],
  "years": "1713",
  "text": "Jacques Lussier was buried at Saint-Pierre de Sorel on 12 June 1713.",
  "src": [
   "ng39"
  ]
 },
 {
  "name": "Combray",
  "sub": "Calvados, Normandy, France",
  "lat": 48.9499,
  "lng": -0.4385,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3136,
   6272,
   6273,
   12544,
   12545
  ],
  "years": "c.1621",
  "text": "Gabriel Gosselin was born here about 1621–24 (parish of Saint-Martin), son of Nicolas Gosselin and Marguerite Dubréal (Fichier Origine 241847).",
  "src": [
   "lqOrigin",
   "nf7"
  ]
 },
 {
  "name": "Nancy",
  "sub": "Lorraine, France",
  "lat": 48.6937,
  "lng": 6.1834,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3137,
   6274,
   6275,
   12550
  ],
  "years": "1606–1640",
  "text": "Françoise Lelièvre was baptised at Saint-Sébastien, Nancy, in 1632; her mother Georgette Clément was baptised here in 1606.",
  "src": [
   "nf8"
  ]
 },
 {
  "name": "Laleu",
  "sub": "La Rochelle, Aunis, France",
  "lat": 46.1701,
  "lng": -1.2023,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3138,
   6276,
   6277
  ],
  "years": "1630",
  "text": "Jacques Ratté was baptised at Laleu, La Rochelle, on 23 March 1630 (Fichier Origine 360073).",
  "src": [
   "nf15"
  ]
 },
 {
  "name": "La Rochelle",
  "sub": "Aunis, France",
  "lat": 46.1597,
  "lng": -1.1516,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3180,
   6360,
   6361,
   6373,
   12746,
   12747,
   6307,
   12614,
   12615,
   1572,
   3189
  ],
  "years": "1632–1709",
  "text": "Étienne Trudeau (baptised at Sainte-Marguerite, 1641), Anne Boyer (Notre-Dame-de-Cougnes, 1632) and the fille du roi Catherine Pillard came from La Rochelle; Pierre Coursolle, father of the immigrant Jacques, died here in 1709.",
  "src": [
   "ng29",
   "ng8",
   "wq17",
   "nf18",
   "nf19"
  ]
 },
 {
  "name": "Dieppe",
  "sub": "Normandy, France",
  "lat": 49.9246,
  "lng": 1.0791,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6278,
   6279
  ],
  "years": "1616–1630",
  "text": "Abraham Martin dit l’Écossais lived on the rue d’Écosse in Dieppe, where his sons Jean (1616) and Pierre (1630) were baptised at Saint-Jacques.",
  "src": [
   "nf16",
   "wq21"
  ]
 },
 {
  "name": "Berneval-le-Grand",
  "sub": "Normandy, France",
  "lat": 49.9573,
  "lng": 1.1888,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3140,
   6280,
   6281
  ],
  "years": "1635",
  "text": "Nicolas Godbout was baptised here on 18 May 1635 (Fichier Origine 241816).",
  "src": [
   "nf12"
  ]
 },
 {
  "name": "Paris",
  "sub": "Île-de-France, France",
  "lat": 48.8566,
  "lng": 2.3522,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3141,
   6282,
   6283,
   3175,
   6350,
   6351,
   6341,
   12682,
   12683,
   6366,
   12732,
   12733,
   6396,
   12792,
   12793,
   6397,
   12794,
   12795,
   6315,
   12630,
   12631,
   6344,
   3179,
   3185
  ],
  "years": "17th century",
  "text": "Many immigrants came from Paris: Marie-Marthe Bourgoin; Marguerite Anthiaume, whose widowed mother lived on the rue du Four in Saint-Sulpice; Élisabeth Camus, daughter of the physician Pierre Le Camus; Honoré Langlois, hatter; Jacques Lussier of Saint-Eustache; the fille du roi Catherine Clérice; and Jeanne-Marguerite Boucault of Saint-Germain.",
  "src": [
   "nf13",
   "wq16",
   "ng14",
   "ng31",
   "ng39",
   "wq27",
   "ng21",
   "ng25"
  ]
 },
 {
  "name": "Chartres",
  "sub": "Eure-et-Loir, France",
  "lat": 48.4439,
  "lng": 1.4881,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3142,
   6284,
   6285
  ],
  "years": "17th century",
  "text": "Jean Lemelin dit Tourangeau came from Chartres; his father Noël Lemelin was a master surgeon.",
  "src": [
   "nf14",
   "wq20"
  ]
 },
 {
  "name": "La Flotte",
  "sub": "Île de Ré, France",
  "lat": 46.1878,
  "lng": -1.327,
  "approx": false,
  "branch": "lasalle",
  "people": [
   786
  ],
  "years": "1705–1723",
  "text": "Jacques Coursolle was baptised at La Flotte on 1 December 1705 and came to New France in 1723.",
  "src": [
   "nf19",
   "nf17"
  ]
 },
 {
  "name": "Lugarde",
  "sub": "Cantal, France",
  "lat": 45.2878,
  "lng": 2.7615,
  "approx": false,
  "branch": "lasalle",
  "people": [
   1572,
   3144,
   3145
  ],
  "years": "1673",
  "text": "Pierre Coursolle, father of the immigrant Jacques, was born at Lugarde on 6 April 1673.",
  "src": [
   "nf18",
   "nf19"
  ]
 },
 {
  "name": "Saint-Saturnin",
  "sub": "Cantal, France",
  "lat": 45.2555,
  "lng": 2.7947,
  "approx": false,
  "branch": "lasalle",
  "people": [
   1573,
   3146,
   3147
  ],
  "years": "1674",
  "text": "Antoinette Roux, Jacques Coursolle’s mother, was born here in 1674; her father Jean Roux was a coppersmith.",
  "src": [
   "nf18",
   "nf19"
  ]
 },
 {
  "name": "Saint-Maurice-la-Clouère",
  "sub": "Vienne, Poitou, France",
  "lat": 46.3767,
  "lng": 0.4104,
  "approx": false,
  "branch": "lasalle",
  "people": [
   1574,
   3148,
   3149
  ],
  "years": "1676",
  "text": "René Sabourault dit Monteil was baptised here on 22 March 1676.",
  "src": [
   "nf21"
  ]
 },
 {
  "name": "Channay-sur-Lathan",
  "sub": "Indre-et-Loire, Touraine, France",
  "lat": 47.4802,
  "lng": 0.2644,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3150,
   6342
  ],
  "years": "17th century",
  "text": "Pierre Chicoine came from Channay-sur-Lathan in Touraine.",
  "src": [
   "nf22"
  ]
 },
 {
  "name": "La Haye-Descartes",
  "sub": "Indre-et-Loire, Touraine, France",
  "lat": 46.9741,
  "lng": 0.6995,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3152,
   6304,
   6305
  ],
  "years": "1638–1665",
  "text": "François Chagnon was baptised at Saint-Georges de La Haye on 8 July 1640 and sailed to Québec with the Carignan-Salières Regiment on L’Aigle d’Or in 1665.",
  "src": [
   "nf26",
   "wq13"
  ]
 },
 {
  "name": "Meaux",
  "sub": "Seine-et-Marne, France",
  "lat": 48.9583,
  "lng": 2.8774,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6306,
   12612,
   12613,
   3188
  ],
  "years": "1635",
  "text": "Pierre Charron was born on 21 October 1635 and baptised in the Protestant temple of Meaux; his father was a master tawer.",
  "src": [
   "nf27",
   "wq18"
  ]
 },
 {
  "name": "Salagnon",
  "sub": "Isère, Dauphiné, France",
  "lat": 45.6671,
  "lng": 5.3542,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3178,
   3184
  ],
  "years": "1642",
  "text": "André Jarret de Beauregard was baptised at Salagnon (Saint-Ferréol) on 9 August 1642, born near Vignieu.",
  "src": [
   "nf32",
   "wq14"
  ]
 },
 {
  "name": "Tessonnière",
  "sub": "Deux-Sèvres, Poitou, France",
  "lat": 46.8141,
  "lng": -0.2145,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3176,
   6346
  ],
  "years": "17th century",
  "text": "Louis Tétreau came from Tessonnière in Poitou (Fichier Origine 320087).",
  "src": [
   "nf35"
  ]
 },
 {
  "name": "Bossus-lès-Rumigny",
  "sub": "Ardennes, France",
  "lat": 49.8385,
  "lng": 4.2558,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3154,
   6308,
   6309
  ],
  "years": "1643",
  "text": "Martin Foisy dit Lafrenière was baptised at Saint-Martin, Bossus-lès-Rumigny, on 29 December 1643 and came to New France in 1661.",
  "src": [
   "ng3"
  ]
 },
 {
  "name": "Courcival",
  "sub": "Sarthe, France",
  "lat": 48.2307,
  "lng": 0.3929,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6310,
   12620,
   12621
  ],
  "years": "1635",
  "text": "Jean Baudouin was baptised at Saint-Brice, Courcival, on 27 May 1635 and came to New France in 1658.",
  "src": [
   "ng4"
  ]
 },
 {
  "name": "Jauzé",
  "sub": "Sarthe, France",
  "lat": 48.2116,
  "lng": 0.3767,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6311,
   12622,
   12623,
   3177,
   6347
  ],
  "years": "1638",
  "text": "Noëlle Landeau was baptised at Saint-Barthélemy, Jauzé, on 2 November 1638.",
  "src": [
   "ng4"
  ]
 },
 {
  "name": "Montaigu",
  "sub": "Vendée, France",
  "lat": 46.9762,
  "lng": -1.3122,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6312,
   12624,
   12625
  ],
  "years": "17th century",
  "text": "Isaac Pasquier dit Lavallée came from Saint-Jean de Montaigu (Tanguay) and reached Québec as a Carignan soldier in 1665.",
  "src": [
   "ng19",
   "wq11"
  ]
 },
 {
  "name": "Le Neubourg",
  "sub": "Eure, Normandy, France",
  "lat": 49.1496,
  "lng": 0.9042,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6314,
   12628,
   12629
  ],
  "years": "c.1641",
  "text": "Louis Colombe, born about 1641, came from Le Neubourg (Tanguay).",
  "src": [
   "ng21"
  ]
 },
 {
  "name": "Chantonnay",
  "sub": "Vendée, France",
  "lat": 46.6868,
  "lng": -1.0506,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6316,
   12632,
   12633
  ],
  "years": "1637",
  "text": "Charles Allaire was baptised at Saint-Philbert-du-Pont-Charrault (Chantonnay) on 2 August 1637 and came to New France in 1658.",
  "src": [
   "ng22"
  ]
 },
 {
  "name": "Niort",
  "sub": "Deux-Sèvres, Poitou, France",
  "lat": 46.3239,
  "lng": -0.4646,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6317,
   12634,
   12635,
   6394,
   12788,
   12789
  ],
  "years": "1643–1646",
  "text": "Jacques Antrade (baptised 1643) and the fille du roi Catherine Fièvre (baptised 1646) were both baptised at Saint-André, Niort.",
  "src": [
   "ng22",
   "ng38"
  ]
 },
 {
  "name": "La Ferté-Bernard",
  "sub": "Sarthe, France",
  "lat": 48.1861,
  "lng": 0.6555,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6318,
   12636,
   12637
  ],
  "years": "1643",
  "text": "Pierre Labbé dit Lacroix was baptised at Notre-Dame-des-Marais on 30 June 1643 and came to Canada as a Carignan soldier.",
  "src": [
   "ng23"
  ]
 },
 {
  "name": "Brie-sous-Matha",
  "sub": "Charente-Maritime, France",
  "lat": 45.82,
  "lng": -0.2492,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3162,
   3163,
   6324,
   6325,
   6326,
   6327,
   1581
  ],
  "years": "1640–1669",
  "text": "Possible line: Michel Maillou (baptised 1641) and Jeanne Mercier (1640) came from Brie-sous-Matha, and their daughter Anne crossed with them in 1669.",
  "src": [
   "ng42"
  ]
 },
 {
  "name": "Daumeray",
  "sub": "Maine-et-Loire, Anjou, France",
  "lat": 47.6886,
  "lng": -0.3564,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6340,
   12680,
   12681
  ],
  "years": "1625",
  "text": "Louis Guertin dit Le Sabotier was baptised at Saint-Martin, Daumeray, on 28 June 1625, and was a recruit of 1653 for Montréal.",
  "src": [
   "ng13"
  ]
 },
 {
  "name": "Orléans",
  "sub": "Loiret, France",
  "lat": 47.9031,
  "lng": 1.9085,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3174,
   6348,
   6349,
   12696,
   12697,
   12698,
   12699,
   6375,
   12750,
   12751
  ],
  "years": "1651–1668",
  "text": "Pierre Fontaine dit Bienvenue was baptised at Notre-Dame-de-Recouvrance, Orléans, on 26 February 1668; the fille du roi Marie Grandin came from the diocese of Orléans.",
  "src": [
   "ng26",
   "wq22"
  ]
 },
 {
  "name": "Decize",
  "sub": "Nièvre, France",
  "lat": 46.8284,
  "lng": 3.4616,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6362,
   12724,
   12725
  ],
  "years": "1617",
  "text": "Gilbert Barbier dit Minime was baptised at Saint-Aré, Decize, on 13 January 1617 and came to New France in 1642.",
  "src": [
   "ng29"
  ]
 },
 {
  "name": "Courseulles-sur-Mer",
  "sub": "Calvados, Normandy, France",
  "lat": 49.3299,
  "lng": -0.4567,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6364,
   12728,
   12729
  ],
  "years": "1618",
  "text": "Louis Loisel, master locksmith, was baptised at Saint-Germain, Courseulles-sur-Mer, on 2 June 1618 and came to New France in 1647.",
  "src": [
   "ng30"
  ]
 },
 {
  "name": "Châteauvillain",
  "sub": "Haute-Marne, France",
  "lat": 48.0362,
  "lng": 4.9175,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6365,
   12730,
   12731
  ],
  "years": "1626",
  "text": "Marguerite Charlot was baptised at Châteauvillain on 12 September 1626.",
  "src": [
   "ng30"
  ]
 },
 {
  "name": "Le Lude",
  "sub": "Sarthe, France",
  "lat": 47.6463,
  "lng": 0.1577,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6367,
   12734,
   12735
  ],
  "years": "1643",
  "text": "Marie Pontonnier was baptised at Saint-Vincent, Le Lude, on 22 January 1643 and came to New France in 1656.",
  "src": [
   "ng31"
  ]
 },
 {
  "name": "Le Mans",
  "sub": "Sarthe, France",
  "lat": 48.0074,
  "lng": 0.1968,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6372,
   12744,
   12745
  ],
  "years": "1625",
  "text": "Pierre Pinot dit Laperle was baptised at Saint-Ouen-des-Fossés, Le Mans, on 20 November 1625.",
  "src": [
   "ng8"
  ]
 },
 {
  "name": "Blanzay",
  "sub": "Vienne, Poitou, France",
  "lat": 46.202,
  "lng": 0.2552,
  "approx": true,
  "branch": "lasalle",
  "people": [
   6374,
   12748,
   12749
  ],
  "years": "c.1650",
  "text": "Jean Baudet came from “Blanzais” in the diocese of Poitiers, probably Blanzay.",
  "src": [
   "ng9",
   "wq26"
  ]
 },
 {
  "name": "Saint-Cloud",
  "sub": "Hauts-de-Seine, France",
  "lat": 48.8437,
  "lng": 2.2193,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3192,
   6384,
   6385
  ],
  "years": "17th century",
  "text": "Nicolas Bachand dit Vertefeuille came from Saint-Cloud in the diocese of Paris (Tanguay).",
  "src": [
   "ng33"
  ]
 },
 {
  "name": "Argenteuil",
  "sub": "Val-d’Oise, France",
  "lat": 48.9479,
  "lng": 2.2482,
  "approx": false,
  "branch": "lasalle",
  "people": [
   3194,
   6388,
   6389
  ],
  "years": "1681",
  "text": "Martin Cirier was baptised at Saint-Denis, Argenteuil, on 16 November 1681 and came to New France in 1703.",
  "src": [
   "ng34"
  ]
 },
 {
  "name": "Bellenaves",
  "sub": "Allier, France",
  "lat": 46.1992,
  "lng": 3.0782,
  "approx": true,
  "branch": "lasalle",
  "people": [
   6390,
   12780,
   12781
  ],
  "years": "c.1633",
  "text": "Jean Beaune dit Lafranchise came from “St-Claude de Bellanaue” in the diocese of Bourges, probably Bellenaves.",
  "src": [
   "ng35",
   "wq12"
  ]
 },
 {
  "name": "Agen",
  "sub": "Lot-et-Garonne, France",
  "lat": 44.2016,
  "lng": 0.6176,
  "approx": true,
  "branch": "lasalle",
  "people": [
   3196,
   6392,
   6393
  ],
  "years": "c.1659",
  "text": "Pierre Gipoulon came from “Lorinque” in the diocese of Agen (Tanguay); the exact village is not identified.",
  "src": [
   "ng38"
  ]
 },
 {
  "name": "Poitiers",
  "sub": "Vienne, Poitou, France",
  "lat": 46.5803,
  "lng": 0.3402,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6395,
   12790,
   12791
  ],
  "years": "1649",
  "text": "The fille du roi Marie Bouard was baptised at Saint-Savin, Poitiers, on 22 February 1649.",
  "src": [
   "ng38"
  ]
 },
 {
  "name": "Meschers-sur-Gironde",
  "sub": "Charente-Maritime, Saintonge, France",
  "lat": 45.5581,
  "lng": -0.9539,
  "approx": false,
  "branch": "lasalle",
  "people": [
   6398,
   12796,
   12797,
   25592,
   25593,
   25594,
   25595
  ],
  "years": "1649",
  "text": "Jean Gautier, born in 1649 to a Protestant family of Meschers in Saintonge, came to New France as an engagé in 1665.",
  "src": [
   "ng39",
   "wq19"
  ]
 },
 {
  "name": "Clermont-Créans",
  "sub": "Sarthe, France",
  "lat": 47.7185,
  "lng": -0.0169,
  "approx": false,
  "branch": "lasalle",
  "people": [
   12626,
   25252,
   25253,
   12638
  ],
  "years": "1605–1644",
  "text": "Mathurin Meunier was baptised at Saint-Lambert, Clermont-Créans, on 22 April 1619, and went to Montréal as an engagé in 1644.",
  "src": [
   "ng20"
  ]
 },
 {
  "name": "Argences",
  "sub": "Calvados, Normandy, France",
  "lat": 49.127,
  "lng": -0.1641,
  "approx": false,
  "branch": "lasalle",
  "people": [
   12627,
   25254,
   25255,
   12639
  ],
  "years": "c.1624",
  "text": "Françoise Fafard came from Saint-Jean-Baptiste, Argences, in Normandy.",
  "src": [
   "ng20"
  ]
 }
],
  journeys: [
 {
  "from": "Combray",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Gabriel Gosselin crosses to New France; marries at Québec",
  "year": "by 1653"
 },
 {
  "from": "Nancy",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Françoise Lelièvre crosses to New France; marries Gabriel Gosselin",
  "year": "by 1653"
 },
 {
  "from": "Dieppe",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Abraham Martin, one of Québec’s first settlers",
  "year": "1619"
 },
 {
  "from": "Laleu",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Jacques Ratté settles on the Île d’Orléans",
  "year": "by 1683"
 },
 {
  "from": "Berneval-le-Grand",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Nicolas Godbout",
  "year": "by 1667"
 },
 {
  "from": "Paris",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Marie-Marthe Bourgoin, Jacques Lussier, Jeanne-Marguerite Boucault and the fille du roi Catherine Clérice",
  "year": "1660s–1671"
 },
 {
  "from": "Paris",
  "to": "Montréal",
  "branch": "lasalle",
  "label": "Élisabeth Camus (m. 1659), Marguerite Anthiaume (m. 1676) and Honoré Langlois",
  "year": "1659–1676"
 },
 {
  "from": "Chartres",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Jean Lemelin dit Tourangeau",
  "year": "by 1668"
 },
 {
  "from": "La Flotte",
  "to": "Verchères",
  "branch": "lasalle",
  "label": "Jacques Coursolle arrives in 1723",
  "year": "1723"
 },
 {
  "from": "Lugarde",
  "to": "La Rochelle",
  "branch": "lasalle",
  "label": "Pierre Coursolle moves from Cantal to La Rochelle",
  "year": "by 1705"
 },
 {
  "from": "Saint-Maurice-la-Clouère",
  "to": "Contrecoeur",
  "branch": "lasalle",
  "label": "René Sabourault dit Monteil",
  "year": "by 1708"
 },
 {
  "from": "Channay-sur-Lathan",
  "to": "Montréal",
  "branch": "lasalle",
  "label": "Pierre Chicoine",
  "year": "by 1672"
 },
 {
  "from": "La Haye-Descartes",
  "to": "Québec",
  "branch": "lasalle",
  "label": "François Chagnon, Carignan-Salières Regiment, on L’Aigle d’Or",
  "year": "1665"
 },
 {
  "from": "Meaux",
  "to": "Montréal",
  "branch": "lasalle",
  "label": "Pierre Charron, indentured worker",
  "year": "1662"
 },
 {
  "from": "La Rochelle",
  "to": "Montréal",
  "branch": "lasalle",
  "label": "Catherine Pillard, fille du roi (m. 1665) and Étienne Trudeau, carpenter (arr. 1659)",
  "year": "1659–1665"
 },
 {
  "from": "La Rochelle",
  "to": "Trois-Rivières",
  "branch": "lasalle",
  "label": "Anne Boyer marries Pierre Pinot",
  "year": "by 1658"
 },
 {
  "from": "Salagnon",
  "to": "Montréal",
  "branch": "lasalle",
  "label": "André Jarret de Beauregard, Carignan officer (1665); marries at Montréal 1676",
  "year": "1665"
 },
 {
  "from": "Bossus-lès-Rumigny",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Martin Foisy dit Lafrenière",
  "year": "1661"
 },
 {
  "from": "Courcival",
  "to": "Trois-Rivières",
  "branch": "lasalle",
  "label": "Jean Baudouin",
  "year": "1658"
 },
 {
  "from": "Jauzé",
  "to": "Trois-Rivières",
  "branch": "lasalle",
  "label": "Noëlle Landeau marries Jean Baudouin",
  "year": "by 1659"
 },
 {
  "from": "Tessonnière",
  "to": "Trois-Rivières",
  "branch": "lasalle",
  "label": "Louis Tétreau marries Noëlle Landeau",
  "year": "by 1663"
 },
 {
  "from": "Montaigu",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Isaac Pasquier dit Lavallée, Carignan soldier, on L’Aigle d’Or",
  "year": "1665"
 },
 {
  "from": "Le Neubourg",
  "to": "Saint-Laurent, Île d’Orléans",
  "branch": "lasalle",
  "label": "Louis Colombe",
  "year": "by 1677"
 },
 {
  "from": "Chantonnay",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Charles Allaire",
  "year": "1658"
 },
 {
  "from": "Niort",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Catherine Fièvre, fille du roi (m. 1663), and Jacques Antrade (m. 1668)",
  "year": "1663–1668"
 },
 {
  "from": "Poitiers",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Marie Bouard, fille du roi",
  "year": "by 1668"
 },
 {
  "from": "La Ferté-Bernard",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Pierre Labbé dit Lacroix, Carignan soldier",
  "year": "1665"
 },
 {
  "from": "Brie-sous-Matha",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Michel Maillou and Jeanne Mercier with daughter Anne (possible line)",
  "year": "1669"
 },
 {
  "from": "Daumeray",
  "to": "Montréal",
  "branch": "lasalle",
  "label": "Louis Guertin dit Le Sabotier, recruit of 1653",
  "year": "1653"
 },
 {
  "from": "Orléans",
  "to": "Verchères",
  "branch": "lasalle",
  "label": "Pierre Fontaine dit Bienvenue, marine corporal; marries at Verchères 1692",
  "year": "by 1692"
 },
 {
  "from": "Orléans",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Marie Grandin, fille du roi",
  "year": "1670"
 },
 {
  "from": "Decize",
  "to": "Montréal",
  "branch": "lasalle",
  "label": "Gilbert Barbier dit Minime",
  "year": "1642"
 },
 {
  "from": "Courseulles-sur-Mer",
  "to": "Montréal",
  "branch": "lasalle",
  "label": "Louis Loisel, master locksmith",
  "year": "1647"
 },
 {
  "from": "Châteauvillain",
  "to": "Montréal",
  "branch": "lasalle",
  "label": "Marguerite Charlot",
  "year": "by 1654"
 },
 {
  "from": "Le Lude",
  "to": "Montréal",
  "branch": "lasalle",
  "label": "Marie Pontonnier",
  "year": "1656"
 },
 {
  "from": "Le Mans",
  "to": "Trois-Rivières",
  "branch": "lasalle",
  "label": "Pierre Pinot dit Laperle",
  "year": "by 1658"
 },
 {
  "from": "Blanzay",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Jean Baudet, on Le Noir de Hollande",
  "year": "1664"
 },
 {
  "from": "Saint-Cloud",
  "to": "Boucherville",
  "branch": "lasalle",
  "label": "Nicolas Bachand dit Vertefeuille",
  "year": "by 1693"
 },
 {
  "from": "Argenteuil",
  "to": "Détroit",
  "branch": "lasalle",
  "label": "Martin Cirier; marries at Détroit 1710",
  "year": "1703"
 },
 {
  "from": "Bellenaves",
  "to": "Québec",
  "branch": "lasalle",
  "label": "Jean Beaune dit Lafranchise, Carignan soldier",
  "year": "1665"
 },
 {
  "from": "Agen",
  "to": "Grondines",
  "branch": "lasalle",
  "label": "Pierre Gipoulon",
  "year": "before 1754"
 },
 {
  "from": "Meschers-sur-Gironde",
  "to": "Trois-Rivières",
  "branch": "lasalle",
  "label": "Jean Gautier, engagé (1665); marries at Trois-Rivières 1671",
  "year": "1665"
 },
 {
  "from": "Clermont-Créans",
  "to": "Montréal",
  "branch": "lasalle",
  "label": "Mathurin Meunier, engagé",
  "year": "1644"
 },
 {
  "from": "Argences",
  "to": "Montréal",
  "branch": "lasalle",
  "label": "Françoise Fafard marries Mathurin Meunier",
  "year": "by 1647"
 },
 {
  "from": "Saint-Césaire",
  "to": "Rutland",
  "branch": "lasalle",
  "label": "François-Xavier Gosselin and Sophie Langevin move to Vermont",
  "year": "c.1840–44"
 },
 {
  "from": "Saint-Hyacinthe",
  "to": "Rutland",
  "branch": "lasalle",
  "label": "Philip (Flavien?) Loiselle, possible origin",
  "year": "by 1862"
 },
 {
  "from": "Montréal",
  "to": "Troy",
  "branch": "lasalle",
  "label": "Delina comes to the United States",
  "year": "1879"
 },
 {
  "from": "Pittsford",
  "to": "Port Chester",
  "branch": "lasalle",
  "label": "George LaSalle and the widowed Maria move to New York",
  "year": "by 1886–96"
 },
 {
  "from": "Port Chester",
  "to": "Cohoes",
  "branch": "lasalle",
  "label": "George and Delina; Philip born at Cohoes 1891",
  "year": "by 1891"
 },
 {
  "from": "Port Chester",
  "to": "Dover",
  "branch": "lasalle",
  "label": "George and Philip",
  "year": "by 1910"
 },
 {
  "from": "Potsdam",
  "to": "Troy",
  "branch": "lasalle",
  "label": "Mary Mae Keefe marries Philip J. LaSalle",
  "year": "1913"
 },
 {
  "from": "Troy",
  "to": "Kansas City",
  "branch": "lasalle",
  "label": "Philip and Mary LaSalle follow his engineering work",
  "year": "by 1920"
 },
 {
  "from": "Kansas City",
  "to": "Ohio",
  "branch": "lasalle",
  "label": "Philip Jr. born in Ohio",
  "year": "1921"
 },
 {
  "from": "Ohio",
  "to": "Kansas City",
  "branch": "lasalle",
  "label": "Paul born in Kansas City",
  "year": "by 1923"
 },
 {
  "from": "Kansas City",
  "to": "Yonkers",
  "branch": "lasalle",
  "label": "The LaSalles settle in Yonkers",
  "year": "c.1929"
 },
 {
  "from": "Yonkers",
  "to": "Austin Dam",
  "branch": "lasalle",
  "label": "Philip and his son Phillip in Austin",
  "year": "1939–40"
 },
 {
  "from": "Ipswich",
  "to": "Potsdam",
  "branch": "lasalle",
  "label": "Andrew and Mary Keefe move to northern New York",
  "year": "c.1868"
 },
 {
  "from": "Lansingburgh",
  "to": "Canton",
  "branch": "lasalle",
  "label": "Ellen Grady and her children (possible 1860 household)",
  "year": "by 1870"
 },
 {
  "from": "Canton",
  "to": "Potsdam",
  "branch": "lasalle",
  "label": "Mary Grady marries Edward Keefe",
  "year": "c.1886–87"
 },
 {
  "from": "Castlerea",
  "to": "Schaghticoke",
  "branch": "kent",
  "label": "The Kents arrive from Ireland (Castlerea possible)",
  "year": "c.1850"
 },
 {
  "from": "Schaghticoke",
  "to": "Easton",
  "branch": "kent",
  "label": "John Kent Jr., shoemaker",
  "year": "by 1860"
 },
 {
  "from": "Easton",
  "to": "Hoosick Falls",
  "branch": "kent",
  "label": "John and Mary Kent",
  "year": "by 1865"
 },
 {
  "from": "Schaghticoke",
  "to": "White Creek",
  "branch": "kent",
  "label": "John Kent Sr. and Margaret",
  "year": "by 1860"
 },
 {
  "from": "Hoosick Falls",
  "to": "Washington Heights",
  "branch": "kent",
  "label": "Patrick and Minnie Kent move to Manhattan",
  "year": "1890s"
 },
 {
  "from": "Cliff Street",
  "to": "Newark",
  "branch": "kent",
  "label": "James Purfield",
  "year": "1860–63"
 },
 {
  "from": "Newark",
  "to": "Jersey City",
  "branch": "kent",
  "label": "The Purfields",
  "year": "by 1876"
 },
 {
  "from": "Tramore",
  "to": "Bayonne",
  "branch": "kent",
  "label": "Mary O’Brien marries Richard Dunn at Bayonne",
  "year": "c.1873"
 },
 {
  "from": "Bayonne",
  "to": "Hastings-on-Hudson",
  "branch": "kent",
  "label": "Richard and Mary Dunn settle at Hastings",
  "year": "c.1874"
 },
 {
  "from": "Hastings-on-Hudson",
  "to": "Washington Heights",
  "branch": "kent",
  "label": "Helen G. Dunn marries Albert Ladick",
  "year": "c.1900"
 },
 {
  "from": "Washington Heights",
  "to": "Amityville",
  "branch": "kent",
  "label": "The Ladicks move to Long Island",
  "year": "by 1926"
 },
 {
  "from": "Washington Heights",
  "to": "McLean Avenue, Yonkers",
  "branch": "kent",
  "label": "Dr. Francis E. Kent moves his practice to Yonkers",
  "year": "by 1938"
 },
 {
  "from": "Knocknagashel West",
  "to": "Ellis Island",
  "branch": "roche",
  "label": "Mary O’Connell sails on the Centennial State",
  "year": "1922"
 },
 {
  "from": "Ballynahown",
  "to": "Ellis Island",
  "branch": "roche",
  "label": "Patrick Roche sails on the Cedric to join his uncle",
  "year": "1926"
 },
 {
  "from": "Creggan Bane Glebe",
  "to": "Croton Falls",
  "branch": "begley",
  "label": "Agnes Begley emigrates (Social Security card, New York, 1952); later of Croton Falls",
  "year": "c.1950–52"
 }
],

  puzzles: [
 {
  "branch": "lasalle",
  "people": [
   12,
   24,
   48
  ],
  "title": "Loiselle to LaSalle: one family, nine spellings",
  "q": "How do we know the LaSalles of Yonkers are the Loiselles of Vermont, when the name is spelled differently in almost every record?",
  "steps": [
   {
    "text": "Your grandfather Paul’s obituary names his parents as Philip and Mary LaSalle, and the 1930 census finds them in Yonkers.",
    "src": [
     "obPL",
     "cen1930ls"
    ]
   },
   {
    "text": "Philip’s own 1917 draft card, signed “Philip Joseph Loselle”, gives his birth as 8 November 1891 at Cohoes: the same date and place as Philip LaSalle.",
    "src": [
     "draft1917PL"
    ]
   },
   {
    "text": "With that date, the censuses find him as a boy in his father George’s household: “Lazell” at Rye in 1900 and “Lozlle” at Dover, New Jersey, in 1910, with his mother Delina (“Lina”) and his brothers Dewey and Harold.",
    "src": [
     "lqCen1900",
     "cen1910dover"
    ]
   },
   {
    "text": "George’s 1941 funeral notice in Troy names his sons Philip, Dewey and Harold, and Delina’s 1951 obituary calls her son “Philip Loselle of Yonkers”.",
    "src": [
     "ttr1941",
     "ttr1951"
    ]
   },
   {
    "text": "George was born at Pittsford, Vermont, in February 1866. The town clerk wrote him as “Lourett”; the French church in Rutland baptised him as “George Lonzo”, son of Maria “Goeslin”.",
    "src": [
     "lqBirth",
     "wl1"
    ]
   },
   {
    "text": "The 1870 census finds “Philip Lasell”, 30, at Pittsford with Maria and a son George. Philip had married Maria Joslin in 1862, served in the 12th Vermont as “Philip Loesel”, and his widow drew a pension as the widow of “Philip Loeselle”.",
    "src": [
     "lqCen1870",
     "lqMar1862",
     "vt12roster",
     "pensionPL"
    ]
   }
  ],
  "verdict": "Each step is tied by dates, places and family names, not by the spelling. Paul back to George is confirmed. George as the son of Philip Loiselle and Maria Gosselin is probable: Philip’s Civil War pension file, which usually lists the children, would prove it.",
  "grade": "strong"
 },
 {
  "branch": "lasalle",
  "people": [
   98,
   99,
   49
  ],
  "title": "Gosselin to Joslin: a French family in Vermont",
  "q": "Why does a Québec family called Gosselin turn up in Vermont as the Joslins?",
  "steps": [
   {
    "text": "François-Xavier Gosselin was baptised at Verchères, Québec, in 1802 and married Sophie Langevin there in 1826.",
    "src": [
     "lqBap1802",
     "lqMar1826"
    ]
   },
   {
    "text": "About 1840 the family moved to Rutland, Vermont. The 1850 census wrote him as “Francis Joslin” and his wife as “Sophia Langsway”: an English-speaking enumerator spelling French names as they sounded.",
    "src": [
     "lqCen1850"
    ]
   },
   {
    "text": "The French church in Rutland kept writing the daughters as Gosselins, and in 1862 Maria Joslin, daughter of Francis and Sophia, married Philip Loiselle.",
    "src": [
     "wl5",
     "lqMar1862"
    ]
   }
  ],
  "verdict": "Said aloud, Joslin is close to Gosselin, and Langsway to Langevin. The ages, birthplaces and children’s names line up across the Québec registers, the Rutland church and the census, so the link is graded probable.",
  "grade": "strong"
 },
 {
  "branch": "begley",
  "people": [
   5,
   10,
   11
  ],
  "title": "Agnes Begley of Cregganbane is Agnes Roche of New York",
  "q": "How do we know your grandmother Agnes Roche is the Agnes born on the Begley farm?",
  "steps": [
   {
    "text": "Applying for her Social Security card in 1952 as Agnes Roche, she gave her birth as 24 December 1932 at Crossmaglen and her parents as Henry Begley and Agnes Rice, the couple on the Begley farm at Creggan Bane.",
    "src": [
     "ssAgnes"
    ]
   },
   {
    "text": "When her sister Mary McGeever died in 1989, the obituary named Mary’s parents as Henry and Agnes Rice Begley and listed her sister “Agnes Roche of Croton Falls”.",
    "src": [
     "mhp1989"
    ]
   },
   {
    "text": "In Crossmaglen the parish still offers a yearly Mass for “John Begley, Margaret Clyne & Agnes Roche, Cregganbane & New York”.",
    "src": [
     "ucMass"
    ]
   },
   {
    "text": "Agnes Roche, aged 72, is buried at Gate of Heaven, Hawthorne, in the same grave as Thomas P. Roche.",
    "src": [
     "goh"
    ]
   }
  ],
  "verdict": "Three independent records join her maiden and married names, on both sides of the Atlantic. Confirmed.",
  "grade": "ok"
 },
 {
  "branch": "roche",
  "people": [
   8,
   16,
   32
  ],
  "title": "Which Patrick Roche? The 1926 passenger list",
  "q": "New York had many men called Patrick Roche. How do we know which one came from Croom?",
  "steps": [
   {
    "text": "Our Patrick married Mary O’Connell in 1929. The certificate names his parents as Michael Roche and Margaret Naughton and gives his birthplace as Limerick.",
    "src": [
     "mar1929"
    ]
   },
   {
    "text": "In April 1926 a Patrick Roche, 23, labourer, landed from the Cedric. He named his father at Ballinahown, Croom, and was going to his uncle Thomas Roche in New York.",
    "src": [
     "cedric1926"
    ]
   },
   {
    "text": "The 1911 census at Ballynahown, near Croom, has Michael and Margaret Roche with a son Patrick, 8½, and her father Thomas Naughton in the house.",
    "src": [
     "wrl4"
    ]
   },
   {
    "text": "His 1942 draft card gives his birth as 10 May 1902 in Limerick, and his signature matches the one on the 1929 marriage.",
    "src": [
     "draftPR"
    ]
   },
   {
    "text": "Uncle Thomas checks out too: Thomas Francis Roche’s 1940 death certificate, and his brothers David’s and Patrick’s marriage records, all name their parents as Patrick Roche and Mary Morrissy of Croom.",
    "src": [
     "dThomasFR",
     "marDavidR",
     "marPatrickR"
    ]
   }
  ],
  "verdict": "Parents’ names, age, townland, the uncle he went to and his own signature all agree. Confirmed.",
  "grade": "ok"
 },
 {
  "branch": "roche",
  "people": [
   9,
   18,
   19
  ],
  "title": "Mary O’Connell of Knocknagoshel",
  "q": "O’Connell is one of the commonest names in Kerry. How was Mary’s family found?",
  "steps": [
   {
    "text": "Her 1929 marriage names her parents as David O’Connell and Julia O’Connor.",
    "src": [
     "mar1929"
    ]
   },
   {
    "text": "In 1922 Mary O’Connell, 18, landed at Ellis Island. She gave her home as Knocknagoshel and her father as David, and was going to her cousin, Mrs Nellie Brosnahan.",
    "src": [
     "arr1922"
    ]
   },
   {
    "text": "The 1901 and 1911 censuses find David and Julia O’Connell farming at Knocknagashel West, with a daughter Mary, aged 6, in 1911.",
    "src": [
     "ker1901",
     "ker1911"
    ]
   }
  ],
  "verdict": "The parents’ names, the townland and her age all agree, though no single record says all three at once. Very probable.",
  "grade": "strong"
 },
 {
  "branch": "kent",
  "people": [
   62,
   31
  ],
  "title": "“Traymoore” and Mary O’Brien",
  "q": "A 1929 newspaper says Richard Dunn’s first wife came from “Traymoore, County Waterford”. Where is that?",
  "steps": [
   {
    "text": "The Hastings News, writing up Richard Dunn’s 78th birthday, says he married “Miss Mary O’Brien, from Traymoore County Waterford”.",
    "src": [
     "hn1929"
    ]
   },
   {
    "text": "There is no Traymoore in Waterford, but Tramore, a seaside town in the county, sounds just the same. The reporter wrote what he heard.",
    "src": []
   },
   {
    "text": "Other records name Helen Dunn Ladick’s mother as Mary Bryan, the same name with a different spelling. The same article lists Dr. and Mrs. Francis E. Kent among the guests, and in 1940 Dr. Kent signed Richard Dunn’s death certificate.",
    "src": [
     "dRichardDunn"
    ]
   }
  ],
  "verdict": "Tramore is almost certainly right, so it is graded probable. A Waterford parish marriage or baptism would settle it.",
  "grade": "strong"
 },
 {
  "branch": "kent",
  "people": [
   30
  ],
  "title": "Ladick, “Ladich” and the Austrian parents",
  "q": "Why is Albert Ladick’s family so hard to trace?",
  "steps": [
   {
    "text": "The surname is rare and was spelled loosely: the 1910 census index has the family as “Ladich”.",
    "src": [
     "cen1910ladick"
    ]
   },
   {
    "text": "Every census from 1900 to 1930 gives both of Albert’s parents as born in Austria, and in 1930 he said “Austria-Vienna”. At the time “Austria” could mean anywhere in the Austro-Hungarian empire.",
    "src": [
     "cen1930ladick"
    ]
   },
   {
    "text": "No record found so far names his parents, so the line stops with him. His 1944 New York State death certificate, or his Social Security application, would name them.",
    "src": []
   }
  ],
  "verdict": "Albert himself is certain. His parents are not yet known.",
  "grade": "ok"
 }
],
  stories: [
 {
  "branch": "roche",
  "kicker": "Roche · Croom and Adare, Co. Limerick, 1872–1914",
  "title": "The shepherd of Cloongownagh",
  "paras": [
   "When Michael Roche was born on 13 October 1872, the registrar at Croom wrote down his father as Patrick Roche and his mother as Mary Morrissy. Over the next seven years the same couple registered Mary, Bridget, Ann and Thomas, giving Mondellihy among their addresses.",
   "By the census of 1901 Patrick was a widower of 47, a shepherd at Cloongownagh near Adare. Four of his children were still at home: Thomas, 21, and Pat, 18, were shepherds like him, Annie, 19, was a cook, and David, 15, was a coachman. A few doors away lived his son Michael, 27, with his wife Margaret and their baby, Mary, 15 months. Ten years later Patrick, still a shepherd, shared his house with his son Patrick and his married daughter Annie Hayes, her husband Michael and their two small boys. He probably died in the Croom district early in 1914, aged 64.",
   "Michael had married Margaret Naughton late in 1898. She was born at Adare on 13 May 1872, the youngest child of Thomas Naughton and Margaret Hanly, who had married in the Catholic parish of Adare in 1859. By 1911 Michael, a labourer, and Margaret were at Ballynahown, near Croom, with seven living children, among them Patrick, 8½. In the same house was her father, Thomas Naughton, 78, a widower and old-age pensioner, written on the form as “Father to Wife”."
  ],
  "src": [
   "bMichaelR",
   "rocheKids",
   "c1901clo",
   "wrl7",
   "wrl8",
   "wrl9",
   "marRN1898",
   "bMargaretN",
   "marNH1859",
   "wrl5",
   "c1911bal",
   "wrl4"
  ],
  "people": [
   32,
   33,
   16,
   17,
   34,
   35
  ],
  "image_src": "c1911bal"
 },
 {
  "branch": "roche",
  "kicker": "Roche · Manhattan, 1919–1942",
  "title": "Three uncles in Manhattan, and a nephew on the Cedric",
  "paras": [
   "Three of the shepherd’s sons went to New York, and each left his parents’ names on a city record. David Roche, an engineer of 34, married Kathleen Reardon at St Stephen’s in 1919. Patrick, a plumber born in County Limerick, married Catherine Collins at St Vincent Ferrer in 1924, with a Thomas Roche as his witness. Thomas Francis Roche, born on 29 November 1881, died in Manhattan in 1940. All three certificates name their parents as Patrick Roche and Mary Morrissy.",
   "In April 1926 their nephew followed them. Patrick Roche, 23, a labourer from Croom, landed from the White Star liner Cedric. He gave his nearest relative as his father at Ballinahown, Croom, and his destination as his uncle, Thomas Roche, in New York.",
   "Less than three years later, on 10 February 1929, Patrick married Mary O’Connell of County Kerry at St Ignatius Loyola on Park Avenue. On the certificate he is 25, a laborer born in Limerick, the son of Michael Roche and Margaret Naughton. In 1942 he signed his draft card as born on 10 May 1902 in Limerick, working at the Riverside Coal Yard at 144th Street and the Harlem River."
  ],
  "src": [
   "marDavidR",
   "marPatrickR",
   "dThomasFR",
   "cedric1926",
   "mar1929",
   "draftPR",
   "bPatrickR"
  ],
  "people": [
   8,
   16,
   32
  ]
 },
 {
  "branch": "roche",
  "kicker": "Roche · Knocknagoshel, Co. Kerry → the Bronx, 1853–1950",
  "title": "From Knocknagoshel to Ellis Island",
  "paras": [
   "On 20 March 1922 the Centennial State docked at New York, and among its passengers was Mary O’Connell, 18. She gave her home as Knocknagoshel in County Kerry and her father as David, and she was going to her cousin, Mrs Nellie Brosnahan.",
   "Her family is very probably the O’Connells of Knocknagashel West, a farming townland near Castleisland. In 1901 David, 34, and Julia, 31, were farming there with four small children, and both spoke Irish and English; by 1911 they had nine children, all living, Mary among them at six. In 1916 a David O’Connell of Knocknagoshel signed the petition to make it a parish separate from Brosna. Her mother’s people go back further still: in 1901 her grandmother, Julia (Long) O’Connor, a widow of 59, lived in Knocknagashel Village with her own mother, Johanna Long, 94. Griffith’s Valuation of 1853 shows a Johanna Long holding about 61 acres in Knocknagashel West in her own name, with three sub-tenants.",
   "In February 1929 Mary married Patrick Roche at St Ignatius Loyola, giving her parents as David O’Connell and Julia O’Connor. The 1940 census finds them in the Bronx with Thomas, 10, and Marion, 9. In 1950, at 2170 Washington Avenue, the census records Mary T. Roche as 43, separated, a naturalized citizen and a nurse’s helper; Thomas P., 20, worked in an office at a broadcasting company, and Marion P., 19, was a telephone operator."
  ],
  "src": [
   "arr1922",
   "ker1901",
   "ker1911",
   "kerPet",
   "kerLong1901",
   "griffKnock",
   "kgv2",
   "bJuliaOC",
   "mar1929",
   "cen1940roche",
   "cen1950"
  ],
  "people": [
   9,
   18,
   19,
   38,
   39,
   79,
   4,
   8
  ],
  "image_src": "cen1950"
 },
 {
  "branch": "begley",
  "kicker": "Begley · Creggan Bane Glebe, Co. Armagh, 1828–1929",
  "title": "Lot 18: the Begley farm",
  "paras": [
   "Begleys were paying tithes on land at Cregganbane by 1828, when the applotment book lists a Daniel Begley and a widow Begley. By the time of Griffith’s Valuation six Begleys, Bridget, Daniel, James, John, Michael and Patrick, held land in Creggan Bane Glebe, the townland just outside Crossmaglen.",
   "The valuation books follow one holding closely. From 1864 John Begley rented lot 18, a house, offices and 6 acres 3 roods 25 perches valued at £3 15s, first from the Rev. William Barlow and then from the Church Temporalities Commissioners. In 1879 he took on lot 16, which James Begley had held, and in 1880 lot 20B. About 1880–81 the clerk combined lots 16 and 18 and marked them “In fee”: the family now owned the land, probably bought under the Irish Church Act, which let tenants of church glebe land buy their farms.",
   "In 1901 John, 57, and Margaret, 58, were farming there with their son Henry, 25, and daughters Bridget and Annie. John died in 1908, aged about 68. In 1911 Margaret, 72, was head of the house with Henry, 36, and Anny, 28; she told the enumerator she was born in County Louth. She was probably a daughter of Henry McArdle, who farmed at Courtbane, just over the border, and died there in 1870. In 1912 the valuation clerk crossed out John’s name on lot 16/18a and wrote in Henry’s, and Henry still held it in the late 1920s."
  ],
  "src": [
   "tithe",
   "val",
   "griff18",
   "wb3",
   "wb4",
   "c1",
   "wb5",
   "c5",
   "griffCourt",
   "dHenryMcA",
   "proni1912",
   "town"
  ],
  "people": [
   20,
   21,
   10,
   42
  ],
  "image_src": "proni1912"
 },
 {
  "branch": "begley",
  "kicker": "Begley · Cregganbane and Sheetrim → New York, 1874–2005",
  "title": "Four sisters from Cregganbane",
  "paras": [
   "Henry Begley was born on 14 June 1874, the son of John Begley and Margaret McArdle. His wife, Agnes Rice, came from the same townland: the 1901 census finds her as a baby in Creggan Bane Glebe with her parents, Patrick Rice, 24, and Catherine Quinn, and by 1911 the Rices had moved to Sheetrim, near Cullyhanna, where “Agness”, 10, was one of eight children. Two of her brothers, Michael J. and Francis, later married in New York, naming Patrick Rice and Catherine Quinn as their parents.",
   "Henry and Agnes’s daughters were born on the farm in quick succession: Mary on 27 November 1926, Margaret (Peggy) on 17 January 1928, Bridget on 11 September 1929 and Agnes on 24 December 1932. Their brothers John, Pat and Henry followed. When the girls applied for American Social Security cards, each gave her parents as Henry Begley and Agnes Rice.",
   "The sisters went to New York one after another. Bridget’s obituary says she grew up on the farm on Cregganbane Road and at 19 joined her two older sisters in New York City. Agnes, the youngest, applied for her card in 1952 as Agnes Roche. When Mary McGeever died in 1989, her obituary named her as the daughter of Henry and Agnes Rice Begley and listed her sister Agnes Roche of Croton Falls. Agnes died on 6 February 2005 and is buried at Gate of Heaven, Hawthorne. In Crossmaglen the parish still offers a yearly Mass for “John Begley, Margaret Clyne & Agnes Roche, Cregganbane & New York.”"
  ],
  "src": [
   "bHenryBirth",
   "riceC1901",
   "riceC1911",
   "marRQ1894",
   "bPatRice",
   "bCathQ",
   "riceMarM",
   "riceMarF",
   "ssMary",
   "ssMargaret",
   "ssAgnes",
   "bBridget",
   "mhp1989",
   "bHenry",
   "bPat",
   "goh",
   "ucMass"
  ],
  "people": [
   10,
   11,
   5,
   22,
   23
  ],
  "image_src": "c5"
 },
 {
  "branch": "lasalle",
  "kicker": "LaSalle · Rutland and Pittsford, Vermont, 1862–1896",
  "title": "Private Loesel of the 12th Vermont",
  "paras": [
   "In August 1862 a 21-year-old shoemaker born in Canada East enlisted at Rutland, Vermont, in Company K of the 12th Vermont Infantry. The state’s roster spells him Philip Loesel. That same month, on 30 August, he married Maria Joslin, 18, the daughter of Francis Joslin and Sophia. He served with the regiment from October 1862 to July 1863.",
   "After the war he made shoes at Pittsford. When his son George was born in February 1866, the town clerk wrote the family name as “Lourett”; the French Catholic church in Rutland wrote the boy as “George Lonzo”, son of “Flavin” and of Maria “Goeslin” of Pittsford. The 1870 census has “Philip Lasell”, 30, with Maria, Nellie, George and Elizabeth, and a card copied from the church records gives his daughter born that August as Sophia Ada Loiselle, daughter of Felice Loiselle and Maria Gosselin.",
   "Philip had died by 1886. On 3 May that year his widow, by then Maria Simmons, applied from New York for a pension as the widow of Philip Loeselle of the 12th Vermont, and a minor child’s claim followed in 1891. Clerks spelled the name half a dozen ways; in the next generations it settled as LaSalle."
  ],
  "src": [
   "vt12roster",
   "lqMar1862",
   "lqBirth",
   "wl1",
   "lqCen1870",
   "lqAda",
   "lqAddie",
   "pensionPL"
  ],
  "people": [
   48,
   49,
   24
  ],
  "image_src": "wl1"
 },
 {
  "branch": "lasalle",
  "kicker": "LaSalle · Cohoes, Troy and Yonkers, 1891–1967",
  "title": "From Lozelle to LaSalle",
  "paras": [
   "George, the shoemaker’s son, married a Canadian-born woman named Delina about 1886. In 1900 they were in Rye, Westchester, written as Lazell; their son Philip Joseph had been born on 8 November 1891 in Cohoes, the mill town north of Albany. When George died at Troy on 22 December 1941 the Troy Times Record named his sons Philip, Dewey and Harold among the bearers, and he was buried in St. Mary’s Cemetery. Delina died in Troy in August 1951; her obituary said she was born in Montreal and named her son “Philip Loselle of Yonkers.”",
   "Philip married Mary Mae Keefe, a stonecutter’s daughter from Potsdam, in Troy in 1913. Their children’s birthplaces trace his work: Philip Jr. in Ohio in 1921, Paul in Missouri in 1923, Joe in New Jersey in 1930. The 1930 census finds the family in Yonkers. In 1939 a trade magazine on the rebuilding of the Austin Dam in Texas named a “Philip La Salle, job engineer” among the Foundation Company’s long-serving men, probably the same man.",
   "When he died in Yonkers on 19 May 1967, aged 75, the Herald Statesman called him a civil engineer and construction superintendent with the Foundation Company of New York, a resident of the city for 38 years. His widow was Mary Keefe LaSalle, and he was buried at Holy Mount Cemetery."
  ],
  "src": [
   "lqCen1900",
   "fsPhilip",
   "lqDeath",
   "ttr1941",
   "ttr1951",
   "fsMary",
   "kgCen1900",
   "cen1930ls",
   "austin1939",
   "hs1967"
  ],
  "people": [
   24,
   25,
   12,
   13,
   26
  ],
  "image_src": "hs1967"
 },
 {
  "branch": "lasalle",
  "kicker": "LaSalle · Yonkers, Bronxville and Utica, 1943–1950",
  "title": "Best man",
  "paras": [
   "Two of Philip and Mary LaSalle’s sons enlisted within a month of each other in 1943. Paul, born in Missouri, signed up in New York City on 15 February. His brother Philip Jr., born in Ohio in 1921, a surveyor with three years of college, followed on 9 March. Philip served as a combat engineer with the 78th Infantry Division and came home a first sergeant. Paul served in the Army medical service, and in November 1945 the Herald Statesman reported his promotion to staff sergeant in Korea.",
   "On Saturday 2 September 1950 their brother John married Wilma Crocker at Bronxville, and Philip, by then a mechanical engineer at the Revere Copper and Brass plant in Baltimore, was his best man. Afterwards he went up to Rome, New York, to visit his fiancée; their mother told reporters the couple had planned to marry the next year.",
   "On Monday 4 September he boarded a Robinson Airlines DC-3 at the Oneida County Airport, bound for Newark with 23 people aboard. About two miles east of the airport it struck treetops, burst into flames and ploughed across a farm pasture. Philip died of burns at Faxton Hospital, Utica, on 5 September, aged 29. He is buried at Holy Mount Cemetery, Eastchester, under a stone naming him first sergeant of the 303rd Engineer Combat Battalion."
  ],
  "src": [
   "enlPL",
   "enlPJ",
   "hs1945",
   "nysmi1950",
   "kdf1950",
   "hs1950b",
   "nysdi1950"
  ],
  "people": [
   6,
   12,
   13
  ],
  "image_src": "hs1950b"
 },
 {
  "branch": "lasalle",
  "kicker": "Gosselin · Combray, Québec, Verchères → Rutland, 1651–1862",
  "title": "The Gosselins who became the Joslins",
  "paras": [
   "Gabriel Gosselin came from Combray in Normandy and reached Québec in 1651 as a servant to Éléonore de Grandmaison. On 18 August 1653 he married Françoise Lelièvre, baptised at Nancy in Lorraine in 1632, a joiner’s daughter. The census of 1666 finds them farming on the Île d’Orléans: Gabriel 40, Françoise 30, and their son Ignace, 10. Gabriel died at Québec on 7 July 1697.",
   "Marriage acts carry the line forward without a break: Ignace married Marie-Anne Ratté in 1683; their son Joseph married Françoise Godbout on the Île d’Orléans in 1710; Joseph’s son Gabriel married Marie-Angélique Coursolle at Verchères, on the south shore of the St. Lawrence below Montréal, in 1758. Their son François-Siméon married Charlotte Chagnon there in 1794, and their son François-Xavier was baptised at Verchères on 16 August 1802.",
   "François-Xavier married Sophie Langevin at Verchères on 24 January 1826, and about 1840 the family moved south to Rutland, Vermont. There the 1850 census wrote him as Francis Joslin, 44, and English-speaking clerks turned Sophie Langevin into “Sophia Langsway.” The French church in Rutland still recorded their daughters Maria, Rosalie and Elizabeth as Gosselins. In 1862 Maria married Philip Loiselle, and through her the LaSalles descend from Gabriel Gosselin of Combray."
  ],
  "src": [
   "nf7",
   "lqOrigin",
   "nf8",
   "nf5",
   "lqT1683",
   "nf2",
   "nf3",
   "nf1",
   "lqT1758",
   "lqBap1773",
   "lqBap1802",
   "lqMar1826",
   "lqCen1850",
   "lqHarriet",
   "wl5",
   "lqMar1862"
  ],
  "people": [
   3136,
   3137,
   1568,
   1569,
   784,
   785,
   392,
   393,
   196,
   197,
   98,
   99,
   49
  ],
  "image_src": "lqAda"
 },
 {
  "branch": "lasalle",
  "kicker": "Martin · Dieppe → Québec, 1619–1664",
  "title": "Abraham Martin, pilot of the river",
  "paras": [
   "Abraham Martin was from Dieppe in Normandy, where he lived on the rue d’Écosse, which is probably how he came to be called “l’Écossais”, the Scot. He reached Québec in 1619, one of the colony’s first settlers, and worked as a river pilot. When the Kirke brothers captured Québec for England in 1629 he went back to France, and he returned in 1632. A notarial act of 1647 calls him the king’s pilot in this country.",
   "He died at Québec on 8 September 1664. The high ground where he had kept land outside the town came to be called the Plains of Abraham, after him; a century later it gave its name to the battle of 1759.",
   "His daughter Anne married Jacques Ratté, a joiner from Laleu, near La Rochelle, who had come out in 1652 to work at the Hôtel-Dieu de Québec. The 1666 census lists them at Beauport: Jacques 36, Anne 21, and their daughters Michelle, 2, and Marie-Anne, 1. That baby, Marie-Anne Ratté, married Ignace Gosselin in 1683 and is JohnPaul’s 9× great-grandmother."
  ],
  "src": [
   "wq21",
   "nf16",
   "nf15",
   "nf6",
   "lqT1683"
  ],
  "people": [
   6278,
   3139,
   3138,
   1569,
   1568
  ]
 },
 {
  "branch": "lasalle",
  "kicker": "New France · 1662–1700",
  "title": "A Huguenot’s son, a King’s Daughter and a soldier of Carignan",
  "paras": [
   "Pierre Charron was born at Meaux, east of Paris, on 21 October 1635 and baptised a week later in the town’s Protestant temple; his father was a leather-dresser. He signed on to go to Canada in 1661 and arrived in 1662. At Montréal, on 19 October 1665, he married Catherine Pillard of La Rochelle, who had come out in 1663 as a fille du roi, one of the young women sent to New France with the King’s support to marry settlers. Pierre died at Montréal on Christmas Day 1700.",
   "Their daughter Catherine, born at Ville-Marie in 1666, married François Chagnon dit Larose at Contrecoeur in 1679. He had been baptised at La Haye-Descartes in Touraine in 1640 and came to Canada in 1665 as a soldier in La Fredière’s company of the Carignan-Salières regiment, sent to fight the Iroquois. Their son Louis Chagnon was buried at Verchères in 1760, and his great-granddaughter Charlotte Chagnon married into the Gosselins in 1794. Pierre and Catherine’s son Jean Charron is an ancestor too, so the couple appear twice in the tree.",
   "They were not the only ones. Other filles du roi in the tree include Catherine Fièvre of Niort, married at Québec in 1663; Marie Bouard of Poitiers; Marie Grandin, who landed on 31 July 1670 and married Jean Baudet that September; and Catherine Clérice of Paris, who brought a dowry of 200 livres and a royal gift of 50 when she married Jacques Lussier at Québec in 1671. Neither of them could sign. Other Carignan men in the tree include Isaac Pasquier of the La Motte company, who landed on 18 August 1665 and later took land on the Île d’Orléans from Bishop Laval, Pierre Labbé of La Ferté-Bernard and Jean Beaune of the La Varenne company."
  ],
  "src": [
   "wq18",
   "nf27",
   "wq17",
   "nf26",
   "wq13",
   "ng1",
   "nf25",
   "nf24",
   "nf23",
   "ng15",
   "ng22",
   "ng38",
   "wq22",
   "wq27",
   "wq11",
   "ng19",
   "ng23",
   "wq12"
  ],
  "people": [
   6306,
   6307,
   3153,
   3152,
   1576,
   1594,
   6317,
   6316,
   6395,
   6394,
   6375,
   6374,
   6397,
   6396,
   6312,
   6318,
   6390
  ]
 },
 {
  "branch": "lasalle",
  "kicker": "Verchères and Montréal · 1665–1800",
  "title": "Lieutenant Jarret and Michel Langevin’s signature",
  "paras": [
   "André Jarret de Beauregard was baptised at Salagnon in the Dauphiné on 9 August 1642 and came to Canada in 1665 as a lieutenant in the Carignan-Salières regiment (the Fichier Origine marks his rank as contested). His half-brother, François Jarret de Verchères, was granted the seigneury of Verchères in 1672; François’s daughter Madeleine became famous for defending its fort in 1692. André married Marguerite Anthiaume at Montréal in 1676; she was the daughter of a Paris officer of the maréchaussée. André died at Verchères in the spring of 1692, and his line runs through the Jarrets dit Beauregard of Verchères down to Cécile Jarret, who married André Langevin there in 1800. He appears twice in the tree, through two of his grandchildren.",
   "André Langevin’s great-grandfather, Michel Langevin, left a document in his own hand. On 24 October 1747, at Notre-Dame de Montréal, Michel, 54, a widower, married Thérèse Viger. The act names him as the son of the late Michel Langevin and the late Marguerite Sanson, “de la paroisse de St Sulpice”, most likely the Quebec parish of that name rather than Saint-Sulpice in Paris, as family trees say. Among the witnesses were his son-in-law Antoine Le Noir and the bride’s brother Jacques Viger, and Michel signed “michl langevin.”",
   "His first wife, Marguerite Guertin, baptised at Montréal in 1692, was a granddaughter of Louis Guertin, a clog-maker from Daumeray in Anjou who came to Montréal with the great recruitment of 1653. Their son Louis Langevin married Marie-Thérèse Desmarais in 1736, and the family stayed around Verchères, where Sophie Langevin was born to André and Cécile and married François-Xavier Gosselin in 1826."
  ],
  "src": [
   "wq14",
   "nf32",
   "wq15",
   "wq16",
   "nf31",
   "ng5",
   "nf30",
   "nf29",
   "nf28",
   "wq1",
   "wq2",
   "wq3",
   "wq5",
   "wq4",
   "ng11",
   "ng12",
   "ng13",
   "nf36",
   "nf37",
   "lqMar1826"
  ],
  "people": [
   3178,
   3184,
   3175,
   1592,
   796,
   398,
   199,
   198,
   1584,
   1585,
   3168,
   6340,
   792,
   396,
   99
  ],
  "image_src": "wq1"
 },
 {
  "branch": "kent",
  "kicker": "Kent · Schaghticoke, White Creek and Hoosick Falls, NY, 1850–1874",
  "title": "A singular dream",
  "paras": [
   "The Kents came from Ireland to Rensselaer County, New York, about 1850. The state census of 1855 finds them at Schaghticoke, five years in the town: John Kent, 56, the father; his wife Margaret; John Jr., 24, a shoemaker; and Bridget, Patrick and Thomas. In 1860 the elder John, Margaret, Bridget and Thomas were living and working in the household of the Rev. John McDermott at White Creek, a priest whose birthplace the census gives as Castlerea, Ireland. The younger John had married Mary Kelly and was making shoes at Easton.",
   "By June 1865 John Jr. was at Hoosick, a naturalized citizen with a family of seven children born, and his parents were in a small frame house at White Creek, which takes in Eagle Bridge. On the night of Friday 18 August 1865 John Kent of Hoosick Falls, shoemaker, was run over and killed by the Troy and Boston express train a short way above Eagle Bridge.",
   "Two days later the Troy Daily Times printed a short item headed “A Singular Dream.” It said the dead man had dreamt the night before that his father, in Eagle Bridge, had a peculiar vest for him to fetch; he went, and on the way home was killed. “The vest proved to be his winding sheet,” the paper wrote, adding that a Catholic priest had tried to talk him out of the journey. His father died ten days after him, on 28 August, aged 76, and Margaret in 1874. The son lies at St. Mary’s, Hoosick Falls, under a stone reading “John Kent 1830–1865; Mary his wife 1829–1889.”"
  ],
  "src": [
   "kent1855",
   "wk5",
   "kent1860wc",
   "kent1860",
   "kent1865",
   "wk1",
   "tdt1865",
   "wk2",
   "wk3",
   "kentStone"
  ],
  "people": [
   112,
   113,
   56,
   57
  ],
  "image_src": "tdt1865"
 },
 {
  "branch": "kent",
  "kicker": "Kent · Hoosick Falls, Manhattan and Yonkers, 1865–1961",
  "title": "The policeman’s son",
  "paras": [
   "Mary Kelly Kent was left a widow at Hoosick in 1865 with young children. Two of her sons, Patrick and James, went on to become New York City policemen; another, Thomas, was a painter in the Bronx. When she died on 1 December 1889 she was buried beside her husband from St. Mary’s, Hoosick Falls. Her son Patrick married Mary (Minnie) Purfield about 1888. Minnie had been baptised on Christmas Day 1863 at St Patrick’s Pro-Cathedral in Newark, the daughter of James Purfield and Ellen Cronin, both from Ireland; her father died at Jersey City in 1876 and is buried at Calvary.",
   "Their first sons were born at Hoosick Falls before the family moved to Manhattan, where Patrick was a policeman. In 1900 they had a son Frank, born in July 1896. Patrick died on 9 July 1901 at 1247 Park Avenue, and Minnie raised seven children. In 1924 she was registered to vote at 510 West 171st Street with Francis and two of his brothers and sisters.",
   "Francis Eugene Kent took his A.B. at Columbia College in 1923 and his M.D. at Long Island College Hospital in 1926. By 1938 he practised at 928 McLean Avenue, Yonkers, and was an assistant surgeon in the outpatient department of Roosevelt Hospital. He married Helen Ladick, and they had four daughters, among them Rosemary, born in 1931. On 31 July 1948 Helen was killed at their home in Yonkers. On 21 August the New York Times reported that a Westchester County grand jury had indicted Dr. Kent for first-degree murder in her death; how the case ended has not been found. Columbia College Today listed him among its alumni deaths in April 1961."
  ],
  "src": [
   "dThomasKent",
   "dJamesKent",
   "wk6",
   "kentStone",
   "bapMaryP",
   "dMaryKent",
   "wp2",
   "purfStone",
   "cen1900kent",
   "dPatrickKent",
   "ssFrancis",
   "vote1924",
   "col1923",
   "lich",
   "amd1929",
   "amdyonk",
   "fagHK",
   "nyt1948a",
   "nyt1948b",
   "cct1961",
   "ob"
  ],
  "people": [
   57,
   28,
   29,
   58,
   59,
   14,
   15,
   7
  ],
  "image_src": "amd1929"
 },
 {
  "branch": "kent",
  "kicker": "Ladick · Washington Heights and Amityville, 1913–1944",
  "title": "Albert B. Ladick, film buyer",
  "paras": [
   "Albert B. Ladick, born in New York in 1878, worked in the young film trade. From 1913 he was the New York representative of a London distributor, American Film Releases, buying American pictures for British cinemas, and on 12 June 1915 the trade paper Moving Picture World ran a short piece on his buying, with his portrait.",
   "Trow’s city directory for 1915 lists him as manager of the firm, living at 185 Audubon Avenue in Washington Heights; by 1917 he had his own company, the Hoffman-Ladick Trading Co., at 1600 Broadway. His wife was Helen Gertrude Dunn of Hastings-on-Hudson, and they had two daughters, Helen, born in 1902, and Alberta, born in 1910.",
   "By the 1920s the family had moved to Amityville on Long Island. When Alberta married Robert J. Murphy at St. Martin of Tours there on 29 May 1937, her sister, Helen Ladick Kent of Yonkers, was a witness. Albert died on 12 February 1944, aged 65, and is buried at Trinity Roman Catholic Cemetery, North Amityville, where his wife Helen joined him in 1967 and his daughter Helen Kent was buried in 1948. Where his own parents came from is still unknown."
  ],
  "src": [
   "mpw1915",
   "trow1915",
   "ssHelenD",
   "mar1937",
   "nysdi1944",
   "fagAL",
   "fagHG",
   "fagHK"
  ],
  "people": [
   30,
   31,
   15
  ],
  "image_src": "mpw1915"
 },
 {
  "branch": "kent",
  "kicker": "Dunn · Tramore, Co. Waterford → Hastings-on-Hudson, 1868–1940",
  "title": "Richard Dunn’s seventy-eighth birthday",
  "paras": [
   "In May 1929 the Hastings News reported that Mr. and Mrs. Richard Dunn of Division Street had celebrated three things at once: their 33rd wedding anniversary, Mother’s Day and Mr. Dunn’s 78th birthday. There was a birthday cake with three pink candles, for past, present and future. Among the guests were Mrs. A. B. Ladick and her daughter Alberta, and Dr. and Mrs. Francis E. Kent.",
   "The paper told his story. Sixty-one years earlier, at 17, he had left Ireland and come straight to Hastings-on-Hudson, where he worked two years in the old marble quarry by the aqueduct. He then became a gardener on an estate on Newark Bay, at Bayonne, New Jersey, and there married his first wife, “Miss Mary O’Brien, from Traymoore County Waterford”, almost certainly Tramore. They came back to Hastings, where he was gardener for fifteen years on the Edward Martin estate and eight of their children were born. Among them was Helen Gertrude, born in 1877, later Mrs. Albert Ladick.",
   "In June 1891 “Richard Dunn and Mary his wife” sold six building lots in Hastings to Maurice Dunn for $500. Mary had died by 1896, when Richard married Katherine Murphy in Washington. His 1940 obituary says he spent sixty years running estates in Hastings, twenty-five as superintendent of the Robert Behr estate, and had served as a road commissioner. He died in the Bronx on 12 January 1940, aged 88; the doctor who signed his death certificate was his granddaughter’s husband, Dr. Francis E. Kent."
  ],
  "src": [
   "hn1929",
   "ssHelenD",
   "cen1880dunn",
   "deed1891",
   "obRichardDunn",
   "dRichardDunn",
   "dAgnesDunne"
  ],
  "people": [
   62,
   63,
   31,
   14,
   15
  ],
  "image_src": "hn1929"
 }
],

  questions: [
    { q: "What was Agnes Begley Sr.’s maiden name?", a: "Henry and Agnes Begley’s marriage (c.1912–1928) on irishgenealogy.ie, or Agnes’s own birth entry in the citizenship papers, which names her mother’s maiden surname." },
    { q: "Where did Philip LaSalle build dams?", a: "Paul’s 1923 birth record, the 1930 and 1940 censuses, and Corps of Engineers district records should show where Philip and Mary lived and which projects he worked on." },
    { q: "Where in Limerick and Kerry?", a: "Patrick Roche’s and Mary O’Connell’s Irish birth records would confirm their parishes. The 1911 census points to Croom, Co. Limerick, and Knocknagashel, Co. Kerry." },
    { q: "Who were Francis Kent’s parents?", a: "His 1896 birth record, or Francis and Helen’s marriage record (c.1928–30), would name them. A Mary L. Kent at his 1924 address may be his mother." }
  ]
};
