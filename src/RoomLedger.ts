import * as readline from 'readline-sync'; // Imports Node.js's readline module so the program can read keyboard input


const standardRoomPrice: number = 300000; // Declare Price per night of a Standard room (Rp300,000)
const deluxeRoomPrice: number = 500000; // Declare Price per night of a Deluxe room (Rp500,000)
const suiteRoomPrice: number = 800000; // Declare Price per night of a Suite room (Rp800,000)
const spaPrice: number = 150000; // Declare Fixed price of the spa service (Rp150,000)
const membershipDiscountsSilver: number = 50000; // Declare Fixed discount for Silver members (Rp50,000)
const membershipDiscountsGold: number = 100000; // Declare Fixed discount for Gold members (Rp100,000)
const membershipDiscountsPlatinum: number = 150000; // Declare Fixed discount for Platinum members (Rp150,000)
const sevenNightsDiscount: number = 0.05; // Declare Long-stay discount rate: 5% (applies to stays of 7+ nights)

interface Booking { // Describes what ONE booking record contains
    id: number; // Unique booking number
    guestName: string; // Name of the guest
    roomType: string; // standard / deluxe / suite
    nights: number; // Number of nights
    spaSelected: boolean; // true if spa was chosen
    membershipTier: string; // silver / gold / platinum
    totalPrice: number; // Final price calculated by the switch
}

const bookings: Booking[] = []; // The array that stores every booking
let nextId: number = 1; // Counter for unique IDs

const asciiArt: string[] = [
  "....................................................................................................",
  ".........                                                                                  .........",
  "...                                           +*++:       .. .....                               ...",
  "...                                      -+++**=:=+=---.                                         ...",
  "...                              -*****+-=++++====-----.-======.  :::....                        ...",
  "...                              =*-::::.....................-=: -######*.                       ...",
  "...                              =*-:-::-:-=====-:::..::-.::.-=: -%%##%%#.                       ...",
  "...                              =*-:::::..::...........:...  . .=-%%###*.                       ...",
  "...                              =+::+*#*-+#####***+++#*-.*####+=--                              ...",
  "...                              =+:.----:-------------:=##%*:+#=::**-  .-.                      ...",
  "...                              -+::=+*+-=*****+++===-.**#-+*#*.:*%%*#.                         ...",
  "...                              -+:.::::.:::::::::::...=++-*#%%##+*##*#                         ...",
  "...                              -+:.-=+-:-=====------::*#+:#*%#*==+###+=                        ...",
  "...                          =:  -=:....:..............=+**--*#++====-+*=.                       ...",
  "...                              :=...:-:..------:::..*+#+=. +**-=+*****+-    .                  ...",
  "...                        --==++===-.............. =++*+    .+******+=*++.                      ...",
  "...                        -+==+:=--:.:::.:------:.+=#+:.::.  -+*+==+===++:                      ...",
  "...                        =**+*-=---.............+=++       ..==+++++++=-                       ...",
  "...                        :--:-.:.:... :.......  --:  .- .. .:.:-=====-.                        ...",
  "...                              -=.                         .-.                                 ...",
  "...                              :--------------:::::::::::::::.  :                              ...",
  "..                                 ..............                 .                               ..",
  "                                                                                                    ",
  "                .====-                         .:              :+.                                  ",
  "                :@#  #%:.*@%-  -%@*: +**%*-%%= :*.    -++-  :++=*: -++=+. -++- .+-+.                ",
  "                :@@%@@*=@+  @%#@  =@+*@ :%# -@-:*.  .**==*++*  -*-++  =*:+*==*+:*:                  ",
  "                :@# =@+.#@#%@=-@%#@%.*% :%* -@-:*+++--*==+::*+=**::**+**:-*==+.:*.                  ",
  "                                                                  -=-=*+                            ",
  "                      ==.:.- .. =:.:   --:.::. :. -.-=.:.:  :-..= := .. =: =--                      "
];

function displayMainMenu(art: string[]): void {
  console.log(art.join("\n"));
}

displayMainMenu(asciiArt);

function showMenu(): void { // Takes NO parameters and returns nothing (void)
    console.log("\n========== HOTEL BOOKING MENU =========="); // Menu header
    console.log("1. Add Booking"); // Create
    console.log("2. View All Bills"); // Read
    console.log("3. Update Booking"); // Update
    console.log("4. Cancel Booking"); // Delete
    console.log("5. Find Booking"); // Find
    console.log("6. Exit"); // Exit
    console.log("========================================"); // Menu footer
}

