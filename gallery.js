// MullenCatalog.xlsx: filename, year, medium, dimensions (width × height × depth)
const catalog = [
  ["Mullen-001-Olga.jpg","2007","Oil on Panel","16″ × 15″"],
  ["Mullen-002-Valley-House-Ladies-Room.jpg",null,"Oil on Panel","17″ × 16″"],
  ["Mullen-003-Swimin-Hole.jpg","2005","Oil on Panel","19″ × 18″"],
  ["Mullen-004-Dice.jpg","1984","Pen on Paper","11″ × 8″"],
  ["Mullen-005-Row-Boat-and-Kayak.jpg","1994","Oil on Panel","16″ × 16″"],
  ["Mullen-006-Blake.jpg",null,"Oil on Panel","15″ × 18″"],
  ["Mullen-007-The-Ethan-Allen.jpg","2004","Oil on Canvas","16″ × 20″"],
  ["Mullen-008-Embers.jpg",null,"Oil on Panel","21″ × 12″"],
  ["Mullen-009-Break-Time.jpg",null,"Pencil on Panel","18″ × 10″"],
  ["Mullen-010-Carl-Fishing.jpg","2005","Oil on Canvas","20″ × 16″"],
  ["Mullen-011-Womb-Quest.jpg",null,"Oil on Canvas","16″ × 12″"],
  ["Mullen-012-Green-Flame.jpg",null,"Oil on Panel","18″ × 12″"],
  ["Mullen-013-Small-Branches.jpg",null,"Oil on Panel","15″ × 15″"],
  ["Mullen-014-Bonnie-Mae.jpg",null,"Pencil on Paper","21″ × 21″"],
  ["Mullen-015-Sue.jpg",null,"Pencil on Paper","13″ × 18″"],
  ["Mullen-016-Old-Guy.jpg","1970","Oil on Panel","12″ × 14″"],
  ["Mullen-017-Single-Flame.jpg",null,"Mixed on Panel","18″ × 16″"],
  ["Mullen-018-Kitchen-at-Old-Studio.jpg","1983","Ballpoint on Paper Towel","9″ × 10″"],
  ["Mullen-019-Drums.jpg","2010","Oil on Panel","14″ × 10″"],
  ["Mullen-020-Old-Studio.jpg","2003","Oil on Panel","18″ × 16″"],
  ["Mullen-021-Howard.jpg","2002","Oil on Masonite","17″ × 16″"],
  ["Mullen-022-Moon-Freedom.jpg","1999","Oil on Canvas","8″ × 10″"],
  ["Mullen-023-Embers-3.jpg","2011","Mixed on Panel","15″ × 15″"],
  ["Mullen-024-Cigar.jpg",null,"Oil on Masonite","16″ × 15″"],
  ["Mullen-025-Damn-Silly-Fool.jpg","2003","Oil on Panel","12″ × 16″"],
  ["Mullen-026-Shower.jpg","2007","Oil on Panel","15″ × 11″"],
  ["Mullen-027-Honey-Hole.jpg","2012","Oil on Panel","14″ × 12″"],
  ["Mullen-028-Ass-Holler.jpg","2009","Oil on Panel","15″ × 9″"],
  ["Mullen-029-Blackened-Trout.jpg","2007","Oil on Panel","18″ × 9″"],
  ["Mullen-030-Fish-Egg.jpg",null,"Oil on Canvas","10″ × 8″"],
  ["Mullen-031-Self-Portrait.jpg",null,"Acrylic on Conga","12″ × 12″ × 3 1/4″"],
  ["Mullen-032-Self-Portrait.jpg","1970","Oil on Canvas","17″ × 20″"],
  ["Mullen-033-Green-Shadow.jpg","2006","Acrylic on Panel","27″ × 9″"],
  ["Mullen-034-Ghost-Wrench.jpg","2006","Mixed Media on Panel","27″ × 12″"],
  ["Mullen-035-Red-Fish.jpg","2006","Mixed Media on Panel","27″ × 12″"],
  ["Mullen-036-Wanda.jpg","2001","Oil on Panel","15″ × 21″"],
  ["Mullen-037-Kathy-Sullivans-Breasts.jpg","2001","Oil on Panel","15″ × 21″"],
  ["Mullen-038-Girlfriend.jpg","2006","Pencil on Panel","16″ × 12″"],
  ["Mullen-039-Stone-Dust.jpg","2008","Egg and Stone Dust on Panel","11″ × 18″"],
  ["Mullen-040-Hallway-Mirror.jpg","2011","Oil on Canvas","14″ × 15″"],
  ["Mullen-041-Margie.jpg","2009","Oil and Pencil on Panel","12″ × 27″"],
  ["Mullen-042-Linda.jpg","2006","Oil on Panel","13″ × 25″"],
  ["Mullen-043-Four-OClock.jpg","2005","Acrylic on Panel","10 ½″ × 18″"],
  ["Mullen-044-Self-Portrait.jpg","2006","Mixed Media on Panel","10 ½″ × 15″"],
  ["Mullen-045-3-Falls-Glen.jpg","2006","Pencil on Panel","12″ × 12″"],
  ["Mullen-046-Sea-Foam.jpg","2004","Mixed Collage on Masonite","23″ × 12″"],
  ["Mullen-047-Blind-Trout.jpg","2006","Acrylic on Masonite","18″ × 12″"],
  ["Mullen-048-Leaves-and-Trees.jpg","2006","Acrylic on Masonite","20″ × 12 ½″"],
  ["Mullen-049-Leaves-and-Trees-2.jpg","2006","Acrylic on Masonite","19 ½″ × 12 ½″"],
  ["Mullen-050-Come-Here.jpg","2006","Oil on Masonite","17″ × 17″"],
  ["Mullen-051-To-the-East.jpg","2010","Oil on Masonite","20″ × 9 ½″"],
  ["Mullen-052-2-Blind-Trout.jpg","2006","Acrylic on Masonite","14″ × 17 ½″"],
  ["Mullen-053-Shepards-Creek.jpg","2001","Oil on Masonite","16″ × 13″"],
  ["Mullen-054-You-Should-See-Her-Sister.jpg","2004","Spray Paint on Panel","16″ × 18″"],
  ["Mullen-055-Good-Heart.jpg","2005","Oil on Panel","12″ × 18″"],
  ["Mullen-056-Eleven-Strokes.jpg","2008","Oil on Panel","13″ × 18″"],
  ["Mullen-057-Merlin.jpg","1970","Watercolor on Paper","8 ½″ × 11″"],
  ["Mullen-058-Black-Crab.jpg","2004","Oil on Masonite","9″ × 11″"],
  ["Mullen-059-Sun-and-Boat.jpg","2006","Oil on Masonite","39″ × 28″"],
  ["Mullen-060-Emily-and-Fork.jpg","1992","Oil on Canvas","40″ × 30″"],
  ["Mullen-061-Tooth-Harbor-Where-the-Earth-Rises-Above-Itself.jpg","1979","Acrylic on Canvas","50″ × 39 ½″"],
  ["Mullen-062-Paul-and-Dog.jpg","1969","Oil on Canvas","54 ½″ × 35″"],
  ["Mullen-063-Glad-I-Was-Wrong.jpg","1988","Acrylic on Canvas","48″ × 30″"],
  ["Mullen-064-Study-in-Brown.jpg","2004","Oil on Canvas","24″ × 30″"],
  ["Mullen-065-Over-the-Edge.jpg","2005","Oil on Masonite","29 ¾″ × 24 ¾″"],
  ["Mullen-066-Moondog-Trippin-at-the-Beach.jpg","1970","Oil on Canvas","24″ × 47″"],
  ["Mullen-067-Leaving-the-Observatory.jpg","1979","Oil on Canvas","46″ × 34″"],
  ["Mullen-068-Emily-Flying.jpg","2000","Oil on Canvas","38″ × 48″"],
  ["Mullen-069-Hitching-to-Florida.jpg","1977","Oil on Canvas","46″ × 32″"],
  ["Mullen-070-Jesus-and-Mona.jpg","1969","Oil on Canvas","48″ × 44″"],
  ["Mullen-071-Hanging-On.jpg","1980","Acrylic on Canvas","38″ × 48″"],
  ["Mullen-072-Fiery-Snatch.jpg","1974","Oil on Canvas","46″ × 60″"],
  ["Mullen-073-Madiline.jpg","1986","Oil on Canvas","42″ × 42″"],
  ["Mullen-074-Molly.jpg","2009","Oil on Panel","12″ × 24″"],
  ["Mullen-075-Mother-Earth.jpg","1974","Acrylic on Canvas","50″ × 34 ¾″"],
  ["Mullen-076-Deaths-Door.jpg","2006","Oil on Door","30″ × 80″"],
  ["Mullen-077-Tina.jpg","2001","Mixed on Canvas","22″ × 28″"],
  ["Mullen-078-Frank-Ahrens.jpg","1970","Watercolor on Paper","26″ × 21″"],
  ["Mullen-079-Studio-Sign-at-Valley-House.jpg","2001","Mixed Media Sign","14″ × 55″"],
  ["Mullen-080-Lady-Midnight.jpg","2001","Oil on Panel","21″ × 41″"],
  ["Mullen-081-Hard-to-Remember.jpg","2002","Oil on Canvas","20″ × 24″"],
  ["Mullen-082-Evelyn.jpg",null,"Pen on Paper","9″ × 12″"],
  ["Mullen-083-Evelyn-2.jpg",null,"Pencil on Paper","9″ × 12″"],
  ["Mullen-084-Peggy.jpg",null,"Pen on Paper","12″ × 18″"],
  ["Mullen-085-Janice-Caught.jpg","1976","Colored Pencil on Paper","22″ × 14″"],
  ["Mullen-086-Alice.jpg","2000","Oil on Canvas","16″ × 20″"],
  ["Mullen-087-Lonely-Girl.jpg","1969","Pen on Paper","11″ × 14″"],
  ["Mullen-088-Yogi.jpg","1967","Pen on Paper","7″ × 10″"],
  ["Mullen-089-Untitled.jpg","1967","Pen on Paper","8.5″ × 11″"],
  ["Mullen-090-Jesus-at-the-Pillar.jpg","1965","Pen on Paper","8.5″ × 11″"],
  ["Mullen-091-Ellie.jpg","1970","Pen on Paper","18″ × 12″"],
  ["Mullen-092-Untitled-2.jpg","1970","Pencil on Paper","9″ × 11.5″"],
  ["Mullen-093-Madonna.jpg","1970","Pencil on Paper","11″ × 14″"],
  ["Mullen-094-Cow.jpg","1989","Colored Pencil on Paper","12″ × 9″"],
  ["Mullen-095-Infant-Emily.jpg","1984","Pencil on Paper","8.5″ × 11″"],
  ["Mullen-096-Emily-Asleep.jpg","1985","Pencil on Paper","8.5″ × 11″"],
  ["Mullen-097-Convincing.jpg","1970","Pen on Paper","14″ × 11″"],
  ["Mullen-098-Study.jpg","1969","Pen on Paper","8.5″ × 11″"],
  ["Mullen-099-Carrie.jpg","1972","Pen on Paper","8.5″ × 11″"],
  ["Mullen-100-Fishing-for-Souls.jpg","1970","Pen on Paper","8.5″ × 11″"],
  ["Mullen-101-Self-Portrait.jpg","1972","Pen on Paper","8.5″ × 11″"],
  ["Mullen-102-Boxed.jpg","1977","Pencil on Paper","8.5″ × 11″"],
  ["Mullen-103-Girlfriend.jpg","1970","Pen on Paper","14″ × 11″"],
  ["Mullen-104-Bar.jpg","1968","Pen on Paper","8.5″ × 11″"],
  ["Mullen-105-Peter-Hills-House.jpg","1970","Pen on Paper","6″ × 4″"],
  ["Mullen-106-Salt-Shaker.jpg","1970","Pen on Matchbook Cover","1.5″ × 4″"],
  ["Mullen-107-Passed-Out.jpg","1970","Pen on Paper","5.5″ × 8″"],
  ["Mullen-108-Logo.jpg","1970","Rapidograph on Matte Board","7″ × 5″"],
  ["Mullen-109-Suzi.jpg","1969","Pen on Paper","6″ × 8″"],
  ["Mullen-110-Drifty.jpg","1975","Pen on Paper","12″ × 9″"],
  ["Mullen-111-Chica.jpg","1972","Pen on Paper","8.5″ × 11″"],
  ["Mullen-112-Younger-Self.jpg","1970","Pen on Paper","9″ × 12″"],
  ["Mullen-113-Nailed.jpg","1977","Pen on Paper","17″ × 14″"],
  ["Mullen-114-Snake-Charmer.jpg","1969","Pen on Paper","8.5″ × 11″"],
  ["Mullen-115-Peggy-Model.jpg","1971","Pen on Paper","18″ × 12″"],
  ["Mullen-116-Dion-Levitating.jpg","1975","Pen on Paper","18″ × 12″"],
  ["Mullen-117-Monica.jpg","1974","Pen on Paper","18″ × 12″"],
  ["Mullen-118-Bread.jpg","1978","Pen on Paper","18″ × 12″"],
  ["Mullen-119-Lehigh-Tavern.jpg","1969","Pen on Cardboard","14″ × 17″"],
  ["Mullen-120-Mark.jpg","1970","Pen on Paper","15″ × 12″"],
  ["Mullen-121-Wonderland.jpg","1971","Pen on Paper","14″ × 17″"],
  ["Mullen-122-Alexandria.jpg","1969","Pen on Paper","14″ × 11″"],
  ["Mullen-123-Tree-Study.jpg","1969","Pen on Paper","18″ × 12″"],
  ["Mullen-124-Peggy-Again.jpg","1970","Pen on Paper","18″ × 12″"],
  ["Mullen-125-Othello.jpg","1970","Pen on Cardboard","8.5″ × 11″"],
  ["Mullen-126-Non-Returnables.jpg","1969","Pen on Paper Towel","8″ × 10″"],
  ["Mullen-127-Sculpture-Study.jpg","1971","Pen on Paper","9″ × 11″"],
  ["Mullen-128-Kim.jpg","1974","Pen on Paper","11″ × 14″"],
  ["Mullen-129-Fits.jpg","1970","Pen on Paper","8.5″ × 11″"],
  ["Mullen-130-Behind.jpg","1976","Pen on Paper","18″ × 12″"],
  ["Mullen-131-Julie.jpg","1976","Pen on Paper","11″ × 14″"],
  ["Mullen-132-Approach.jpg","1969","Pen on Paper","11″ × 8.5″"],
  ["Mullen-133-Pay-Phone.jpg","1978","Pen on Paper","21″ × 14″"],
  ["Mullen-134-Newark.jpg","1977","Marker on Paper","11″ × 14″"],
  ["Mullen-135-Howl.jpg","1977","Pen on Paper","18″ × 12″"],
  ["Mullen-136-Chad.jpg","1971","Pen on Paper","17″ × 14″"],
  ["Mullen-137-Belle.jpg","1969","Pen on Paper","8.5″ × 11″"],
  ["Mullen-138-Mary-T.jpg","1978","Pen on Paper","18″ × 12″"],
  ["Mullen-139-She-Devil.jpg","1976","Pen on Paper","11″ × 14″"],
  ["Mullen-140-Kitchen.jpg","1984","Pen on Paper","14″ × 11″"],
  ["Mullen-141-Left-Hand.jpg","1971","Siverpoint on Paper","11″ × 7″"],
  ["Mullen-142-Paris.jpg","1968","Pen on Paper","8.5″ × 11″"],
  ["Mullen-143-Hate.jpg","1971","Pen on Paper","9″ × 12″"],
  ["Mullen-144-Lovers.jpg","1969","Pen on Paper","12″ × 9″"],
  ["Mullen-145-Joni.jpg","1972","Pen on Paper","9″ × 12″"],
  ["Mullen-146-Tunnel.jpg","1968","Pen on Cardboard","8.5″ × 11″"],
  ["Mullen-147-Cubist-Space.jpg","1971","Pen on Paper Towel","9.5″ × 7.5″"],
  ["Mullen-148-Indian.jpg","1978","Pen on Paper","9″ × 12″"],
  ["Mullen-149-Lobsters.jpg","1972","Pen on Paper","12″ × 9″"],
  ["Mullen-150-Andrea.jpg","1968","Pen on Paper","18″ × 12″"],
  ["Mullen-151-In-a-Victorian-Manor.jpg","1979","Oil on Canvas","56″ × 35″"],
  ["Mullen-152-Mozambique.jpg","1978","Oil on Canvas","31″ × 21″"],
  ["Mullen-153-Molly-at-Hornbrook.jpg","2006","Oil on Panel","21″ × 27″"],
  ["Mullen-154-My-Key-West-Home.jpg","1976","Acrylic on Canvas","24″ × 24″"],
  ["Mullen-155-Fish-or-Frog.jpg","2004","Oil on Canvas","20″ × 16″"],
  ["Mullen-156-Mariam.jpg","2007","Pencil on Panel","32″ × 24″"],
  ["Mullen-157-Visitor.jpg","2004","Oil on Masonite","36″ × 24″"],
  ["Mullen-158-Barb.jpg","1999","Acrylic on Canvas","28″ × 22″"],
  ["Mullen-159-Water-and-Rock.jpg","1999","Oil on Canvas","31.5″ × 22″"],
  ["Mullen-160-The-Kahn-Family.jpg","2012","Oil over Photograph","25″ × 31″"],
  ["Mullen-161-Fran.jpg","1976","Oil on Masonite","40″ × 33″"],
  ["Mullen-162-Witch.jpg","1965","Oil on Canvas","18″ × 25″"],
  ["Mullen-163-Sunset.jpg","2010","Oil on Panel","39″ × 15″"],
  ["Mullen-164-Joann-Brushes-Her-Teeth.jpg","2009","Oil on Panel","12″ × 22″"],
  ["Mullen-165-Happy-Time.jpg","2002","Mixed on Panel","20″ × 16″"],
  ["Mullen-166-Monument-to-Adam.jpg","2011","Print","11″ × 16″"],
  ["Mullen-167-Robin.jpg","1968","Oil on Canvas","18″ × 22″"],
  ["Mullen-168-Beautiful-Karen.jpg","2005","Oil on Panel","15.5″ × 30.5″"],
  ["Mullen-169-Dont.jpg","2001","Oil on Panel","15.5″ × 24″"],
  ["Mullen-170-Mars.jpg","2002","Oil on Panel","27″ × 14″"],
  ["Mullen-171-Cave-of-Wonders.jpg","2012","Oil on Panel","36″ × 24″"],
  ["Mullen-172-Underground.jpg","2005","Oil on Canvas","34″ × 18″"],
  ["Mullen-173-Snow.jpg","1999","Oil on Panel","36″ × 24″"],
  ["Mullen-174-Closer-to-Earth.jpg","1990","Collage on Masonite","34.5″ × 26″"],
  ["Mullen-175-By-the-St-Lawrence.jpg","2005","Oil on Masonite","42″ × 21″"],
  ["Mullen-176-African-Nightmare.jpg","1974","Oil on Canvas","42″ × 31″"],
  ["Mullen-177-Heartbreak.jpg","1980","Oil on Canvas","48″ × 62″"],
  ["Mullen-178-White-Ladder-in-Water.jpg","2011","Oil on Canvas","70″ × 50″"],
  ["Mullen-179-Breakfast.jpg","2009","Oil on Panel","48″ × 36″"],
  ["Mullen-180-Cross-Roads.jpg","1976","Oil on Canvas","43″ × 45″"],
  ["Mullen-181-Our-Father.jpg","1979","Oil on Canvas","47″ × 44″"],
  ["Mullen-182-On-the-Edge.jpg","2002","Oil on Panel","34″ × 64″"],
  ["Mullen-183-Otherwise.jpg","1976","Oil on Canvas","34″ × 22″"],
  ["Mullen-184-Cow-and-Crows.jpg","1974","Oil on Canvas","14″ × 44″"],
  ["Mullen-185-Alleyway.jpg","1990","Oil on Canvas","26″ × 36″"],
  ["Mullen-186-Molly.jpg","2007","Pencil on Paper","12″ × 17″"],
  ["Mullen-187-Green-Emily.jpg","1979","Oil on Canvas","18″ × 29″"],
  ["Mullen-188-Reverse-Time.jpg","2007","Oil on Panel","27″ × 21″"],
  ["Mullen-189-Breakfast-in-the-Dominican-Republic.jpg","1980","Oil on Masonite","24″ × 21″"],
  ["Mullen-190-Valley-House-Studio.jpg","2007","Oil on Panel","27″ × 18″"],
  ["Mullen-191-Brian-Beats-Paul.jpg","2000","Pencil on Masonite","29″ × 18″"],
  ["Mullen-192-Hand-and-Book.jpg","2010","Oil on Panel","24.5″ × 16″"],
  ["Mullen-193-Subterranean-Disaster.jpg","2009","Oil on Canvas","34″ × 22″"],
  ["Mullen-194-Teresa-and-Betty.jpg","2002","Oil on Masonite","24″ × 20″"],
  ["Mullen-195-Debbie.jpg","1972","Oil on Canvas","24″ × 30″"],
  ["Mullen-196-Bridgette.jpg","2002","Oil on Canvas","24″ × 30″"],
  ["Mullen-197-Dark-Travel.jpg","2001","Oil on Panel","20″ × 16″"],
  ["Mullen-198-Cheryl.jpg","2009","Oil on Panel","18″ × 27″"],
  ["Mullen-199-Fishing-on-the-Moon.jpg","1980","Acrylic on Matboard","20″ × 22″"],
  ["Mullen-200-Two-Trees.jpg","2004","Oil on Panel","21″ × 18″"],
  ["Mullen-201-The-Gift.jpg","2004","Acrylic on Paper","22″ × 13″"],
  ["Mullen-202-Apollo.jpg","2004","Acrylic on Canvas","87″ × 57″"],
  ["Mullen-203-Gayle.jpg","1978","Pencil on Cardboard","68″ × 64″"],
  ["Mullen-204-Frederick.jpg","2002","Oil on Canvas","24″ × 36″"],
  ["Mullen-205-Crow-Sees-Log-in-River.jpg","1994","Acrylic on Canvas","36″ × 24″"],
  ["Mullen-206-Lone-Wolf.jpg","2005","Oil on Panel","13.5″ × 18″"],
  ["Mullen-207-Either-Or.jpg","2006","Oil on Panel","18″ × 26″"],
  ["Mullen-208-Penny.jpg","2006","Oil on Canvas","16″ × 20″"],
  ["Mullen-209-Dutchs-Tent.jpg","2005","Oil on Canvas","20″ × 16″"],
  ["Mullen-210-Mountain-Valley.jpg","2005","Oil on Canvas","20″ × 16″"],
  ["Mullen-211-Creek.jpg","2005","Oil on Canvas","20″ × 16″"],
  ["Mullen-212-Art-Lesson.jpg","2002","Acrylic on Canvas","20″ × 16″"],
  ["Mullen-213-Reaching-For-You.jpg","2009","Oil on Canvas","24″ × 18″"],
  ["Mullen-214-Cleavage.jpg","2008","Oil on Canvas","20″ × 16″"],
  ["Mullen-215-The-Henrys.jpg","2002","Oil on Canvas","20″ × 18″"],
  ["Mullen-216-Engagement.jpg","2000","Oil on Canvas","20″ × 18″"],
  ["Mullen-217-Dirty-Call.jpg","1973","Oil on Canvas","18″ × 20″"],
  ["Mullen-218-4-Trees.jpg","2004","Oil on Panel","21″ × 12″"],
  ["Mullen-219-Prometheus-led-by-She-Monkey.jpg","2004","Oil on Canvas","24″ × 18″"],
  ["Mullen-220-Carl.jpg","2004","Oil on Canvas","18″ × 24″"],
  ["Mullen-221-Burlington-Bombs.jpg","2002","Acrylic on Canvas","20″ × 16″"],
  ["Mullen-222-Never-Paid-Me.jpg","2011","Pencil on Panel","15″ × 23.5″"],
  ["Mullen-223-Red-Crab.jpg","2005","Acrylic on Panel","14″ × 12″"],
  ["Mullen-224-Smoochie.jpg","1980","Pencil on Canvas","18″ × 14″"],
  ["Mullen-225-Linda.jpg","2004","Pencil on Board","13″ × 18″"],
  ["Mullen-226-Have-One.jpg","2002","Oil on Panel","24″ × 12″"],
  ["Mullen-227-Bad-Joe.jpg","2003","Oil on Masonite","11.5″ × 18″"],
  ["Mullen-228-Blue-Mushrooms.jpg","2008","Oil on Panel","21″ × 13.5″"],
  ["Mullen-229-Brian-as-Carp.jpg","2003","Acrylic on Canvas","20″ × 16″"],
  ["Mullen-230-1895.jpg","1974","Oil on Canvas","20″ × 17″"],
  ["Mullen-231-Worm-Meets-Fish.jpg","2009","Oil on Panel","21″ × 14″"],
  ["Mullen-232-Longing.jpg","2011","Oil on Panel","19.5″ × 22.5″"],
  ["Mullen-233-Fish-Sign.jpg","1989","Acrylic on Panel","17″ × 15″"],
  ["Mullen-234-Way-of-Life.jpg","2007","Oil on Canvas","18″ × 24″"],
  ["Mullen-235-Greek-Spring.jpg","2005","Oil on Panel","18.5″ × 18″"],
  ["Mullen-236-Flame-of-Song.jpg","2009","Acrylic on Panel","16″ × 15″"],
  ["Mullen-237-Night-Bridge.jpg","1978","Oil on Masonite","17.5″ × 14″"],
  ["Mullen-238-Luck.jpg","2005","Oil on Canvas","24″ × 20″"],
  ["Mullen-239-3-Souls.jpg","1975","Oil on Canvas","33.5″ × 23″"],
  ["Mullen-240-Moose-and-Squirrel.jpg","2004","Oil on Panel","24″ × 32″"],
  ["Mullen-241-Bonnie-Mae-Dunnaway.jpg","2002","Oil on Panel","29″ × 47″"],
  ["Mullen-242-Trapped.jpg","1979","Oil on Canvas","18″ × 25″"],
  ["Mullen-243-Comrade.jpg","1999","Egg Tempera on Masonite","8″ × 12″"],
  ["Mullen-244-A-Womans-Secret.jpg","2007","Oil on Panel","15.5″ × 24.5″"],
  ["Mullen-245-Red-Embers.jpg","2002","Oil on Panel","24.5″ × 13″"],
  ["Mullen-246-Sue-and-Sam.jpg","1974","Oil on Panel","14.5″ × 9.5″"],
  ["Mullen-247-Lunch.jpg","2002","Oil on Panel","18″ × 12.5″"],
  ["Mullen-248-Pillar.jpg","2000","Oil on Masonite","15.5″ × 11″"],
  ["Mullen-249-Future-Table.jpg","2011","Oil on Panel","18″ × 13″"],
  ["Mullen-250-Lori.jpg","2008","Acrylic on Canvas","12″ × 16″"],
  ["Mullen-251-Mail-Girl.jpg","2005","Oil on Panel","12″ × 18″"],
  ["Mullen-252-Stacy.jpg","2005","Pencil on Panel","9″ × 15″"],
  ["Mullen-253-Salad.jpg","2004","Mixed on Panel","21″ × 10.5″"],
  ["Mullen-254-My-Aunts-Bathroom.jpg","2004","Mixed on Panel","21″ × 12″"],
  ["Mullen-255-Green-Glow.jpg","2004","Mixed on Panel","18″ × 10″"],
  ["Mullen-256-Cavern-Lake.jpg","2002","Acrylic on Masonite","12″ × 19.5″"],
  ["Mullen-257-Money-Our-God.jpg","2010","Oil on Panel","32″ × 32″"],
  ["Mullen-258-Industrial-Sewer.jpg","2010","Oil on Panel","32″ × 32″"],
  ["Mullen-259-Happy-Couple.jpg","2003","Oil on Masonite","30″ × 24″"],
  ["Mullen-260-Bonnie-in-Tweed.jpg","2000","Oil on Masonite","27″ × 35″"],
  ["Mullen-261-Abandoned-in-the-Sky.jpg","1980","Oil on Canvas","21″ × 35″"],
  ["Mullen-262-He-Is-Us.jpg","2005","Oil on Panel","30″ × 16″"],
  ["Mullen-263-My-Fathers-Grave.jpg","1990","Acrylic on Canvas","30″ × 40″"],
  ["Mullen-264-Bonnie-in-a-Bubble.jpg","2002","Oil on Panel","46″ dia"],
  ["Mullen-265-Betty.jpg","2005","Oil on Panel","18″ × 20″"],
  ["Mullen-266-One-Way.jpg","1974","Oil on Canvas","32″ × 20″"],
  ["Mullen-267-Midnight-Snack.jpg","2001","Oil on Panel","36″ × 24″"],
  ["Mullen-268-Lion.jpg","1978","Oil on Canvas","14″ × 44″"],
  ["Mullen-269-Housing-Project.jpg","2011","Oil on Panel","32″ × 24″"],
  ["Mullen-270-Melissa-in-Her-Cups.jpg","2008","Mixed on Canvas Board","20″ × 24″"],
  ["Mullen-271-Sara.jpg","2002","Oil on Panel","48″ × 24″"],
  ["Mullen-272-Canoe-at-Night.jpg","1990","Oil on Panel","14″ × 18″"],
  ["Mullen-273-Country-Singer.jpg","2006","Oil on Panel","18″ × 20.5″"],
  ["Mullen-274-River-Rat-Boat-Club.jpg","1986","Acrylic on canvas","24″ × 33″"]
];

