// Cada línea: año original|artista|título
const RAW = `
1958|Ritchie Valens|La Bamba
1958|Chuck Berry|Johnny B. Goode
1961|Ben E. King|Stand by Me
1963|The Ronettes|Be My Baby
1964|Roy Orbison|Oh, Pretty Woman
1965|The Rolling Stones|(I Can't Get No) Satisfaction
1965|The Beatles|Yesterday
1966|The Beach Boys|Good Vibrations
1966|Los Bravos|Black Is Black
1967|The Doors|Light My Fire
1967|Aretha Franklin|Respect
1967|Louis Armstrong|What a Wonderful World
1968|Massiel|La, la, la
1968|The Rolling Stones|Jumpin' Jack Flash
1969|Creedence Clearwater Revival|Proud Mary
1969|David Bowie|Space Oddity
1969|Fórmula V|Cuéntame
1970|The Beatles|Let It Be
1970|Black Sabbath|Paranoid
1971|John Lennon|Imagine
1971|Nino Bravo|Libre
1971|Led Zeppelin|Stairway to Heaven
1972|Deep Purple|Smoke on the Water
1972|Nino Bravo|Un beso y una flor
1973|Mocedades|Eres tú
1973|Camilo Sesto|Algo de mí
1974|ABBA|Waterloo
1974|Lynyrd Skynyrd|Sweet Home Alabama
1975|Queen|Bohemian Rhapsody
1975|Cecilia|Un ramito de violetas
1976|Eagles|Hotel California
1976|ABBA|Dancing Queen
1976|Jeanette|Porque te vas
1977|Bee Gees|Stayin' Alive
1977|Fleetwood Mac|Dreams
1978|Village People|Y.M.C.A.
1978|Gloria Gaynor|I Will Survive
1978|Miguel Bosé|Super Superman
1979|Michael Jackson|Don't Stop 'Til You Get Enough
1979|Pink Floyd|Another Brick in the Wall, Pt. 2
1979|AC/DC|Highway to Hell
1979|The Police|Message in a Bottle
1980|AC/DC|Back in Black
1980|Queen|Another One Bites the Dust
1980|Tequila|Salta
1981|Soft Cell|Tainted Love
1981|Journey|Don't Stop Believin'
1982|Michael Jackson|Billie Jean
1982|Survivor|Eye of the Tiger
1982|Miguel Ríos|Bienvenidos
1982|Mecano|Me colé en una fiesta
1983|The Police|Every Breath You Take
1983|Cyndi Lauper|Girls Just Want to Have Fun
1983|Nacha Pop|Chica de ayer
1984|Wham!|Wake Me Up Before You Go-Go
1984|Alaska y Dinarama|Ni tú ni nadie
1984|Bruce Springsteen|Dancing in the Dark
1984|Hombres G|Devuélveme a mi chica
1985|a-ha|Take On Me
1985|Radio Futura|Escuela de calor
1986|Europe|The Final Countdown
1986|Bon Jovi|Livin' on a Prayer
1986|El Último de la Fila|Insurrección
1987|Guns N' Roses|Sweet Child o' Mine
1987|Whitney Houston|I Wanna Dance with Somebody
1987|Los Toreros Muertos|Mi agüita amarilla
1988|Mecano|Mujer contra mujer
1988|Gipsy Kings|Bamboléo
1989|Madonna|Like a Prayer
1989|Los Rodríguez|Sin documentos
1990|Vanilla Ice|Ice Ice Baby
1990|Juan Luis Guerra|La bilirrubina
1990|Héroes del Silencio|Entre dos tierras
1991|Nirvana|Smells Like Teen Spirit
1991|R.E.M.|Losing My Religion
1991|Metallica|Enter Sandman
1991|Seguridad Social|Chiquilla
1992|Whitney Houston|I Will Always Love You
1992|Snap!|Rhythm Is a Dancer
1993|4 Non Blondes|What's Up?
1993|Los del Río|Macarena
1993|Haddaway|What Is Love
1994|The Cranberries|Zombie
1994|Oasis|Live Forever
1994|Celtas Cortos|20 de abril
1995|Coolio|Gangsta's Paradise
1995|Alanis Morissette|Ironic
1995|Ella Baila Sola|Lo echamos a suertes
1996|Spice Girls|Wannabe
1996|Jarabe de Palo|La flaca
1997|Aqua|Barbie Girl
1997|Alejandro Sanz|Corazón partío
1997|The Verve|Bitter Sweet Symphony
1998|Britney Spears|...Baby One More Time
1998|Cher|Believe
1998|La Oreja de Van Gogh|El 28
1999|Santana|Smooth
1999|Lou Bega|Mambo No. 5
1999|Estopa|La raja de tu falda
2000|Eminem|Stan
2000|La Oreja de Van Gogh|París
2000|Coldplay|Yellow
2001|Shakira|Whenever, Wherever
2001|Kylie Minogue|Can't Get You Out of My Head
2002|Las Ketchup|Aserejé
2002|Eminem|Lose Yourself
2002|David Bisbal|Ave María
2003|The White Stripes|Seven Nation Army
2003|Beyoncé|Crazy in Love
2003|OutKast|Hey Ya!
2004|The Killers|Mr. Brightside
2004|Daddy Yankee|Gasolina
2004|Bebe|Malo
2005|Juanes|La camisa negra
2005|Gorillaz|Feel Good Inc.
2005|Amaral|El universo sobre mí
2006|Amy Winehouse|Rehab
2006|Shakira|Hips Don't Lie
2006|El Canto del Loco|Besos
2007|Rihanna|Umbrella
2007|Mika|Relax, Take It Easy
2008|Coldplay|Viva la Vida
2008|Lady Gaga|Poker Face
2008|Katy Perry|I Kissed a Girl
2009|The Black Eyed Peas|I Gotta Feeling
2009|Shakira|Waka Waka
2010|Adele|Rolling in the Deep
2010|Bruno Mars|Just the Way You Are
2011|Gotye|Somebody That I Used to Know
2011|Michel Teló|Ai Se Eu Te Pego
2011|Pablo Alborán|Solamente tú
2012|PSY|Gangnam Style
2012|Carly Rae Jepsen|Call Me Maybe
2013|Daft Punk|Get Lucky
2013|Pharrell Williams|Happy
2013|Avicii|Wake Me Up
2014|Mark Ronson|Uptown Funk
2014|Enrique Iglesias|Bailando
2014|Ed Sheeran|Thinking Out Loud
2015|Adele|Hello
2015|Álvaro Soler|El mismo sol
2016|Carlos Vives|La bicicleta
2016|The Weeknd|Starboy
2017|Luis Fonsi|Despacito
2017|Ed Sheeran|Shape of You
2017|J Balvin|Mi gente
2018|Rosalía|Malamente
2018|Lady Gaga|Shallow
2019|Billie Eilish|bad guy
2019|The Weeknd|Blinding Lights
2019|Tones and I|Dance Monkey
2020|Dua Lipa|Levitating
2020|Bad Bunny|Dákiti
2020|BTS|Dynamite
2021|C. Tangana|Tú me dejaste de querer
2021|Olivia Rodrigo|drivers license
2021|Rauw Alejandro|Todo de ti
2022|Harry Styles|As It Was
2022|Rosalía|Despechá
2022|Quevedo|Quevedo: Bzrp Music Sessions, Vol. 52
2022|Chanel|SloMo
2023|Miley Cyrus|Flowers
2023|Shakira|Shakira: Bzrp Music Sessions, Vol. 53
2024|Sabrina Carpenter|Espresso
2024|Nebulossa|Zorra
`;
const SONGS = RAW.trim().split("\n").map((l, i) => {
  const [year, artist, title] = l.split("|");
  return { id: i, year: Number(year), artist, title };
});