function askMenuChoice(): string {
    return readline.question("Choose an option (1-6): ").trim();
}

function calculateAveragePerNight(totalPrice: number, nights: number): number {
    return Math.round(totalPrice / nights);
}

function printReceipt(guestName: string, roomType: string, nights: number, spaSelected: boolean, tier: string, totalPrice: number): void {
    console.log("==RECEIPT==");
    console.log("Guest Name: " + guestName);
    console.log("Room Type: " + roomType);
    console.log("Number of Nights: " + nights);
    console.log("Spa Service: " + (spaSelected ? "Yes" : "No"));
    console.log("Membership Tier: " + tier);
    console.log("Average Price per Night: Rp" + calculateAveragePerNight(totalPrice, nights));
    console.log("Total Price: Rp" + totalPrice);
}

function addBooking(): void { 
    let roomType: string, // Declares a variable to store the room type input as string (text)
    numberOfNights: number, // Declares a variable to store the number of nightsas number (number)
    spaSelected: boolean, // Declares a variable to store whether spa is chosen as boolean (true/false)
    membershipTier: string, // Declares a variable to store the membership tier the user types as string (text)
    guestName: string; // Declares a variable to store the guest name as string (text)

    guestName = readline.question("Enter Guest Name: ").trim();
        if (guestName === "") {
            console.log("Guest name must not be empty.");
            readline.question("Press Enter to continue...");
            return;
        }
    
        console.log("==PRICES=="); // Prints the price list header
    console.log("1. Standard Room - Rp" + standardRoomPrice); // Prints the Standard room price
    console.log("2. Deluxe Room - Rp" + deluxeRoomPrice); // Prints the Deluxe room price
    console.log("3. Suite Room - Rp" + suiteRoomPrice); // Prints the Suite room price
    console.log("4. Spa - Rp" + spaPrice); // Prints the spa price

    roomType = readline.question("Enter room type (Standard/Deluxe/Suite): ").trim().toLowerCase(); // Asks for the room type, removes extra spaces, and converts to lowercase to match the switch cases
        if (roomType !== 'standard' && roomType !== 'deluxe' && roomType !== 'suite') { // Checks if the input is not one of the valid room types
        console.log("Please Enter A Valid Room Type");
        readline.question("Press Enter to continue...");
        return; // Leaves addBooking() and goes back to the menu
        }

    numberOfNights = Number(readline.question("Enter number of nights: ").trim()); // Asks for the nights and converts the text to a number (NaN if not numeric)
        if (!Number.isInteger(numberOfNights) || numberOfNights < 1) {
        console.log("Please Enter A Valid Number");
        readline.question("Press Enter to continue...");
        return; // Leaves addBooking() and goes back to the menu
        } // Ends the validation if-block

    const spaAnswer = readline.question("Do you want to include spa service? (yes/no): ").trim().toLowerCase(); // Gets the user's answer and converts it to lowercase
        if (spaAnswer !== 'yes' && spaAnswer !== 'no') { // Checks if the input is not "yes" or "no"
        console.log("Please Enter A Valid Answer");
        readline.question("Press Enter to continue...");
        return; // Leaves addBooking() and goes back to the menu
        } // Ends the validation if-block
    spaSelected = (spaAnswer === 'yes'); // Converts the answer to a boolean: true if "yes", false if "no"

    console.log("Membership Tiers:"); // Prints the membership tiers header
    console.log("1. Silver"); // Prints the Silver tier option
    console.log("2. Gold"); // Prints the Gold tier option
    console.log("3. Platinum"); // Prints the Platinum tier option

    membershipTier = readline.question("Enter membership tier (Silver/Gold/Platinum): ").trim().toLowerCase(); // Asks for the tier and converts to lowercase for matching the switch cases
        if (membershipTier !== 'silver' && membershipTier !== 'gold' && membershipTier !== 'platinum') { // Checks if the input is not one of the valid tiers
        console.log("Please Enter A Valid Membership Tier");
        readline.question("Press Enter to continue...");
        return; // Leaves addBooking() and goes back to the menu
        } // Ends the validation if-block
    let totalPrice: number = 0; // Declares the variable that will hold the final price to pay
    let roomPrice: number; // Declares the variable that will hold the room subtotal (price per night x nights)
                    switch (roomType) { // Chooses a branch based on the room type entered
                        case 'standard': // Runs if the room type is "standard"
                            roomPrice = standardRoomPrice * numberOfNights; // Room subtotal = Standard price x number of nights
                            switch (membershipTier) { // Chooses a branch based on the membership tier
                            case 'silver': { // Runs if the tier is "silver"
                                if (numberOfNights >= 7) { // Checks if the stay is 7 nights or more (long-stay discount applies)
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsSilver + spaPrice - (roomPrice * sevenNightsDiscount); // Total = room - Silver discount + spa - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if 7+ nights and no spa
                                        totalPrice = roomPrice - membershipDiscountsSilver - (roomPrice * sevenNightsDiscount); // Total = room - Silver discount - 5% of room (no spa fee)
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for 7+ nights
                                } else { // Runs if the stay is fewer than 7 nights
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsSilver + spaPrice; // Total = room - Silver discount + spa (no long-stay discount)
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if under 7 nights and no spa
                                        totalPrice = roomPrice -= membershipDiscountsSilver; // Subtracts the Silver discount from roomPrice (modifying it) and assigns that result to totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for under 7 nights
                                } // Ends the 7-nights if/else
                            } // Ends the block of case 'silver'
                            break; // Exits the membership switch so execution doesn't fall into the next case
                            case 'gold': { // Runs if the tier is "gold"
                                if (numberOfNights >= 7) { // Checks if the stay is 7 nights or more
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsGold + spaPrice - (roomPrice * sevenNightsDiscount); // Total = room - Gold discount + spa - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if 7+ nights and no spa
                                        totalPrice = roomPrice - membershipDiscountsGold - (roomPrice * sevenNightsDiscount); // Total = room - Gold discount - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for 7+ nights
                                } else { // Runs if the stay is fewer than 7 nights
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsGold + spaPrice; // Total = room - Gold discount + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if under 7 nights and no spa
                                        totalPrice = roomPrice -= membershipDiscountsGold; // Subtracts the Gold discount from roomPrice and assigns the result to totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for under 7 nights
                                } // Ends the 7-nights if/else
                            } // Ends the block of case 'gold'
                            break; // Exits the membership switch
                            case 'platinum': { // Runs if the tier is "platinum"
                                if (numberOfNights >= 7) { // Checks if the stay is 7 nights or more
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum + spaPrice - (roomPrice * sevenNightsDiscount); // Total = room - Platinum discount + spa - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if 7+ nights and no spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum - (roomPrice * sevenNightsDiscount); // Total = room - Platinum discount - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for 7+ nights
                                } else { // Runs if the stay is fewer than 7 nights
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum + spaPrice; // Total = room - Platinum discount + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if under 7 nights and no spa
                                        totalPrice = roomPrice -= membershipDiscountsPlatinum; // Subtracts the Platinum discount from roomPrice and assigns the result to totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for under 7 nights
                                } // Ends the 7-nights if/else
                            } // Ends the block of case 'platinum'
                            break; // Exits the membership switch
                        default: // Runs if the tier is not silver, gold, or platinum
                                console.log("Invalid membership tier."); // Tells the user the membership tier is invalid
                                break; // Exits the membership switch
                            } // Ends the membership switch (inside the 'standard' room case)
                            break; // Exits the room type switch so execution doesn't fall into 'deluxe'
                        case 'deluxe': // Runs if the room type is "deluxe"
                            roomPrice = deluxeRoomPrice * numberOfNights; // Room subtotal = Deluxe price x number of nights
                            switch (membershipTier) { // Chooses a branch based on the membership tier
                            case 'silver': { // Runs if the tier is "silver"
                                if (numberOfNights >= 7) { // Checks if the stay is 7 nights or more
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsSilver + spaPrice - (roomPrice * sevenNightsDiscount); // Total = room - Silver discount + spa - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if 7+ nights and no spa
                                        totalPrice = roomPrice - membershipDiscountsSilver - (roomPrice * sevenNightsDiscount); // Total = room - Silver discount - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for 7+ nights
                                } else { // Runs if the stay is fewer than 7 nights
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsSilver + spaPrice; // Total = room - Silver discount + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if under 7 nights and no spa
                                        totalPrice = roomPrice -= membershipDiscountsSilver; // Subtracts the Silver discount from roomPrice and assigns the result to totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for under 7 nights
                                } // Ends the 7-nights if/else
                            } // Ends the block of case 'silver'
                            break; // Exits the membership switch
                            case 'gold': { // Runs if the tier is "gold"
                                if (numberOfNights >= 7) { // Checks if the stay is 7 nights or more
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsGold + spaPrice - (roomPrice * sevenNightsDiscount); // Total = room - Gold discount + spa - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if 7+ nights and no spa
                                        totalPrice = roomPrice - membershipDiscountsGold - (roomPrice * sevenNightsDiscount); // Total = room - Gold discount - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for 7+ nights
                                } else { // Runs if the stay is fewer than 7 nights
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsGold + spaPrice; // Total = room - Gold discount + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if under 7 nights and no spa
                                        totalPrice = roomPrice -= membershipDiscountsGold; // Subtracts the Gold discount from roomPrice and assigns the result to totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for under 7 nights
                                } // Ends the 7-nights if/else
                            } // Ends the block of case 'gold'
                            break; // Exits the membership switch
                            case 'platinum': { // Runs if the tier is "platinum"
                                if (numberOfNights >= 7) { // Checks if the stay is 7 nights or more
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum + spaPrice - (roomPrice * sevenNightsDiscount); // Total = room - Platinum discount + spa - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if 7+ nights and no spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum - (roomPrice * sevenNightsDiscount); // Total = room - Platinum discount - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for 7+ nights
                                } else { // Runs if the stay is fewer than 7 nights
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum + spaPrice; // Total = room - Platinum discount + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if under 7 nights and no spa
                                        totalPrice = roomPrice -= membershipDiscountsPlatinum; // Subtracts the Platinum discount from roomPrice and assigns the result to totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for under 7 nights
                                } // Ends the 7-nights if/else
                            }break; // Ends the block of case 'platinum' and exits the membership switch
                            default: // Runs if the tier is not silver, gold, or platinum
                                console.log("Invalid membership tier."); // Tells the user the membership tier is invalid
                                break; // Exits the membership switch
                        }break; // Ends the membership switch (inside 'deluxe') and exits the room type switch
                            
                        case 'suite': // Runs if the room type is "suite"
                            roomPrice = suiteRoomPrice * numberOfNights; // Room subtotal = Suite price x number of nights
                            switch (membershipTier) { // Chooses a branch based on the membership tier
                            case 'silver': { // Runs if the tier is "silver"
                                if (numberOfNights >= 7) { // Checks if the stay is 7 nights or more
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsSilver + spaPrice - (roomPrice * sevenNightsDiscount); // Total = room - Silver discount + spa - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if 7+ nights and no spa
                                        totalPrice = roomPrice - membershipDiscountsSilver - (roomPrice * sevenNightsDiscount); // Total = room - Silver discount - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for 7+ nights
                                } else { // Runs if the stay is fewer than 7 nights
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsSilver + spaPrice; // Total = room - Silver discount + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if under 7 nights and no spa
                                        totalPrice = roomPrice -= membershipDiscountsSilver; // Subtracts the Silver discount from roomPrice and assigns the result to totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for under 7 nights
                                } // Ends the 7-nights if/else
                            } // Ends the block of case 'silver'
                            break; // Exits the membership switch
                            case 'gold': { // Runs if the tier is "gold"
                                if (numberOfNights >= 7) { // Checks if the stay is 7 nights or more
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsGold + spaPrice - (roomPrice * sevenNightsDiscount); // Total = room - Gold discount + spa - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if 7+ nights and no spa
                                        totalPrice = roomPrice - membershipDiscountsGold - (roomPrice * sevenNightsDiscount); // Total = room - Gold discount - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for 7+ nights
                                } else { // Runs if the stay is fewer than 7 nights
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsGold + spaPrice; // Total = room - Gold discount + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if under 7 nights and no spa
                                        totalPrice = roomPrice -= membershipDiscountsGold; // Subtracts the Gold discount from roomPrice and assigns the result to totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for under 7 nights
                                } // Ends the 7-nights if/else
                            } // Ends the block of case 'gold'
                            break; // Exits the membership switch
                            case 'platinum': { // Runs if the tier is "platinum"
                                if (numberOfNights >= 7) { // Checks if the stay is 7 nights or more
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum + spaPrice - (roomPrice * sevenNightsDiscount); // Total = room - Platinum discount + spa - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if 7+ nights and no spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum - (roomPrice * sevenNightsDiscount); // Total = room - Platinum discount - 5% of room
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for 7+ nights
                                } else { // Runs if the stay is fewer than 7 nights
                                    if (spaSelected) { // Checks if the guest chose spa
                                        totalPrice = roomPrice - membershipDiscountsPlatinum + spaPrice; // Total = room - Platinum discount + spa
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } else { // Runs if under 7 nights and no spa
                                        totalPrice = roomPrice -= membershipDiscountsPlatinum; // Subtracts the Platinum discount from roomPrice and assigns the result to totalPrice
                                        printReceipt(guestName, roomType, numberOfNights, spaSelected, membershipTier, totalPrice);
                                        readline.question("Press Enter to continue...");
                                    } // Ends the spa if/else for under 7 nights
                                } // Ends the 7-nights if/else
                            }break; // Ends the block of case 'platinum' and exits the membership switch
                            default: // Runs if the tier is not silver, gold, or platinum
                                console.log("Invalid membership tier."); // Tells the user the membership tier is invalid
                                break; // Exits the membership switch
                        }break; // Ends the membership switch (inside 'suite') and exits the room type switch
                            
                        default: // Runs if the room type is not standard, deluxe, or suite
                            console.log("Invalid room type."); // Tells the user the room type is invalid
                            break; // Exits the room type switch
                    } // Ends the room type switch 
                    const newBooking: Booking = { // Builds one booking record from the validated inputs
                        id: nextId++, // Uses the current ID, then increases the counter
                        guestName: guestName,
                        roomType: roomType,
                        nights: numberOfNights,
                        spaSelected: spaSelected,
                        membershipTier: membershipTier,
                        totalPrice: totalPrice
                    };
                    bookings.push(newBooking); // push: adds the record to the end of the array
                    console.log(bookings);
                    console.log("Booking added successfully, Booking ID: " + newBooking.id);
                    readline.question("Press Enter to continue...");
                }
