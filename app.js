/* ==========================================================================
   BornPaper — The Day You Were Born
   Pure client-side keepsake newspaper generator.
   No frameworks, no network requests, no uploads: everything stays on-device.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Verified fact packs — 28 milestone birth years (1960–2005).
     Sources (checked Dec 2026):
       • Gasoline: U.S. Energy Information Administration, Annual Energy Review
         Table 5.24 — retail motor gasoline, nominal $/gallon. Regular (leaded)
         through 1989; unleaded regular from 1990 onward.
       • Stamp: USPS Historian, "Rates for Domestic Letters Since 1863" —
         first-class 1 oz rate in effect at year's end.
       • Minimum wage: U.S. Department of Labor (FLSA history) and U.S. Census
         Bureau, Statistical Abstract — federal rate in effect at year's end.
       • Movies: Academy Award Best Picture winners (AMPAS) — film release year
         (awarded the following spring).
       • Songs: Billboard Year-End Hot 100 No. 1 singles.
       • Events: Wikipedia year pages (January–December dates), cross-checked
         against NASA, HISTORY and Britannica where noted in README.md.
     Every card can be edited on the page; other years start blank and editable.
     ------------------------------------------------------------------------ */
  const FACT_PACKS = {
    1960: {
      'h1-date': 'Feb 1',
      'h1-text': 'Four Black college students begin a sit-in at a segregated Woolworth’s lunch counter in Greensboro, North Carolina.',
      'h2-date': 'Aug 25',
      'h2-text': 'The 1960 Summer Olympics open in Rome, welcoming athletes from 83 nations.',
      'movie-title': 'The Apartment',
      'movie-note': 'Best Picture of 1960 — directed by Billy Wilder',
      'song-title': 'Theme from A Summer Place',
      'song-note': 'Percy Faith · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '31¢',
      'num-stamp': '4¢',
      'num-wage': '$1.00',
      'sports': 'The Summer Olympics open in Rome; Cassius Clay wins light-heavyweight boxing gold.'
    },
    1963: {
      'h1-date': 'Aug 28',
      'h1-text': 'Martin Luther King Jr. delivers his “I Have a Dream” speech at the Lincoln Memorial in Washington.',
      'h2-date': 'Nov 22',
      'h2-text': 'President John F. Kennedy is assassinated while riding in a motorcade in Dallas, Texas.',
      'movie-title': 'Tom Jones',
      'movie-note': 'Best Picture of 1963 — directed by Tony Richardson',
      'song-title': 'Surfin’ U.S.A.',
      'song-note': 'The Beach Boys · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '30¢',
      'num-stamp': '5¢',
      'num-wage': '$1.25',
      'sports': 'The Los Angeles Dodgers sweep the Yankees in the World Series; Chuck McKinley wins Wimbledon.'
    },
    1965: {
      'h1-date': 'Jul 14',
      'h1-text': 'NASA’s Mariner 4 flies past Mars, returning the first close-up images ever taken of another planet.',
      'h2-date': 'Aug 6',
      'h2-text': 'President Lyndon B. Johnson signs the Voting Rights Act into law.',
      'movie-title': 'The Sound of Music',
      'movie-note': 'Best Picture of 1965 — directed by Robert Wise',
      'song-title': 'Wooly Bully',
      'song-note': 'Sam the Sham and the Pharaohs · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '31¢',
      'num-stamp': '5¢',
      'num-wage': '$1.25',
      'sports': 'Jim Clark wins the Indianapolis 500 and later the Formula One world championship.'
    },
    1966: {
      'h1-date': 'Jul 1',
      'h1-text': 'Medicare begins in the United States as the new health program takes effect.',
      'h2-date': 'Sep 8',
      'h2-text': 'Star Trek premieres on NBC with its first episode, “The Man Trap.”',
      'movie-title': 'A Man for All Seasons',
      'movie-note': 'Best Picture of 1966 — directed by Fred Zinnemann',
      'song-title': 'California Dreamin’',
      'song-note': 'The Mamas & the Papas · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '32¢',
      'num-stamp': '5¢',
      'num-wage': '$1.25',
      'sports': 'England beats West Germany 4–2 at Wembley to win its first FIFA World Cup.'
    },
    1970: {
      'h1-date': 'Apr 13',
      'h1-text': 'An oxygen tank explodes aboard Apollo 13, forcing the crew to abort its Moon mission and return to Earth.',
      'h2-date': 'May 4',
      'h2-text': 'Ohio National Guardsmen open fire on a Vietnam War protest at Kent State University, killing four students.',
      'movie-title': 'Patton',
      'movie-note': 'Best Picture of 1970 — directed by Franklin J. Schaffner',
      'song-title': 'Bridge Over Troubled Water',
      'song-note': 'Simon & Garfunkel · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '36¢',
      'num-stamp': '6¢',
      'num-wage': '$1.60',
      'sports': 'Brazil beats Italy 4–1 in Mexico City to win its third FIFA World Cup.'
    },
    1975: {
      'h1-date': 'Apr 30',
      'h1-text': 'Saigon falls to North Vietnamese forces, ending the Vietnam War.',
      'h2-date': 'Jul 17',
      'h2-text': 'An American Apollo spacecraft and a Soviet Soyuz spacecraft dock in orbit in the first such link-up.',
      'movie-title': 'One Flew Over the Cuckoo’s Nest',
      'movie-note': 'Best Picture of 1975 — directed by Miloš Forman',
      'song-title': 'Love Will Keep Us Together',
      'song-note': 'Captain & Tennille · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '57¢',
      'num-stamp': '13¢',
      'num-wage': '$2.10',
      'sports': 'The Cincinnati Reds win the World Series in seven games; Arthur Ashe becomes the first Black man to win Wimbledon.'
    },
    1976: {
      'h1-date': 'Jul 4',
      'h1-text': 'The United States celebrates its Bicentennial — 200 years since the Declaration of Independence.',
      'h2-date': 'Jul 20',
      'h2-text': 'NASA’s Viking 1 lander touches down on Mars and sends back the first close-up photos from the surface.',
      'movie-title': 'Rocky',
      'movie-note': 'Best Picture of 1976 — directed by John G. Avildsen',
      'song-title': 'Silly Love Songs',
      'song-note': 'Wings · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '59¢',
      'num-stamp': '13¢',
      'num-wage': '$2.30',
      'sports': 'Montreal hosts the Summer Olympics; 14-year-old Nadia Comăneci scores the first perfect 10 in gymnastics.'
    },
    1980: {
      'h1-date': 'May 18',
      'h1-text': 'Mount St. Helens erupts in Washington State, killing 57 people and causing billions of dollars in damage.',
      'h2-date': 'Dec 8',
      'h2-text': 'John Lennon is shot and killed outside his New York City apartment building, The Dakota.',
      'movie-title': 'Ordinary People',
      'movie-note': 'Best Picture of 1980 — directed by Robert Redford',
      'song-title': 'Call Me',
      'song-note': 'Blondie · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.19',
      'num-stamp': '15¢',
      'num-wage': '$3.10',
      'sports': 'The U.S. hockey team stuns the Soviet Union 4–3 in the “Miracle on Ice” at the Lake Placid Winter Olympics.'
    },
    1981: {
      'h1-date': 'Jan 20',
      'h1-text': 'Iran releases the 52 Americans held for 444 days, ending the hostage crisis.',
      'h2-date': 'Apr 12',
      'h2-text': 'Space Shuttle Columbia launches on STS-1, the first flight of NASA’s shuttle program.',
      'movie-title': 'Chariots of Fire',
      'movie-note': 'Best Picture of 1981 — directed by Hugh Hudson',
      'song-title': 'Bette Davis Eyes',
      'song-note': 'Kim Carnes · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.31',
      'num-stamp': '20¢',
      'num-wage': '$3.35',
      'sports': 'John McEnroe wins his first Wimbledon title; the Los Angeles Dodgers win the World Series.'
    },
    1982: {
      'h1-date': 'Apr 2',
      'h1-text': 'Argentine forces invade the Falkland Islands, beginning the Falklands War with the United Kingdom.',
      'h2-date': 'Jun 11',
      'h2-text': 'E.T. the Extra-Terrestrial is released in U.S. theaters, directed by Steven Spielberg.',
      'movie-title': 'Gandhi',
      'movie-note': 'Best Picture of 1982 — directed by Richard Attenborough',
      'song-title': 'Physical',
      'song-note': 'Olivia Newton-John · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.22',
      'num-stamp': '20¢',
      'num-wage': '$3.35',
      'sports': 'Italy beats West Germany 3–1 to win the FIFA World Cup; the San Francisco 49ers win Super Bowl XVI.'
    },
    1983: {
      'h1-date': 'Jun 18',
      'h1-text': 'Sally Ride becomes the first American woman in space aboard Space Shuttle Challenger.',
      'h2-date': 'Sep 1',
      'h2-text': 'Korean Air Lines Flight 007 is shot down by a Soviet fighter, killing all 269 people aboard.',
      'movie-title': 'Terms of Endearment',
      'movie-note': 'Best Picture of 1983 — directed by James L. Brooks',
      'song-title': 'Every Breath You Take',
      'song-note': 'The Police · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.16',
      'num-stamp': '20¢',
      'num-wage': '$3.35',
      'sports': 'Australia II wins the America’s Cup, ending the New York Yacht Club’s 132-year hold on the trophy.'
    },
    1984: {
      'h1-date': 'Jan 24',
      'h1-text': 'Steve Jobs unveils the Macintosh personal computer to an audience in California.',
      'h2-date': 'Jul 28',
      'h2-text': 'The 1984 Summer Olympics open in Los Angeles, California.',
      'movie-title': 'Amadeus',
      'movie-note': 'Best Picture of 1984 — directed by Miloš Forman',
      'song-title': 'When Doves Cry',
      'song-note': 'Prince · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.13',
      'num-stamp': '20¢',
      'num-wage': '$3.35',
      'sports': 'The Summer Olympics open in Los Angeles; Carl Lewis wins four gold medals in track and field.'
    },
    1985: {
      'h1-date': 'Jul 13',
      'h1-text': 'Live Aid concerts in London and Philadelphia raise millions for famine relief in Ethiopia.',
      'h2-date': 'Sep 1',
      'h2-text': 'The wreck of the RMS Titanic is located by a joint American-French expedition in the North Atlantic.',
      'movie-title': 'Out of Africa',
      'movie-note': 'Best Picture of 1985 — directed by Sydney Pollack',
      'song-title': 'Careless Whisper',
      'song-note': 'George Michael · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.12',
      'num-stamp': '22¢',
      'num-wage': '$3.35',
      'sports': 'Boris Becker, 17, wins Wimbledon; the Kansas City Royals win the World Series in seven games.'
    },
    1986: {
      'h1-date': 'Jan 28',
      'h1-text': 'The Space Shuttle Challenger breaks apart 73 seconds after liftoff, claiming all seven crew members.',
      'h2-date': 'Apr 26',
      'h2-text': 'A reactor explodes at the Chernobyl nuclear plant in the Soviet Union — the worst nuclear disaster in history.',
      'movie-title': 'Platoon',
      'movie-note': 'Best Picture of 1986 — directed by Oliver Stone',
      'song-title': 'That’s What Friends Are For',
      'song-note': 'Dionne & Friends · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '86¢',
      'num-stamp': '22¢',
      'num-wage': '$3.35',
      'sports': 'Argentina, led by Diego Maradona, beats West Germany 3–2 to win the FIFA World Cup in Mexico.'
    },
    1987: {
      'h1-date': 'Jun 12',
      'h1-text': 'In Berlin, President Reagan challenges Soviet leader Mikhail Gorbachev to “tear down this wall.”',
      'h2-date': 'Oct 19',
      'h2-text': '“Black Monday”: stock markets around the world plunge sharply, led by Wall Street.',
      'movie-title': 'The Last Emperor',
      'movie-note': 'Best Picture of 1987 — directed by Bernardo Bertolucci',
      'song-title': 'Walk Like an Egyptian',
      'song-note': 'The Bangles · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '90¢',
      'num-stamp': '22¢',
      'num-wage': '$3.35',
      'sports': 'New Zealand wins the inaugural Rugby World Cup; the Minnesota Twins win the World Series in seven games.'
    },
    1988: {
      'h1-date': 'Nov 8',
      'h1-text': 'George H. W. Bush is elected the 41st President of the United States.',
      'h2-date': 'Dec 21',
      'h2-text': 'Pan Am Flight 103 is blown up over Lockerbie, Scotland, killing 270 people.',
      'movie-title': 'Rain Man',
      'movie-note': 'Best Picture of 1988 — directed by Barry Levinson',
      'song-title': 'Faith',
      'song-note': 'George Michael · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '90¢',
      'num-stamp': '25¢',
      'num-wage': '$3.35',
      'sports': 'Steffi Graf completes the Golden Slam at the Seoul Olympics; the Dodgers win the World Series.'
    },
    1989: {
      'h1-date': 'Mar 24',
      'h1-text': 'The Exxon Valdez runs aground in Alaska’s Prince William Sound, spilling millions of gallons of oil.',
      'h2-date': 'Nov 9',
      'h2-text': 'The Berlin Wall falls as East Germany opens its borders to the West.',
      'movie-title': 'Driving Miss Daisy',
      'movie-note': 'Best Picture of 1989 — directed by Bruce Beresford',
      'song-title': 'Look Away',
      'song-note': 'Chicago · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.00',
      'num-stamp': '25¢',
      'num-wage': '$3.35',
      'sports': 'The Oakland Athletics win the “Earthquake Series”; the Calgary Flames win their first Stanley Cup.'
    },
    1990: {
      'h1-date': 'Apr 24',
      'h1-text': 'The Hubble Space Telescope launches aboard Space Shuttle Discovery, opening a new window on the universe.',
      'h2-date': 'Oct 3',
      'h2-text': 'East and West Germany reunify into a single nation after decades of division.',
      'movie-title': 'Dances With Wolves',
      'movie-note': 'Best Picture of 1990 — directed by Kevin Costner',
      'song-title': 'Hold On',
      'song-note': 'Wilson Phillips · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.16',
      'num-stamp': '25¢',
      'num-wage': '$3.80',
      'sports': 'West Germany beats Argentina 1–0 in Rome to win its third FIFA World Cup.'
    },
    1991: {
      'h1-date': 'Jan 16',
      'h1-text': 'Operation Desert Storm begins with air strikes against Iraq, launching the Gulf War.',
      'h2-date': 'Dec 26',
      'h2-text': 'The Supreme Soviet formally dissolves the Soviet Union, ending the Cold War.',
      'movie-title': 'The Silence of the Lambs',
      'movie-note': 'Best Picture of 1991 — directed by Jonathan Demme',
      'song-title': '(Everything I Do) I Do It for You',
      'song-note': 'Bryan Adams · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.14',
      'num-stamp': '29¢',
      'num-wage': '$4.25',
      'sports': 'The Chicago Bulls win their first NBA championship as Michael Jordan takes Finals MVP.'
    },
    1992: {
      'h1-date': 'Apr 29',
      'h1-text': 'Riots erupt in Los Angeles after four police officers are acquitted in the Rodney King beating trial.',
      'h2-date': 'Nov 3',
      'h2-text': 'Bill Clinton is elected the 42nd President of the United States, defeating George H. W. Bush.',
      'movie-title': 'Unforgiven',
      'movie-note': 'Best Picture of 1992 — directed by Clint Eastwood',
      'song-title': 'End of the Road',
      'song-note': 'Boyz II Men · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.13',
      'num-stamp': '29¢',
      'num-wage': '$4.25',
      'sports': 'The U.S. “Dream Team” wins basketball gold at the Barcelona Summer Olympics.'
    },
    1994: {
      'h1-date': 'Apr 27',
      'h1-text': 'South Africa holds its first fully multiracial elections; Nelson Mandela wins the presidency.',
      'h2-date': 'May 6',
      'h2-text': 'The Channel Tunnel officially opens between England and France.',
      'movie-title': 'Forrest Gump',
      'movie-note': 'Best Picture of 1994 — directed by Robert Zemeckis',
      'song-title': 'The Sign',
      'song-note': 'Ace of Base · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.11',
      'num-stamp': '29¢',
      'num-wage': '$4.25',
      'sports': 'Brazil beats Italy on penalties to win the FIFA World Cup; a players’ strike cancels the World Series.'
    },
    1995: {
      'h1-date': 'Apr 19',
      'h1-text': 'The Oklahoma City bombing kills 168 people at the Alfred P. Murrah Federal Building.',
      'h2-date': 'Aug 24',
      'h2-text': 'Microsoft releases Windows 95 to the public.',
      'movie-title': 'Braveheart',
      'movie-note': 'Best Picture of 1995 — directed by Mel Gibson',
      'song-title': 'Gangsta’s Paradise',
      'song-note': 'Coolio feat. L.V. · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.15',
      'num-stamp': '32¢',
      'num-wage': '$4.25',
      'sports': 'South Africa wins the Rugby World Cup on home soil, beating New Zealand in the final.'
    },
    1996: {
      'h1-date': 'Jul 5',
      'h1-text': 'Dolly the sheep is born at Scotland’s Roslin Institute — the first mammal cloned from an adult cell.',
      'h2-date': 'Jul 19',
      'h2-text': 'The Summer Olympics open in Atlanta, Georgia; 197 nations compete through August 4.',
      'movie-title': 'The English Patient',
      'movie-note': 'Best Picture of 1996 — directed by Anthony Minghella',
      'song-title': 'Macarena (Bayside Boys Mix)',
      'song-note': 'Los del Río · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.23',
      'num-stamp': '32¢',
      'num-wage': '$4.75',
      'sports': 'The Summer Olympics open in Atlanta; Muhammad Ali lights the Olympic cauldron.'
    },
    1998: {
      'h1-date': 'Sep 4',
      'h1-text': 'Google is founded in Menlo Park, California, by Stanford graduate students Larry Page and Sergey Brin.',
      'h2-date': 'Dec 19',
      'h2-text': 'The U.S. House of Representatives impeaches President Bill Clinton.',
      'movie-title': 'Shakespeare in Love',
      'movie-note': 'Best Picture of 1998 — directed by John Madden',
      'song-title': 'Too Close',
      'song-note': 'Next · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.06',
      'num-stamp': '32¢',
      'num-wage': '$5.15',
      'sports': 'France beats Brazil 3–0 to win the FIFA World Cup on home soil.'
    },
    1999: {
      'h1-date': 'Mar 24',
      'h1-text': 'NATO launches air strikes against Yugoslavia, its first attack on a sovereign state.',
      'h2-date': 'Apr 20',
      'h2-text': 'Two students open fire at Columbine High School in Colorado, killing 13 people before taking their own lives.',
      'movie-title': 'American Beauty',
      'movie-note': 'Best Picture of 1999 — directed by Sam Mendes',
      'song-title': 'Believe',
      'song-note': 'Cher · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.17',
      'num-stamp': '33¢',
      'num-wage': '$5.15',
      'sports': 'The U.S. women’s national team wins the FIFA Women’s World Cup, beating China on penalties.'
    },
    2000: {
      'h1-date': 'Sep 15',
      'h1-text': 'The Summer Olympics open in Sydney, Australia, with athletes from 199 nations competing.',
      'h2-date': 'Oct 26',
      'h2-text': 'The PlayStation 2 goes on sale in North America after its March launch in Japan.',
      'movie-title': 'Gladiator',
      'movie-note': 'Best Picture of 2000 — directed by Ridley Scott',
      'song-title': 'Breathe',
      'song-note': 'Faith Hill · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.51',
      'num-stamp': '33¢',
      'num-wage': '$5.15',
      'sports': 'Sydney hosts the Summer Olympics; Cathy Freeman lights the cauldron and wins 400m gold.'
    },
    2001: {
      'h1-date': 'Jan 15',
      'h1-text': 'Wikipedia is launched, beginning as a free online encyclopedia that anyone can edit.',
      'h2-date': 'Sep 11',
      'h2-text': 'Terrorists hijack four airliners and attack the World Trade Center and the Pentagon, killing nearly 3,000 people.',
      'movie-title': 'A Beautiful Mind',
      'movie-note': 'Best Picture of 2001 — directed by Ron Howard',
      'song-title': 'Hanging by a Moment',
      'song-note': 'Lifehouse · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$1.46',
      'num-stamp': '34¢',
      'num-wage': '$5.15',
      'sports': 'The Arizona Diamondbacks beat the New York Yankees in seven games to win the World Series.'
    },
    2005: {
      'h1-date': 'Jul 7',
      'h1-text': 'Four coordinated suicide bombings hit London’s transport network, killing 52 people and injuring over 700.',
      'h2-date': 'Aug 29',
      'h2-text': 'Hurricane Katrina makes landfall on the U.S. Gulf Coast, flooding New Orleans and killing over a thousand people.',
      'movie-title': 'Crash',
      'movie-note': 'Best Picture of 2005 — directed by Paul Haggis',
      'song-title': 'We Belong Together',
      'song-note': 'Mariah Carey · No. 1 on Billboard’s year-end Hot 100',
      'num-gas': '$2.30',
      'num-stamp': '37¢',
      'num-wage': '$5.15',
      'sports': 'The Chicago White Sox sweep the Houston Astros to win their first World Series since 1917.'
    }
  };

  const FACT_FIELDS = [
    'h1-date', 'h1-text', 'h2-date', 'h2-text',
    'movie-title', 'movie-note', 'song-title', 'song-note',
    'num-gas', 'num-stamp', 'num-wage', 'sports'
  ];

  const COPY_FIELDS = ['subtitle', 'message', 'caption'];

  /* ------------------------------------------------------------------------
     Front-page headline templates
     ------------------------------------------------------------------------ */
  const TEMPLATES = {
    birthday: {
      label: 'Birthday Edition',
      kicker: 'A Keepsake Birthday Edition',
      datelineMid: 'SPECIAL EDITION',
      headline: function (c) {
        return (c.age !== null && c.age > 0 ? 'Happy ' + ordinal(c.age) + ' Birthday, ' : 'Happy Birthday, ') + c.name + '!';
      },
      subtitle: function (c) {
        return c.age ? 'A keepsake front page honoring ' + c.name + ' on their ' + ordinal(c.age) + ' birthday.' : 'A keepsake front page honoring ' + c.name + '.';
      },
      occasion: function (c) {
        return (c.age !== null && c.age > 0) ? ordinal(c.age) + ' Birthday' : 'Birthday';
      },
      dateline: function (c) {
        return 'CELEBRATING: ' + (c.age !== null && c.age > 0 ? (ordinal(c.age) + ' BIRTHDAY') : 'BIRTHDAY');
      },
      message: function (c) {
        var lead = (c.age !== null && c.age > 0 ? 'Happy ' + ordinal(c.age) + ' Birthday, ' : 'Happy Birthday, ') + c.name + '!';
        return lead + ' Here’s to a year full of good health, good company, and moments worth keeping.';
      }
    },
    anniversary: {
      label: 'Anniversary Edition',
      kicker: 'A Keepsake Anniversary Edition',
      datelineMid: 'ANNIVERSARY EDITION',
      headline: function (c) {
        return (c.age !== null && c.age > 0 ? 'Happy ' + ordinal(c.age) + ' Anniversary, ' : 'Happy Anniversary, ') + c.name + '!';
      },
      subtitle: function (c) {
        return c.age
          ? 'A special anniversary edition celebrating ' + c.name + ' — ' + c.age + ' years of love, laughter, and togetherness.'
          : 'A special anniversary edition celebrating ' + c.name + ' and a love story worth keeping.';
      },
      occasion: function (c) {
        return (c.age !== null && c.age > 0) ? ordinal(c.age) + ' Anniversary' : 'Anniversary';
      },
      dateline: function (c) {
        return 'CELEBRATING: ' + (c.age !== null && c.age > 0 ? (ordinal(c.age) + ' ANNIVERSARY') : 'ANNIVERSARY');
      },
      message: function (c) {
        if (c.valid) {
          return (c.age > 0 ? c.age + ' years ago, on ' : 'On ') + c.weekday + ', ' + c.monthName + ' ' + c.day + ', ' + c.year +
            ', a beautiful story began. Here’s to ' + c.name + ' and every chapter still to come.';
        }
        return 'Here’s to ' + c.name + ' and every chapter still to come.';
      }
    },
    retirement: {
      label: 'Retirement Edition',
      kicker: 'Retirement Keepsake Edition',
      datelineMid: 'RETIREMENT EDITION',
      headline: function (c) { return 'A Life Well Lived: ' + c.name; },
      subtitle: function (c) {
        return 'Honoring ' + c.name + (c.age ? ' on ' + c.age + ' years' : ' on a lifetime') + ' of work, wisdom, and well-earned rest.';
      },
      occasion: function () { return 'Retirement Tribute'; },
      dateline: function () { return 'A LIFETIME OF WORK'; },
      message: function (c) {
        return 'After years of early mornings and hard-won victories, ' + c.name +
          ' has earned every slow sunrise ahead. Here’s to the next adventure.';
      }
    },
    baby: {
      label: 'Welcome Baby Gazette',
      kicker: 'Welcome Baby Gazette',
      datelineMid: 'WELCOME EDITION',
      headline: function (c) { return 'Welcome to the World, ' + c.name + '!'; },
      subtitle: function (c) {
        return c.valid
          ? 'A keepsake birth announcement welcoming ' + c.name + ', born ' + c.weekday + ', ' + c.monthName + ' ' + c.day + ', ' + c.year + '.'
          : 'A keepsake birth announcement welcoming ' + c.name + ' to the world.';
      },
      occasion: function () { return 'New Arrival'; },
      dateline: function () { return 'WELCOME TO THE WORLD'; },
      message: function (c) {
        if (c.valid) {
          return 'On ' + c.weekday + ', ' + c.monthName + ' ' + c.day + ', ' + c.year +
            ', the world met ' + c.name + ' — and everything got a little brighter. Welcome, little one.';
        }
        return 'Welcome to the world, ' + c.name + '.';
      }
    }
  };

  /* ------------------------------------------------------------------------
     Newspaper theme presets (8) — CSS variables + light paper texture.
     ------------------------------------------------------------------------ */
  const THEMES = {
    classic:  { label: 'Classic Cream' },
    aged:     { label: 'Aged Vintage' },
    modern:   { label: 'Modern Times' },
    midnight: { label: 'Midnight Special' },
    rose:     { label: 'Rose Anniversary' },
    emerald:  { label: 'Emerald Chronicle' },
    royal:    { label: 'Royal Gazette' },
    amber:    { label: 'Retro Amber' }
  };

  /* ------------------------------------------------------------------------
     One-click edition presets — a complete front page with verified facts.
     Also reachable from URL deep links: ?year=1986 or ?occasion=retirement
     ------------------------------------------------------------------------ */
  const PRESETS = {
    birthday:    { name: 'Sarah Mitchell', birthDate: '1976-06-14', template: 'birthday',    theme: 'classic' },
    '1976':      { name: 'Sarah Mitchell', birthDate: '1976-06-14', template: 'birthday',    theme: 'classic' },
    '1986':      { name: 'Sarah Mitchell', birthDate: '1986-05-20', template: 'birthday',    theme: 'aged' },
    '1996':      { name: 'Sarah Mitchell', birthDate: '1996-06-14', template: 'birthday',    theme: 'midnight' },
    anniversary: { name: 'Emma & Daniel',  birthDate: '1976-06-14', template: 'anniversary', theme: 'rose' },
    retirement:  { name: 'Robert Hayes',   birthDate: '1960-06-14', template: 'retirement',  theme: 'royal' },
    baby:        { name: 'Lily Rose',      birthDate: '2026-07-04', template: 'baby',        theme: 'emerald' }
  };

  /* ------------------------------------------------------------------------
     Small helpers
     ------------------------------------------------------------------------ */
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  function ordinal(n) {
    var s = ['th', 'st', 'nd', 'rd'];
    var v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function parseISODate(str) {
    if (typeof str !== 'string') return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(str);
    if (!m) return null;
    var y = parseInt(m[1], 10), mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
    var dt = new Date(y, mo - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
    return { y: y, m: mo, d: d, dt: dt };
  }

  function todayDate() {
    var n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }

  function getContext() {
    var rawName = (state.name || '').trim();
    var name = rawName || 'Someone Special';
    var parsed = parseISODate(state.birthDate);
    var today = todayDate();
    var tY = today.getFullYear(), tM = today.getMonth() + 1, tD = today.getDate();
    var ctx = {
      name: name,
      first: name.split(/\s+/)[0] || name,
      valid: false,
      age: null,
      ageText: 'Birthday',
      weekday: '',
      monthName: '',
      day: 0,
      year: null,
      days: null
    };
    if (parsed && parsed.dt <= today) {
      ctx.valid = true;
      ctx.year = parsed.y;
      ctx.day = parsed.d;
      ctx.monthName = MONTHS[parsed.m - 1];
      ctx.weekday = WEEKDAYS[parsed.dt.getDay()];
      var age = tY - parsed.y;
      if (tM < parsed.m || (tM === parsed.m && tD < parsed.d)) age--;
      ctx.age = age;
      ctx.ageText = age <= 0 ? 'Birthday' : ordinal(age) + ' Birthday';
      ctx.days = Math.round((Date.UTC(tY, tM - 1, tD) - Date.UTC(parsed.y, parsed.m - 1, parsed.d)) / 86400000);
    }
    return ctx;
  }

  /* ------------------------------------------------------------------------
     State
     ------------------------------------------------------------------------ */
  var state = {
    name: '',
    birthDate: '',
    template: 'birthday',
    theme: 'classic',
    pageSize: 'letter',
    filter: 'original',
    photoDataUrl: null,
    photoName: '',
    subtitle: '',
    message: '',
    signature: '',
    caption: '',
    unlocked: false,
    factYear: null,
    pack: null,
    overrides: {}
  };

  var collapsed = false;
  var lastFocusedTrigger = null;
  var toastTimer = null;
  var sampleDefaults = null;

  /* ------------------------------------------------------------------------
     Local text draft (localStorage) — never sent anywhere.
     Text and edit state are saved automatically; a large photo is skipped
     silently so a quota error never interrupts editing.
     ------------------------------------------------------------------------ */
  var DRAFT_KEY = 'bornpaper.draft.v1';
  var DRAFT_PHOTO_LIMIT = 320000;
  var draftTimer = null;
  var draftDirty = false;

  /* ------------------------------------------------------------------------
     Lightweight referral param (?ref=) — letters/digits/_/-, max 32 chars.
     Kept in sessionStorage for this tab only; no network request, no popup.
     ------------------------------------------------------------------------ */
  var REF_KEY = 'bornpaper.ref';
  var REF_PATTERN = /^[A-Za-z0-9_-]{1,32}$/;
  var activeRef = null;

  /* ------------------------------------------------------------------------
     Text helpers
     ------------------------------------------------------------------------ */
  function setText(el, text) {
    if (!el) return;
    if (document.activeElement === el) return;
    var clean = text == null ? '' : String(text);
    if (el.textContent !== clean) el.textContent = clean;
  }

  function showToast(msg) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* ------------------------------------------------------------------------
     Coalesce preview re-renders into one animation frame per burst of input.
     Keeps fast typing (and fitHeadline's layout measurements) off the
     synchronous input path, so the preview stays smooth.
     ------------------------------------------------------------------------ */
  var rafId = 0;
  var rafNeedsAll = false;

  function scheduleRender(all) {
    if (all) rafNeedsAll = true;
    if (rafId) return;
    rafId = requestAnimationFrame(function () {
      rafId = 0;
      var runAll = rafNeedsAll;
      rafNeedsAll = false;
      if (runAll) renderAll(); else renderCopy();
    });
  }

  /* ------------------------------------------------------------------------
     Draft persistence helpers
     ------------------------------------------------------------------------ */
  function serializeDraft(includePhoto) {
    var draft = {
      v: 1,
      savedAt: Date.now(),
      name: state.name,
      birthDate: state.birthDate,
      template: state.template,
      theme: state.theme,
      pageSize: state.pageSize,
      filter: state.filter,
      subtitle: state.subtitle,
      message: state.message,
      signature: state.signature,
      caption: state.caption,
      overrides: state.overrides
    };
    if (includePhoto && state.photoDataUrl) {
      draft.photoDataUrl = state.photoDataUrl;
      draft.photoName = state.photoName;
    }
    return draft;
  }

  function saveDraftNow() {
    draftDirty = false;
    try {
      var json = JSON.stringify(serializeDraft(true));
      if (json.length > DRAFT_PHOTO_LIMIT) {
        json = JSON.stringify(serializeDraft(false));
      }
      localStorage.setItem(DRAFT_KEY, json);
    } catch (err) {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify(serializeDraft(false)));
      } catch (err2) { /* storage unavailable — editing keeps working in memory */ }
    }
  }

  function scheduleSaveDraft(delay) {
    draftDirty = true;
    clearTimeout(draftTimer);
    draftTimer = setTimeout(saveDraftNow, delay == null ? 220 : delay);
  }

  function readDraft() {
    try {
      var raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      var d = JSON.parse(raw);
      if (!d || d.v !== 1) return null;
      return d;
    } catch (err) {
      return null;
    }
  }

  function applyDraft(d) {
    if (!d) return null;
    if (typeof d.name === 'string') state.name = d.name.slice(0, 36);
    if (typeof d.birthDate === 'string' && parseISODate(d.birthDate)) state.birthDate = d.birthDate;
    if (typeof d.template === 'string' && TEMPLATES[d.template]) state.template = d.template;
    if (typeof d.theme === 'string' && THEMES[d.theme]) state.theme = d.theme;
    if (d.pageSize === 'a4' || d.pageSize === 'letter') state.pageSize = d.pageSize;
    if (d.filter === 'original' || d.filter === 'sepia' || d.filter === 'bw') state.filter = d.filter;
    ['subtitle', 'message', 'signature', 'caption'].forEach(function (k) {
      if (typeof d[k] === 'string') state[k] = d[k];
    });
    var overrides = {};
    if (d.overrides && typeof d.overrides === 'object') {
      FACT_FIELDS.forEach(function (f) {
        if (typeof d.overrides[f] === 'string') overrides[f] = d.overrides[f];
      });
    }
    // Photos are optional in a draft: only small data URLs are restored.
    if (typeof d.photoDataUrl === 'string' && d.photoDataUrl.indexOf('data:image/') === 0 &&
        d.photoDataUrl.length <= DRAFT_PHOTO_LIMIT) {
      state.photoDataUrl = d.photoDataUrl;
      state.photoName = typeof d.photoName === 'string' ? d.photoName.slice(0, 120) : 'photo.jpg';
    }
    $('#name').value = state.name;
    $('#birthdate').value = state.birthDate;
    $('#subtitle').value = state.subtitle;
    $('#message').value = state.message;
    $('#signature').value = state.signature;
    syncTemplateRadios();
    $$('input[name="filter"]').forEach(function (r) { r.checked = r.value === state.filter; });
    $$('input[name="pagesize"]').forEach(function (r) { r.checked = r.value === state.pageSize; });
    $$('input[name="theme"]').forEach(function (r) { r.checked = r.value === state.theme; });
    return overrides;
  }

  function templateValue() {
    var checked = $('input[name="template"]:checked');
    return checked && TEMPLATES[checked.value] ? checked.value : 'birthday';
  }

  function syncTemplateRadios() {
    $$('input[name="template"]').forEach(function (r) { r.checked = r.value === state.template; });
  }

  function readSampleDefaults() {
    var filterChecked = $('input[name="filter"]:checked');
    var sizeChecked = $('input[name="pagesize"]:checked');
    var themeChecked = $('input[name="theme"]:checked');
    return {
      name: $('#name').value,
      birthDate: $('#birthdate').value,
      template: templateValue(),
      theme: themeChecked ? themeChecked.value : 'classic',
      filter: filterChecked ? filterChecked.value : 'original',
      pageSize: sizeChecked ? sizeChecked.value : 'letter'
    };
  }

  function resetSample() {
    clearTimeout(draftTimer);
    draftDirty = false;
    try { localStorage.removeItem(DRAFT_KEY); } catch (err) { /* ignore */ }
    var d = sampleDefaults || { name: 'Sarah Mitchell', birthDate: '1976-06-14', template: 'birthday', theme: 'classic', filter: 'original', pageSize: 'letter' };
    state.name = d.name;
    state.birthDate = d.birthDate;
    state.template = d.template;
    state.theme = d.theme;
    state.filter = d.filter;
    state.pageSize = d.pageSize;
    state.subtitle = '';
    state.message = '';
    state.signature = '';
    state.caption = '';
    state.overrides = {};
    state.photoDataUrl = null;
    state.photoName = '';
    $('#name').value = state.name;
    $('#birthdate').value = state.birthDate;
    $('#subtitle').value = '';
    $('#message').value = '';
    $('#signature').value = '';
    syncTemplateRadios();
    $$('input[name="filter"]').forEach(function (r) { r.checked = r.value === state.filter; });
    $$('input[name="pagesize"]').forEach(function (r) { r.checked = r.value === state.pageSize; });
    $$('input[name="theme"]').forEach(function (r) { r.checked = r.value === state.theme; });
    setTheme(state.theme);
    var photoInput = $('#photo-input');
    if (photoInput) photoInput.value = '';
    syncFactYear(true);
    renderCopy();
    updateMessageCount();
    setPageSize(state.pageSize);
    applyPhoto();
    photoStatus('');
    showToast('Sample restored — local draft cleared.');
  }

  /* ------------------------------------------------------------------------
     One-click editions (sidebar presets, quick year picker, URL deep links)
     ------------------------------------------------------------------------ */
  function clearTemplateCopy() {
    state.subtitle = '';
    state.message = '';
    state.signature = '';
    state.caption = '';
    state.overrides = {};
    var sub = $('#subtitle'); if (sub) sub.value = '';
    var msg = $('#message'); if (msg) msg.value = '';
    var sig = $('#signature'); if (sig) sig.value = '';
  }

  function applyPreset(key) {
    var p = PRESETS[key];
    if (!p) return false;
    state.name = p.name;
    state.birthDate = p.birthDate;
    state.template = p.template;
    state.theme = p.theme;
    clearTemplateCopy();
    $('#name').value = state.name;
    $('#birthdate').value = state.birthDate;
    syncTemplateRadios();
    $$('input[name="theme"]').forEach(function (r) { r.checked = r.value === state.theme; });
    setTheme(state.theme);
    syncFactYear(true);
    renderCopy();
    updateMessageCount();
    scheduleSaveDraft(0);
    showToast('Preset loaded — change the name and date to make it yours.');
    return true;
  }

  function applyQuickYear(year, opts) {
    opts = opts || {};
    var y = parseInt(year, 10);
    if (!(y >= 1900 && y <= 2100)) return false;
    var parsed = parseISODate(state.birthDate) || { m: 6, d: 14 };
    state.birthDate = y + '-' + pad2(parsed.m) + '-' + pad2(parsed.d);
    if (!opts.keepTemplate) state.template = 'birthday';
    clearTemplateCopy();
    $('#birthdate').value = state.birthDate;
    syncTemplateRadios();
    syncFactYear(true);
    renderCopy();
    updateMessageCount();
    if (!opts.silent) {
      scheduleSaveDraft(0);
      showToast('Loaded the ' + y + ' edition — verified facts filled in.');
    }
    return true;
  }

  /* ------------------------------------------------------------------------
     Date → verified pack action bar (one-click fill / nearby years)
     ------------------------------------------------------------------------ */
  function nearestCoveredYears(year, count) {
    var years = Object.keys(FACT_PACKS).map(function (k) { return parseInt(k, 10); });
    years.sort(function (a, b) {
      var da = Math.abs(a - year), db = Math.abs(b - year);
      if (da !== db) return da - db;
      return a - b;
    });
    return years.slice(0, count || 2);
  }

  function packHasEdits(year) {
    var pack = FACT_PACKS[year];
    if (!pack) return false;
    return FACT_FIELDS.some(function (f) {
      if (!Object.prototype.hasOwnProperty.call(state.overrides, f)) return false;
      return String(state.overrides[f]).trim() !== String(pack[f] || '').trim();
    });
  }

  function updateDateAction() {
    var host = $('#date-action');
    if (!host) return;
    var parsed = parseISODate(state.birthDate);
    host.textContent = '';
    if (!parsed) {
      host.hidden = true;
      host.className = 'date-action';
      return;
    }
    var year = parsed.y;
    host.hidden = false;
    if (FACT_PACKS[year]) {
      var edited = packHasEdits(year);
      host.className = 'date-action is-covered' + (edited ? ' is-edited' : '');
      var msg = document.createElement('p');
      msg.className = 'date-action-msg';
      msg.textContent = edited
        ? 'You’ve edited the ' + year + ' edition — restore the verified version?'
        : 'Verified ' + year + ' headlines & sports are ready to fill.';
      host.appendChild(msg);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'date-fill-btn' + (edited ? ' is-refill' : '');
      btn.dataset.fillYear = String(year);
      btn.textContent = (edited ? 'Restore ' : 'Fill ') + year + ' verified headlines & sports →';
      host.appendChild(btn);
    } else {
      host.className = 'date-action is-missing';
      var m = document.createElement('p');
      m.className = 'date-action-msg';
      m.textContent = 'No verified pack for ' + year + ' yet — edit cards below or jump to a nearby year';
      host.appendChild(m);
      var row = document.createElement('div');
      row.className = 'date-near-row';
      var lbl = document.createElement('span');
      lbl.className = 'date-near-label';
      lbl.textContent = 'Nearby:';
      row.appendChild(lbl);
      nearestCoveredYears(year, 2).forEach(function (y) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'date-near-btn';
        b.dataset.nearYear = String(y);
        b.textContent = y + ' edition';
        row.appendChild(b);
      });
      host.appendChild(row);
    }
  }

  /* ------------------------------------------------------------------------
     Referral ?ref= capture + modal checkout note
     ------------------------------------------------------------------------ */
  function selectedPlan() {
    var checked = $('input[name="plan"]:checked');
    return checked && checked.value === 'bundle' ? 'bundle' : 'single';
  }

  function updateCheckoutUI() {
    var plan = selectedPlan();
    var price = plan === 'bundle' ? '$14.99' : '$9.99';
    var priceEl = $('#checkout-price');
    if (priceEl) priceEl.textContent = price;
    var valEl = $('#modal-ref-value');
    if (valEl) valEl.textContent = activeRef ? 'ref=' + activeRef : 'ref';
    var note = $('#modal-ref-note');
    if (note) note.dataset.ref = activeRef || '';
    var btn = $('#modal-checkout');
    if (btn) {
      btn.dataset.plan = plan;
      btn.dataset.checkoutRef = activeRef || '';
      btn.dataset.reservedField = 'ref';
      btn.dataset.checkoutTarget = '/checkout?plan=' + plan + (activeRef ? '&ref=' + activeRef : '');
    }
    ['#unlock-top', '#unlock-side'].forEach(function (sel) {
      var el = $(sel);
      if (el) el.dataset.checkoutRef = activeRef || '';
    });
  }

  function captureRef() {
    var raw = null;
    try {
      raw = new URLSearchParams(window.location.search).get('ref');
    } catch (err) { raw = null; }
    if (raw && REF_PATTERN.test(raw)) {
      activeRef = raw;
      try { sessionStorage.setItem(REF_KEY, raw); } catch (err) { /* ignore */ }
    } else {
      try {
        var stored = sessionStorage.getItem(REF_KEY);
        if (stored && REF_PATTERN.test(stored)) activeRef = stored;
      } catch (err) { /* ignore */ }
    }
    updateCheckoutUI();
  }

  function placeholderFor(field, year) {
    var y = year || 'your birth year';
    switch (field) {
      case 'h1-date':
      case 'h2-date':
        return 'Month DD';
      case 'h1-text':
        return 'Add a headline from ' + y + '…';
      case 'h2-text':
        return 'Add another moment from ' + y + '…';
      case 'movie-title':
        return 'Top film of ' + y + '…';
      case 'movie-note':
        return 'Director, award or memory…';
      case 'song-title':
        return 'Top song of ' + y + '…';
      case 'song-note':
        return 'Artist or chart note…';
      case 'num-gas':
      case 'num-stamp':
      case 'num-wage':
        return '—';
      case 'sports':
        return 'Add a sports highlight from ' + y + '…';
      default:
        return '';
    }
  }

  /* ------------------------------------------------------------------------
     Fact packs
     ------------------------------------------------------------------------ */
  function syncFactYear(force) {
    var parsed = parseISODate(state.birthDate);
    var year = parsed ? parsed.y : null;
    if (!force && state.factYear === year) return;
    state.factYear = year;
    state.pack = year && FACT_PACKS[year] ? FACT_PACKS[year] : null;
    state.overrides = {};
    renderFacts();
  }

  function factFieldValue(field) {
    if (Object.prototype.hasOwnProperty.call(state.overrides, field)) return state.overrides[field];
    if (state.pack) return state.pack[field];
    return '';
  }

  function renderFacts() {
    var year = state.factYear;
    FACT_FIELDS.forEach(function (field) {
      var el = $('[data-field="' + field + '"]');
      if (!el) return;
      el.dataset.placeholder = placeholderFor(field, year);
      if (document.activeElement === el) return;
      el.textContent = factFieldValue(field);
    });

    var bornYear = $('#born-year');
    if (bornYear) bornYear.textContent = year ? String(year) : '—';

    var numbersSub = $('#numbers-sub');
    if (numbersSub) {
      numbersSub.textContent = year
        ? (state.pack ? 'What things cost in ' + year : 'What things cost in ' + year + ' — add your own')
        : 'Add your own facts';
    }

    var yearValue = $('#year-value');
    if (yearValue) yearValue.textContent = year ? String(year) : '—';

    var note = $('#year-note');
    if (note) {
      if (state.pack) {
        note.textContent = 'Verified fact pack loaded — real headlines, films, songs and prices from ' + year + '.';
        note.classList.remove('is-custom');
      } else if (year) {
        note.textContent = 'No verified fact pack for ' + year + ' yet — the fact cards are blank and ready for your own memories.';
        note.classList.add('is-custom');
      } else {
        note.textContent = 'Pick a birth date to load matching fact cards.';
        note.classList.add('is-custom');
      }
    }
    updateResetButton();
    updateDateAction();
  }

  function updateResetButton() {
    var btn = $('#reset-facts');
    if (!btn) return;
    var changed = false;
    if (state.pack) {
      changed = FACT_FIELDS.some(function (f) {
        if (!Object.prototype.hasOwnProperty.call(state.overrides, f)) return false;
        return String(state.overrides[f]).trim() !== String(state.pack[f]).trim();
      });
    }
    btn.hidden = !changed;
    if (state.factYear) btn.textContent = 'Restore verified ' + state.factYear + ' facts';
  }

  /* ------------------------------------------------------------------------
     Rendering the front page copy
     ------------------------------------------------------------------------ */
  function renderCopy() {
    var ctx = getContext();
    var tpl = TEMPLATES[state.template] || TEMPLATES.day;

    var occ = tpl.occasion(ctx);
    setText($('#dateline-born'), ctx.valid ? 'BORN: ' + ctx.weekday + ', ' + ctx.monthName + ' ' + ctx.day + ', ' + ctx.year : 'BORN: —');
    setText($('#dateline-center'), tpl.datelineMid);
    setText($('#dateline-occasion'), ctx.valid ? tpl.dateline(ctx) : 'CELEBRATING: A LIFE');
    setText($('#kicker-text'), tpl.kicker);
    setText($('#headline'), tpl.headline(ctx));
    setText($('#byline-name'), ctx.valid ? ctx.name + ' · ' + occ : ctx.name);

    setText($('#subhead'), state.subtitle.trim() ? state.subtitle : tpl.subtitle(ctx));
    setText($('#editorial-body'), state.message.trim() ? state.message : tpl.message(ctx));
    setText($('#editorial-sign'), state.signature.trim() || 'With love, your family');
    setText($('#caption-lead'), state.caption.trim() ? state.caption : 'A cherished memory of ' + ctx.name + '.');

    var photoImg = $('#photo-img');
    if (photoImg) photoImg.alt = 'Photo of ' + ctx.name;

    var chipWeekday = $('#chip-weekday');
    var chipAge = $('#chip-age');
    if (chipWeekday) chipWeekday.textContent = ctx.valid ? 'Born on a ' + ctx.weekday : 'Choose a birth date';
    if (chipAge) chipAge.textContent = ctx.valid ? occ : '—';

    setText($('#life-age'), ctx.age !== null ? String(ctx.age) : '—');
    setText($('#life-weekday'), ctx.weekday || '—');
    setText($('#life-days'), ctx.days !== null ? ctx.days.toLocaleString('en-US') : '—');
    setText($('#life-edition'), ctx.year ? '00' + ctx.year : '————');

    var summary = $('#editor-summary');
    if (summary) summary.textContent = ctx.name + ' · ' + (ctx.valid ? occ : tpl.label) + ' · ' + (ctx.year || '—');

    fitHeadline();
  }

  function fitHeadline() {
    var el = $('#headline');
    if (!el) return;
    el.style.fontSize = '';
    var size = 46;
    var min = 24;
    var guard = 0;
    el.style.fontSize = size + 'px';
    // Shrink until the headline fits two lines and never widens the page.
    while (guard < 30) {
      guard++;
      var lh = size * 1.03;
      var tooTall = el.scrollHeight > lh * 2 + 4;
      var tooWide = el.scrollWidth > el.clientWidth + 1;
      if ((!tooTall && !tooWide) || size <= min) break;
      size -= 2;
      el.style.fontSize = size + 'px';
    }
  }

  function renderAll() {
    syncFactYear(false);
    renderCopy();
    updateMessageCount();
  }

  function updateMessageCount() {
    var counter = $('#message-count');
    if (counter) counter.textContent = state.message.length + ' / 480';
  }

  /* ------------------------------------------------------------------------
     Photo (FileReader only — never leaves this device)
     ------------------------------------------------------------------------ */
  function applyFilter() {
    var img = $('#photo-img');
    if (!img) return;
    img.classList.remove('filter-original', 'filter-sepia', 'filter-bw');
    img.classList.add('filter-' + state.filter);
  }

  function applyPhoto() {
    var img = $('#photo-img');
    var placeholder = $('#photo-placeholder');
    var loaded = $('#photo-loaded');
    var thumb = $('#photo-thumb');
    if (!img || !placeholder || !loaded) return;

    if (state.photoDataUrl) {
      img.src = state.photoDataUrl;
      img.hidden = false;
      placeholder.hidden = true;
      loaded.hidden = false;
      if (thumb) thumb.src = state.photoDataUrl;
      setText($('#photo-name'), state.photoName || 'photo.jpg');
      img.alt = 'Photo of ' + getContext().name;
    } else {
      img.hidden = true;
      img.removeAttribute('src');
      placeholder.hidden = false;
      loaded.hidden = true;
      if (thumb) thumb.removeAttribute('src');
    }
    applyFilter();
  }

  function photoStatus(message, isError) {
    var el = $('#photo-status');
    if (!el) return;
    el.textContent = message || '';
    el.classList.toggle('is-error', !!isError);
  }

  function readPhotoFile(file) {
    if (!file) return;
    photoStatus('');
    if (!file.type || file.type.indexOf('image/') !== 0) {
      photoStatus('That file is not an image — choose a JPG, PNG or WebP.', true);
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      photoStatus('That image is over 20 MB. Please choose a smaller photo.', true);
      return;
    }
    photoStatus('Reading photo locally…');
    var reader = new FileReader();
    reader.onerror = function () {
      photoStatus('We couldn’t read that file. Please try another image.', true);
    };
    reader.onload = function () {
      var img = new Image();
      img.onload = function () {
        try {
          var maxEdge = 1600;
          var longest = Math.max(img.naturalWidth || 1, img.naturalHeight || 1);
          var scale = Math.min(1, maxEdge / longest);
          var w = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
          var h = Math.max(1, Math.round((img.naturalHeight || 1) * scale));
          var canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          var cx = canvas.getContext('2d');
          cx.fillStyle = '#efe5d1';
          cx.fillRect(0, 0, w, h);
          cx.drawImage(img, 0, 0, w, h);
          state.photoDataUrl = canvas.toDataURL('image/jpeg', 0.9);
          state.photoName = file.name || 'photo.jpg';
          applyPhoto();
          photoStatus('Photo loaded locally — nothing was uploaded.');
          scheduleSaveDraft(0);
        } catch (err) {
          photoStatus('We couldn’t process that image. Please try another one.', true);
        }
      };
      img.onerror = function () {
        photoStatus('We couldn’t open that image. Please try another file.', true);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function removePhoto() {
    state.photoDataUrl = null;
    state.photoName = '';
    var input = $('#photo-input');
    if (input) input.value = '';
    applyPhoto();
    photoStatus('Photo removed — the vintage illustration placeholder is back.');
    scheduleSaveDraft(0);
  }

  /* ------------------------------------------------------------------------
     Contenteditable fields on the page
     ------------------------------------------------------------------------ */
  function enforceMaxLength(el) {
    var max = parseInt(el.dataset.max || '0', 10);
    if (!max) return;
    var text = el.textContent;
    if (text.length > max) {
      el.textContent = text.slice(0, max);
      placeCaretAtEnd(el);
    }
  }

  function placeCaretAtEnd(el) {
    try {
      var range = document.createRange();
      range.selectNodeContents(el);
      range.collapse(false);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (err) { /* no-op */ }
  }

  function insertPlainText(el, text) {
    var sel = window.getSelection();
    if (!sel || !sel.rangeCount || !el.contains(sel.anchorNode)) {
      el.textContent = el.textContent + text;
      el.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }
    var range = sel.getRangeAt(0);
    range.deleteContents();
    var node = document.createTextNode(text);
    range.insertNode(node);
    range.setStartAfter(node);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
    el.dispatchEvent(new Event('input', { bubbles: true }));
  }

  function handlePaperInput(field, el) {
    var text = el.textContent.replace(/\u00a0/g, ' ');
    if (FACT_FIELDS.indexOf(field) !== -1) {
      state.overrides[field] = text;
      updateResetButton();
      updateDateAction();
    } else if (field === 'subtitle') {
      state.subtitle = text;
      var sub = $('#subtitle');
      if (sub && sub.value !== text) sub.value = text;
    } else if (field === 'message') {
      state.message = text;
      var msg = $('#message');
      if (msg && msg.value !== text) msg.value = text;
      updateMessageCount();
    } else if (field === 'caption') {
      state.caption = text;
    }
    scheduleSaveDraft();
  }

  function handlePaperBlur(field, el) {
    var text = el.textContent.replace(/\u00a0/g, ' ');
    if (FACT_FIELDS.indexOf(field) !== -1) {
      var trimmed = text.trim();
      state.overrides[field] = trimmed;
      el.textContent = trimmed;
      updateResetButton();
      updateDateAction();
    } else if (COPY_FIELDS.indexOf(field) !== -1) {
      var value = field === 'message' ? text.replace(/[ \t]+\n/g, '\n').trim() : text.trim();
      if (field === 'subtitle') state.subtitle = value;
      if (field === 'message') state.message = value;
      if (field === 'caption') state.caption = value;
      // Empty fields restore their suggested copy; non-empty fields get trimmed.
      renderCopy();
      if (field === 'subtitle') { var sub = $('#subtitle'); if (sub) sub.value = value; }
      if (field === 'message') { var msg = $('#message'); if (msg) msg.value = value; updateMessageCount(); }
    }
    scheduleSaveDraft();
  }

  function bindPaperEditables() {
    $$('.paper [contenteditable="true"]').forEach(function (el) {
      var field = el.dataset.field;
      if (!field) return;
      el.addEventListener('input', function () {
        enforceMaxLength(el);
        handlePaperInput(field, el);
      });
      el.addEventListener('blur', function () {
        handlePaperBlur(field, el);
      });
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          el.blur();
        }
      });
      el.addEventListener('paste', function (e) {
        e.preventDefault();
        var clip = e.clipboardData || window.clipboardData;
        var text = clip ? clip.getData('text/plain') : '';
        text = text.replace(/\s+/g, ' ');
        insertPlainText(el, text);
      });
      el.addEventListener('drop', function (e) {
        e.preventDefault();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Page size + scaling
     ------------------------------------------------------------------------ */
  function setPageSize(size) {
    state.pageSize = size === 'a4' ? 'a4' : 'letter';
    document.documentElement.dataset.page = state.pageSize;
    var rule = $('#print-page-rule');
    if (rule) {
      rule.textContent = state.pageSize === 'a4'
        ? '@page { size: 210mm 297mm; margin: 0; }'
        : '@page { size: 8.5in 11in; margin: 0; }';
    }
    fitHeadline();
    computeScale();
  }

  var lastScale = -1;

  function computeScale() {
    var stage = $('#preview');
    if (!stage) return;
    var cs = getComputedStyle(stage);
    var padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    var padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    var isA4 = document.documentElement.dataset.page === 'a4';
    var pageW = isA4 ? 793.7 : 816;
    var pageH = isA4 ? 1122.52 : 1056;
    var stageW = stage.clientWidth;
    if (!stageW) return;
    var scale = Math.min(1, (stageW - padX) / pageW);
    if (window.innerWidth > 980) {
      var head = $('.stage-head');
      var headH = head ? head.getBoundingClientRect().height : 0;
      var availH = stage.clientHeight - padY - headH;
      if (availH > 100) scale = Math.min(scale, availH / pageH);
    }
    scale = Math.max(0.1, Math.min(1, scale));
    var rounded = Math.round(scale * 10000) / 10000;
    if (rounded === lastScale) return;
    lastScale = rounded;
    document.documentElement.style.setProperty('--scale', String(rounded));
  }

  /* ------------------------------------------------------------------------
     Theme presets — pure CSS variables + light texture, applied to the .paper preview only.
     ------------------------------------------------------------------------ */
  function setTheme(key) {
    delete document.documentElement.dataset.theme;
    if (!THEMES[key]) key = 'classic';
    state.theme = key;
    var paperEl = document.getElementById('paper');
    if (paperEl) paperEl.dataset.theme = key;
    var st = $('#stage-theme');
    if (st) st.textContent = THEMES[key].label;
    $$('input[name="theme"]').forEach(function (r) { r.checked = r.value === key; });
    fitHeadline();
    lastScale = -1;
    computeScale();
  }

  function updateTopbarVar() {
    var topbar = $('#topbar');
    if (!topbar) return;
    var h = topbar.offsetHeight;
    if (h) document.documentElement.style.setProperty('--topbar-h', h + 'px');
  }

  /* ------------------------------------------------------------------------
     Watermark demo / unlock modal
     ------------------------------------------------------------------------ */
  function setUnlocked(value) {
    state.unlocked = !!value;
    document.documentElement.dataset.watermark = state.unlocked ? 'off' : 'on';

    var toggle = $('#watermark-toggle');
    if (toggle && toggle.checked !== state.unlocked) toggle.checked = state.unlocked;

    var st = $('#stage-state');
    if (st) {
      st.textContent = state.unlocked ? 'CLEAN COPY · DEMO UNLOCKED' : 'PREVIEW · WATERMARK ON';
      st.classList.toggle('is-clean', state.unlocked);
    }

    var status = $('#modal-status');
    if (status) {
      status.innerHTML = 'Current state: <b>' + (state.unlocked ? 'Watermark off' : 'Watermark on') +
        '</b> (' + (state.unlocked ? 'demo clean copy' : 'free preview') + ')';
    }
    var demoBtn = $('#modal-demo-toggle');
    if (demoBtn) demoBtn.textContent = state.unlocked ? 'Demo: Restore Watermark' : 'Demo: Toggle Watermark';

    var sideLink = $('#unlock-side');
    if (sideLink) sideLink.textContent = state.unlocked ? 'Watermark removed (demo) — manage' : 'Unlock clean PDF — $9.99';
  }

  function openModal(trigger) {
    var modal = $('#unlock-modal');
    if (!modal) return;
    lastFocusedTrigger = trigger || document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var closeBtn = $('#modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    var modal = $('#unlock-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  function trapModalFocus(e) {
    var modal = $('#unlock-modal');
    if (!modal || modal.hidden) return;
    var focusable = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', modal).filter(function (el) {
      return !el.disabled && !el.hidden && el.offsetParent !== null;
    });
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------------------
     Editor panel collapse (mobile)
     ------------------------------------------------------------------------ */
  function applyViewport() {
    var body = $('#editor-body');
    var toggle = $('#editor-toggle');
    if (!body || !toggle) return;
    var desktop = window.innerWidth > 980;
    var isCollapsed = desktop ? false : collapsed;
    body.dataset.collapsed = isCollapsed ? 'true' : 'false';
    toggle.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
    var title = toggle.querySelector('.editor-toggle-title');
    if (title) title.textContent = isCollapsed ? 'Customize your front page' : 'Hide customization panel';
  }

  /* ------------------------------------------------------------------------
     Print
     ------------------------------------------------------------------------ */
  function printPage() {
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    window.print();
  }

  /* ------------------------------------------------------------------------
     Wiring
     ------------------------------------------------------------------------ */
  function bindForm() {
    var nameInput = $('#name');
    var dateInput = $('#birthdate');
    var subtitleInput = $('#subtitle');
    var messageInput = $('#message');
    var signatureInput = $('#signature');

    nameInput.addEventListener('input', function () {
      state.name = nameInput.value;
      scheduleRender(true);
      scheduleSaveDraft();
    });
    dateInput.addEventListener('input', function () {
      state.birthDate = dateInput.value;
      scheduleRender(true);
      scheduleSaveDraft();
    });
    dateInput.addEventListener('change', function () {
      state.birthDate = dateInput.value;
      scheduleRender(true);
      scheduleSaveDraft();
    });
    $$('input[name="template"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (!radio.checked) return;
        state.template = radio.value;
        scheduleRender(false);
        scheduleSaveDraft();
        showToast('Occasion: ' + TEMPLATES[radio.value].label);
      });
    });

    subtitleInput.addEventListener('input', function () {
      state.subtitle = subtitleInput.value;
      scheduleRender(false);
      scheduleSaveDraft();
    });
    messageInput.addEventListener('input', function () {
      state.message = messageInput.value;
      updateMessageCount();
      scheduleRender(false);
      scheduleSaveDraft();
    });
    signatureInput.addEventListener('input', function () {
      state.signature = signatureInput.value;
      scheduleRender(false);
      scheduleSaveDraft();
    });

    $$('input[name="filter"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (!radio.checked) return;
        state.filter = radio.value;
        applyFilter();
        scheduleSaveDraft();
      });
    });

    $$('input[name="pagesize"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (!radio.checked) return;
        setPageSize(radio.value);
        scheduleSaveDraft();
        showToast(radio.value === 'a4' ? 'Page size: A4 (210 × 297 mm)' : 'Page size: US Letter (8.5 × 11 in)');
      });
    });

    $$('input[name="theme"]').forEach(function (radio) {
      radio.addEventListener('change', function () {
        if (!radio.checked) return;
        setTheme(radio.value);
        scheduleRender(true);
        scheduleSaveDraft();
        showToast('Theme: ' + THEMES[radio.value].label);
      });
    });

    // Reset to the prefilled sample and clear the local draft
    var resetBtn = $('#reset-sample');
    if (resetBtn) resetBtn.addEventListener('click', resetSample);

    // One-click edition presets
    $$('#quick-grid [data-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyPreset(btn.dataset.preset);
      });
    });
    $$('#year-chips [data-quick-year]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyQuickYear(btn.dataset.quickYear, { keepTemplate: true });
      });
    });

    // Date action bar: one-click fill / nearby-year jump
    var dateAction = $('#date-action');
    if (dateAction) {
      dateAction.addEventListener('click', function (e) {
        var fillBtn = e.target.closest('[data-fill-year]');
        if (fillBtn) {
          var fy = fillBtn.dataset.fillYear;
          state.overrides = {};
          renderFacts();
          scheduleSaveDraft(0);
          showToast('Filled the verified ' + fy + ' headlines & sports.');
          return;
        }
        var nearBtn = e.target.closest('[data-near-year]');
        if (nearBtn) {
          var ny = nearBtn.dataset.nearYear;
          var nd = parseISODate(state.birthDate) || { m: 6, d: 14 };
          state.birthDate = ny + '-' + pad2(nd.m) + '-' + pad2(nd.d);
          dateInput.value = state.birthDate;
          scheduleRender(true);
          scheduleSaveDraft();
          showToast('Jumped to the ' + ny + ' edition.');
        }
      });
    }

    // Photo upload
    var photoInput = $('#photo-input');
    photoInput.addEventListener('change', function () {
      var file = photoInput.files && photoInput.files[0];
      readPhotoFile(file);
      photoInput.value = '';
    });    var zone = $('#upload-zone');
    ['dragenter', 'dragover'].forEach(function (ev) {
      zone.addEventListener(ev, function (e) {
        e.preventDefault();
        zone.classList.add('is-drag');
      });
    });
    ['dragleave', 'dragend', 'drop'].forEach(function (ev) {
      zone.addEventListener(ev, function (e) {
        e.preventDefault();
        zone.classList.remove('is-drag');
      });
    });
    zone.addEventListener('drop', function (e) {
      var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) readPhotoFile(file);
    });
    $('#remove-photo').addEventListener('click', removePhoto);

    // History reset
    $('#reset-facts').addEventListener('click', function () {
      state.overrides = {};
      renderFacts();
      scheduleSaveDraft();
      showToast('Restored the verified ' + state.factYear + ' facts.');
    });

    // Print
    $('#print-top').addEventListener('click', printPage);
    $('#print-side').addEventListener('click', printPage);
  }

  function bindUnlock() {
    $('#watermark-toggle').addEventListener('change', function (e) {
      setUnlocked(e.target.checked);
      showToast(state.unlocked ? 'Demo: watermark removed — print a clean copy.' : 'Demo: watermark restored.');
    });
    $('#unlock-top').addEventListener('click', function () { openModal(this); });
    $('#unlock-side').addEventListener('click', function () { openModal(this); });
    $('#modal-close').addEventListener('click', closeModal);
    $('#modal-close-2').addEventListener('click', closeModal);
    $('#modal-demo-toggle').addEventListener('click', function () {
      setUnlocked(!state.unlocked);
    });
    $$('input[name="plan"]').forEach(function (radio) {
      radio.addEventListener('change', updateCheckoutUI);
    });
    var checkoutBtn = $('#modal-checkout');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', function () {
        var plan = selectedPlan();
        var price = plan === 'bundle' ? '$14.99 Gift Bundle' : '$9.99 Single Edition';
        showToast('MVP demo — ' + price + ' checkout is not connected yet. Use Demo: Toggle Watermark to preview the clean print.');
      });
    }
    $('#unlock-modal').addEventListener('click', function (e) {
      if (e.target === this) closeModal();
    });
    document.addEventListener('keydown', function (e) {
      var modal = $('#unlock-modal');
      if (!modal || modal.hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      } else if (e.key === 'Tab') {
        trapModalFocus(e);
      }
    });
  }

  function bindEditorToggle() {
    var toggle = $('#editor-toggle');
    toggle.addEventListener('click', function () {
      collapsed = !collapsed;
      applyViewport();
      computeScale();
    });
  }

  function bindViewport() {
    window.addEventListener('resize', function () {
      applyViewport();
      updateTopbarVar();
      lastScale = -1;
      computeScale();
    });
    window.addEventListener('pagehide', function () {
      if (!draftDirty) return;
      clearTimeout(draftTimer);
      saveDraftNow();
    });
    if (typeof ResizeObserver !== 'undefined') {
      var ro = new ResizeObserver(function () {
        updateTopbarVar();
        computeScale();
      });
      ro.observe($('#preview'));
      ro.observe($('#topbar'));
    }
  }

  function init() {
    // Sensible upper bound on the date picker: today.
    var today = todayDate();
    var todayIso = today.getFullYear() + '-' + pad2(today.getMonth() + 1) + '-' + pad2(today.getDate());
    var dateInput = $('#birthdate');
    dateInput.setAttribute('max', todayIso);

    // Print page-size rule (swapped between US Letter and A4).
    var printRule = document.createElement('style');
    printRule.id = 'print-page-rule';
    document.head.appendChild(printRule);

    // Seed state from the prefilled form, then restore any local text draft.
    sampleDefaults = readSampleDefaults();
    state.name = sampleDefaults.name;
    state.birthDate = sampleDefaults.birthDate;
    state.template = sampleDefaults.template;
    state.theme = sampleDefaults.theme;
    state.filter = sampleDefaults.filter;
    state.pageSize = sampleDefaults.pageSize;
    var draft = readDraft();
    var restoredOverrides = draft ? applyDraft(draft) : null;

    collapsed = window.innerWidth <= 980;

    captureRef();
    setTheme(state.theme);
    bindForm();
    bindUnlock();
    bindEditorToggle();
    bindPaperEditables();
    bindViewport();

    // URL deep links: ?year=1986 or ?occasion=retirement (and combined)
    var deepLinkApplied = false;
    try {
      var params = new URLSearchParams(window.location.search);
      var occKey = params.get('occasion');
      var yrRaw = params.get('year');
      if (occKey && PRESETS[occKey]) {
        var dp = PRESETS[occKey];
        state.name = dp.name;
        state.birthDate = dp.birthDate;
        state.template = dp.template;
        state.theme = dp.theme;
        clearTemplateCopy();
        $('#name').value = state.name;
        $('#birthdate').value = state.birthDate;
        syncTemplateRadios();
        $$('input[name="theme"]').forEach(function (r) { r.checked = r.value === state.theme; });
        setTheme(state.theme);
        deepLinkApplied = true;
      }
      if (yrRaw && /^\d{4}$/.test(yrRaw)) {
        var yrNum = parseInt(yrRaw, 10);
        if (yrNum >= 1900 && yrNum <= 2100) {
          var parsedNow = parseISODate(state.birthDate) || { m: 6, d: 14 };
          state.birthDate = yrNum + '-' + pad2(parsedNow.m) + '-' + pad2(parsedNow.d);
          if (!occKey || !PRESETS[occKey]) state.template = 'birthday';
          clearTemplateCopy();
          $('#birthdate').value = state.birthDate;
          syncTemplateRadios();
          deepLinkApplied = true;
        }
      }
      if (deepLinkApplied) scheduleSaveDraft(0);
    } catch (err) { /* ignore malformed URLs */ }

    syncFactYear(true);
    if (restoredOverrides && !deepLinkApplied) {
      state.overrides = restoredOverrides;
      renderFacts();
    }
    renderCopy();
    updateMessageCount();
    setUnlocked(false);
    setPageSize(state.pageSize);
    applyPhoto();
    updateCheckoutUI();
    applyViewport();
    updateTopbarVar();
    lastScale = -1;
    computeScale();
    requestAnimationFrame(function () {
      lastScale = -1;
      computeScale();
    });

    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
      document.fonts.ready.then(function () {
        fitHeadline();
        lastScale = -1;
        computeScale();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