const categories = {
  people: new Set([1,6,9,14,15,16,19,25,27,28,31,32,36,37,38,39,41,42,44,50,54,55,57,60,62,63,66,68,70,71,72,73,74,76,77,80,82,83,84,85,86,87,88,89,90,91,92,93,95,96,97,98,99,101,103,104,107,108,109,110,111,112,114,115,116,117,120,124,125,127,128,129,130,131,132,133,134,136,137,138,139,141,143,144,145,148,150,151,152,153,156,157,158,160,161,162,164,166,167,168,171,176,177,180,181,182,186,187,189,191,192,194,195,196,197,198,203,204,206,207,208,212,213,214,215,217,219,220,222,225,227,232,238,240,241,243,244,246,250,251,252,259,260,261,264,265,270,271,273,274]),
  places: new Set([2,3,5,7,10,18,20,26,40,45,51,53,59,61,65,67,69,75,78,79,100,105,119,121,122,140,142,146,147,163,170,175,179,190,199,200,209,210,211,216,218,221,237,239,242,256,258,263,266,267,272]),
  nature: new Set([21,23,29,30,35,47,48,49,52,58,94,123,135,149,155,159,174,178,184,205,223,224,229,231,233,234,262,268])
};

const titleOverrides = {
  "003": "Swimming Hole",
  "043": "Four O'Clock",
  "053": "Shepard's Creek",
  "061": "Tooth Harbor: Where the Earth Rises Above Itself",
  "076": "Death's Door",
  "105": "Peter Hill's House",
  "169": "Don't",
  "175": "By the St. Lawrence",
  "209": "Dutch's Tent",
  "244": "A Woman's Secret",
  "254": "My Aunt's Bathroom",
  "263": "My Father's Grave"
};