function viewBookings(): void { 
    if (bookings.length === 0) {
        console.log("\nNo bookings available.");
        readline.question("Press Enter to continue...");
        return;
    }

    console.log("\n========== ALL HOTEL BILLS ==========");

    let totalRevenue: number = 0;

    console.log("ID".padEnd(6) + "Guest".padEnd(20) + "Room".padEnd(11) + "Nights".padEnd(8) + "Spa".padEnd(6) + "Tier".padEnd(11) + "Total");
    console.log("-".repeat(75));

    for (let i = 0; i < bookings.length; i++) {
        const b: Booking = bookings[i]!;
        console.log(
            String(b.id).padEnd(6) +
            b.guestName.slice(0, 18).padEnd(20) +
            b.roomType.padEnd(11) +
            String(b.nights).padEnd(8) +
            (b.spaSelected ? "Yes" : "No").padEnd(6) +
            b.membershipTier.padEnd(11) +
            "Rp" + b.totalPrice.toLocaleString("id-ID")
        );
        totalRevenue += b.totalPrice;
    }

    console.log("-".repeat(75));
    console.log("Total Bookings: " + bookings.length);
    console.log("Total Revenue: Rp" + totalRevenue.toLocaleString("id-ID"));
    console.log("=====================================");

    const input: string = readline.question("\nEnter a booking ID to see its details (or press Enter to go back): ").trim();
    if (input !== "") {
        const booking = bookings.find((b) => b.id === Number(input));
        if (booking === undefined) {
            console.log("Booking with ID " + input + " was not found.");
        } else {
            printReceipt(booking.guestName, booking.roomType, booking.nights, booking.spaSelected, booking.membershipTier, booking.totalPrice);
        }
    }

    readline.question("Press Enter to continue...");
}
function calculateTotalPrice(roomType: string, nights: number, spaSelected: boolean, membershipTier: string): number {
    let roomPricePerNight: number = 0;
    if (roomType === 'standard') {
        roomPricePerNight = standardRoomPrice;
    } else if (roomType === 'deluxe') {
        roomPricePerNight = deluxeRoomPrice;
    } else if (roomType === 'suite') {
        roomPricePerNight = suiteRoomPrice;
    }

    const roomPrice: number = roomPricePerNight * nights;

    let membershipDiscount: number = 0;
    if (membershipTier === 'silver') {
        membershipDiscount = membershipDiscountsSilver;
    } else if (membershipTier === 'gold') {
        membershipDiscount = membershipDiscountsGold;
    } else if (membershipTier === 'platinum') {
        membershipDiscount = membershipDiscountsPlatinum;
    }

    const longStayDiscount: number = nights >= 7 ? roomPrice * sevenNightsDiscount : 0;
    const spaFee: number = spaSelected ? spaPrice : 0;

    return roomPrice - membershipDiscount + spaFee - longStayDiscount;
}