function titleFromFilename(file) {
  const number = file.match(/^(?:Mullen-)?(\d+)/)?.[1];
  if (number && titleOverrides[number]) return titleOverrides[number];

  const slug = file
    .replace(/\.jpe?g$|\.png$/i, "")
    .replace(/^(?:Mullen-)?\d+-/, "")
    .replace(/-[a-f0-9]{10}$/i, "")
    .replaceAll("-", " ");

  return slug.replace(/\b\w/g, character => character.toUpperCase());
}

function categoryFor(file) {
  const number = Number.parseInt(file.match(/^(?:Mullen-)?(\d+)/)?.[1], 10);
  if (categories.people.has(number)) return "people";
  if (categories.places.has(number)) return "places";
  if (categories.nature.has(number)) return "nature";
  return "abstract";
}

const works = catalog.map(([file, year, medium, size]) => ({
  details: [medium, size, year].filter(Boolean).join(" · "),
  file,
  title: titleFromFilename(file),
  category: categoryFor(file)
}));

const gallery = document.querySelector("#gallery");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const caption = document.querySelector("#lightbox-caption");
caption.style.width = "max-content";
caption.style.maxWidth = "94vw";
caption.style.textAlign = "center";

function renderCaption(container, work) {
  const details = document.createElement("small");
  details.style.cssText = "display:block;margin-top:.25em;font-size:.9em;font-weight:400";
  details.textContent = work.details;
  container.replaceChildren(work.title, details);
}

let visibleWorks = works;
let currentIndex = 0;

for (const work of works) {
  const button = document.createElement("button");
  const image = document.createElement("img");
  const label = document.createElement("span");

  button.type = "button";
  button.className = "artwork";
  button.dataset.category = work.category;
  button.setAttribute("aria-label", `View ${work.title}, ${work.details}`);

  image.src = `assets/${work.file}`;
  image.alt = work.title;
  image.loading = "lazy";
  renderCaption(label, work);

  button.append(image, label);
  button.addEventListener("click", () => openWork(work));
  gallery.append(button);
}

for (const filter of document.querySelectorAll(".filter")) {
  filter.addEventListener("click", () => {
    const category = filter.dataset.filter;
    document.querySelectorAll(".filter").forEach(button => {
      const active = button === filter;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active);
    });
    document.querySelectorAll(".artwork").forEach((button, index) => {
      button.hidden = category !== "all" && works[index].category !== category;
    });
    visibleWorks = category === "all" ? works : works.filter(work => work.category === category);
  });
}

function openWork(work) {
  currentIndex = visibleWorks.indexOf(work);
  showCurrent();
  lightbox.showModal();
}

function showCurrent() {
  const work = visibleWorks[currentIndex];
  lightboxImage.src = `assets/${work.file}`;
  lightboxImage.alt = work.title;
  renderCaption(caption, work);
}

function step(amount) {
  currentIndex = (currentIndex + amount + visibleWorks.length) % visibleWorks.length;
  showCurrent();
}

document.querySelector("#close").addEventListener("click", () => lightbox.close());
document.querySelector("#previous").addEventListener("click", () => step(-1));
document.querySelector("#next").addEventListener("click", () => step(1));
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) lightbox.close();
});
document.addEventListener("keydown", event => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") step(-1);
  if (event.key === "ArrowRight") step(1);
});