function updateBooking(): void {
    if (bookings.length === 0) {
        console.log("\nNo bookings available.");
        readline.question("Press Enter to continue...");
        return;
    }

    const inputId: number = Number(readline.question("\nEnter Booking ID to update: ").trim());
    let targetIndex: number = -1;

    for (let i = 0; i < bookings.length; i++) {
        const currentBooking: Booking = bookings[i]!;
        if (currentBooking.id === inputId) {
            targetIndex = i;
            break;
        }
    }

    if (targetIndex === -1) {
        console.log("Booking not found.");
        readline.question("Press Enter to continue...");
        return;
    }

    const booking: Booking = bookings[targetIndex]!;

    console.log("\nWhat would you like to change?");
    console.log("1. Room Type");
    console.log("2. Number of Nights");
    console.log("3. Membership Tier");
    console.log("4. Spa Service");

    let fieldChoice: string = readline.question("Choose an option (1-4): ").trim();
    while (fieldChoice !== '1' && fieldChoice !== '2' && fieldChoice !== '3' && fieldChoice !== '4') {
        console.log("Invalid option. Please enter 1-4.");
        fieldChoice = readline.question("Choose an option (1-4): ").trim();
    }

    if (fieldChoice === '1') {
        let newRoomType: string = readline.question("Enter new room type (Standard/Deluxe/Suite): ").trim().toLowerCase();
        while (newRoomType !== 'standard' && newRoomType !== 'deluxe' && newRoomType !== 'suite') {
            console.log("Invalid room type.");
            newRoomType = readline.question("Enter new room type (Standard/Deluxe/Suite): ").trim().toLowerCase();
        }
        booking.roomType = newRoomType;
    } else if (fieldChoice === '2') {
        let newNights: number = Number(readline.question("Enter new number of nights: ").trim());
        while (!Number.isInteger(newNights) || newNights < 1) {
            console.log("Invalid number of nights. Must be at least 1.");
            newNights = Number(readline.question("Enter new number of nights: ").trim());
        }
        booking.nights = newNights;
    } else if (fieldChoice === '3') {
        let newTier: string = readline.question("Enter new membership tier (Silver/Gold/Platinum): ").trim().toLowerCase();
        while (newTier !== 'silver' && newTier !== 'gold' && newTier !== 'platinum') {
            console.log("Invalid membership tier.");
            newTier = readline.question("Enter new membership tier (Silver/Gold/Platinum): ").trim().toLowerCase();
        }
        booking.membershipTier = newTier;
    } else if (fieldChoice === '4') {
        let newSpaAnswer: string = readline.question("Do you want to include spa service? (yes/no): ").trim().toLowerCase();
        while (newSpaAnswer !== 'yes' && newSpaAnswer !== 'no') {
            console.log("Invalid answer. Please enter yes or no.");
            newSpaAnswer = readline.question("Do you want to include spa service? (yes/no): ").trim().toLowerCase();
        }
        booking.spaSelected = (newSpaAnswer === 'yes');
    }

    booking.totalPrice = calculateTotalPrice(
        booking.roomType,
        booking.nights,
        booking.spaSelected,
        booking.membershipTier
    );

    console.log("\nBooking updated successfully");
    printReceipt(booking.guestName, booking.roomType, booking.nights, booking.spaSelected, booking.membershipTier, booking.totalPrice);
    readline.question("Press Enter to continue...");
}
function cancelBooking(): void { console.log("Cancel Booking: not built yet."); }
function findBooking(): void { console.log("Find Booking: not built yet."); }

let run: boolean = true;

while (run) {
    showMenu();
    const choice: string = askMenuChoice();

    switch (choice) {
        case '1': addBooking(); break;
        case '2': viewBookings(); break;
        case '3': updateBooking(); break;
        case '4': cancelBooking(); break;
        case '5': findBooking(); break;
        case '6':
            console.log("Goodbye!");
            run = false;
            break;
        default:
            console.log("Invalid option. Please enter 1-6.");
            readline.question("Press Enter to continue...");
            break;
    }
}
