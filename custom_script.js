// --- Configuration ---
const IDS_TO_PROCESS = `
17874
16692
12008
12922
13227
17366
12034
12794
17605
17981
12039
13233
13231
13638
16852
18119
16682
13229
16683
12060
12044
13230
12055
13232
12069
12075
13100
16686
17882
16856
18049
18213
12079
17884
13641
12160
17957
12174
16678
12802
16687
12206
18184
16861
12224
17983
13234
17888
13235
13236
13237
12627
17141
17887
12252
18210
12290
12289
18054
13240
12934
16864
12318
16681
16684
17889
12291
13242
17890
12320
12237
16871
12333
17452
17990
12804
17033
16867
13644
16301
17893
13430
17037
14019
13243
17891
17892
17000
17985
12427
13241
13246
13244
18756
12447
17939
12471
16869
12501
13245
17989
13252
12512
17995
17185
17988
16690
12622
13248
13247
16691
13250
13251
13249
13254
12631
17901
13256
17039
17902
18057
18207
12681
17992
12697
18047
12712
16890
17994
12738
12745
12756
12767
16886
12778
13257
13267
12796
13280
16898
12801
16693
12808
16904
13678
12789
16694
13289
12787
17502
18002
18191
12790
17904
13946
17906
13303
16910
13308
16697
12809
17909
12811
17905
12806
17908
12810
13305
18058
16911
13319
16907
16695
17996
12805
17052
16696
17151
12803
13304
13657
13296
13290
14028
17910
17911
16710
13306
13307
16951
12797
16716
16720
12780
17913
17912
17921
16717
12798
12795
16933
13309
13837
13317
16718
14250
17914
17917
16721
12782
17267
13681
17924
13982
16723
17997
12771
18059
17998
12761
17958
16724
13318
12758
17922
17926
13320
12749
13321
17175
13325
16726
13849
16961
12739
18004
17930
16407
18211
12042
13683
18022
12052
12065
16968
12067
12268
13685
13682
18060
12074
12125
16737
12078
18183
18005
18068
18039
13688
17931
16740
13334
13335
17933
13347
16749
12299
17934
13348
18292
13367
17941
13560
16751
12307
16969
17946
17222
16763
12719
17945
17935
17181
16971
17940
16760
16973
12264
17944
17942
18209
12686
14454
18009
16979
16978
12642
14248
18044
13581
17249
18212
17948
17492
16976
12625
16975
17947
17950
12621
13569
13351
15270
17951
13352
12510
17952
17479
17056
17953
17602
18008
12500
16981
17954
13365
16767
17629
13366
12484
17955
18200
13371
13372
16982
17956
16985
17027
13386
17959
16308
12479
17030
18012
18194
17960
12465
17012
13395
17431
17035
18032
17038
18014
12458
13765
17042
12446
12422
17180
18042
17044
17048
12404
17050
12401
17188
13300
17053
13910
17651
12392
13422
12379
17962
17961
12350
12321
12319
13964
13787
12317
17963
13434
17968
17271
13440
17057
12314
17159
13475
12310
12312
13790
18195
17062
17966
17670
17971
17973
12306
17969
17501
17063
18074
13502
12303
18214
17071
13476
13509
17074
17273
17979
13791
17976
12301
18023
13799
17187
12297
13512
18010
13797
18028
13514
13518
18034
12275
18016
18031
18037
17460
12273
18196
17086
18040
13522
12269
12266
13524
12263
12261
12259
17269
18082
13713
12257
18066
16311
18072
18188
18018
12230
17110
16193
18079
12251
12248
12239
13871
17120
13539
12236
17122
17128
13872
18085
17144
17139
18095
16252
18104
13874
12233
12227
17131
13548
13549
18017
12220
17650
13588
12215
17114
17279
12212
13884
13893
18083
13604
17029
13903
18094
12202
17121
18124
13610
13616
18190
18025
18019
17124
18026
13994
18029
18132
13609
18128
13622
17178
12179
17125
12157
18206
18168
18160
12062
17132
17136
13935
12064
`; // <-- Paste your IDs between the backticks

// --- Selectors ---
const SEARCH_INPUT_SELECTOR = '#customerSearchText';
const SEARCH_RESULT_SELECTOR = '#customerSearch0';
const MODAL_1_CONTAINER_SELECTOR = '#transMessage';
const MODAL_1_DONT_SERVE_BUTTON_SELECTOR = '#modalButton1';
const MODAL_2_CONTAINER_SELECTOR = '#transCancelledModal';
const MODAL_2_OK_BUTTON_SELECTOR = '#modalButton0';
const SERVE_COUNT_SELECTOR = 'span.serveCount'; // Selector for the 'Served' count number

// --- Delays and Timing ---
const TIME_AFTER_INPUT = 150; 
const TIME_AFTER_RESULT_CLICK = 150; 
const POLL_INTERVAL = 150; // Original poll interval for other things (e.g., waiting for modals to disappear)
const MAX_WAIT_TIMEOUT = 10000;
const TIME_BETWEEN_IDS = 150; 

// --- Polling for Served Count (ADJUSTED FOR FASTER CHECKS) ---
const POLLING_TOTAL_DURATION_MS = 150; // Reduced from 5000ms to 0.15 seconds
const POLLING_CHECK_INTERVAL_MS = 150;  // Reduced from 500ms to 0.15 seconds

// --- Stop Flag ---
window.stopAutomation = false;
function stopScript() {
    window.stopAutomation = true;
    console.warn("Stop signal received. Automation will halt after the current ID finishes processing.");
}

// --- Helper Function for Delays ---
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

// --- Helper Function to check visibility ---
function isElementVisible(selector) {
    const element = document.querySelector(selector);
    if (!element) return false;
    return element.offsetParent !== null || window.getComputedStyle(element).display !== 'none';
}

// --- Helper Function to wait for element disappearance ---
async function waitForElementToDisappear(selector, maxWait = MAX_WAIT_TIMEOUT) {
    console.log(`Waiting for element (${selector}) to disappear...`);
    let elapsedTime = 0;
    while (isElementVisible(selector)) {
        if (elapsedTime >= maxWait) {
            console.warn(`Element (${selector}) did not disappear within ${maxWait / 1000}s timeout.`);
            return false;
        }
        await delay(POLL_INTERVAL); // Uses the general POLL_INTERVAL
        elapsedTime += POLL_INTERVAL;
    }
    console.log(`Element (${selector}) disappeared.`);
    return true;
}


// --- Main Automation Function ---
async function automateCustomerAction() {
    console.log("Starting automation...");

    // --- Prompt for target 'Served' count (RETAINED) ---
    let targetServedCountInput = prompt(`Please enter the target 'Served' count to reach on the page (e.g., 139).
Enter 0, leave blank, or cancel to run without this specific stop condition.`);
    let targetServedCount = Infinity; // Default to run indefinitely

    if (targetServedCountInput === null || targetServedCountInput.trim() === "") {
        console.log("No target 'Served' count set. Script will process all IDs or until manually stopped, without checking page's served count for limit.");
        targetServedCount = Infinity;
    } else {
        const parsedInput = parseInt(targetServedCountInput, 10);
        if (isNaN(parsedInput)) {
            console.error("Invalid input for target 'Served' count. Please enter a number. Aborting script.");
            return;
        }
        if (parsedInput <= 0) {
            console.log("Target 'Served' count is 0 or negative. Script will run without checking page's served count for a limit.");
            targetServedCount = Infinity;
        } else {
            targetServedCount = parsedInput;
            console.log(`Script will attempt to stop when 'Served' count on page reaches ${targetServedCount}, or when all IDs are processed/manually stopped.`);
        }
    }
    // --- End prompt ---

    let successfulNoPopupCount = 0;
    let totalSuccessCount = 0;
    let idsAttempted = 0;
    let stoppedByServedCountLimit = false; // Retained

    window.stopAutomation = false;

    const ids = IDS_TO_PROCESS.split('\n')
        .map(id => id.trim())
        .filter(id => id.length > 0);

    if (ids.length === 0) {
        console.error("No IDs found. Paste IDs into the IDS_TO_PROCESS variable.");
        return;
    }
    const totalIdsToProcess = ids.length;

    console.log(`Found ${totalIdsToProcess} IDs to process.`);
    console.log("To stop the script early, type stopScript() in the console and press Enter.");

    for (let i = 0; i < totalIdsToProcess; i++) {
        idsAttempted++;

        if (window.stopAutomation) {
            console.log("Automation stopped by user signal.");
            idsAttempted--;
            break;
        }

        // --- NEW LOGIC: Check 'Served' count BEFORE processing the current ID ---
        if (targetServedCount !== Infinity) { // Only check if a target was set
            const serveCountElement = document.querySelector(SERVE_COUNT_SELECTOR);
            if (serveCountElement) {
                const currentServedCountText = serveCountElement.textContent || serveCountElement.innerText || "0";
                const currentServedCount = parseInt(currentServedCountText, 10);
                
                if (!isNaN(currentServedCount) && currentServedCount >= targetServedCount) {
                    console.log(`Pre-check: Target 'Served' count of ${targetServedCount} already reached on page (current: ${currentServedCount}). Stopping automation BEFORE processing next ID.`);
                    stoppedByServedCountLimit = true;
                    idsAttempted--; // This ID wasn't processed
                    break; // Exit the main loop
                }
            } else {
                console.warn(`Pre-check: Could not find the 'Served' count element (${SERVE_COUNT_SELECTOR}). Cannot verify target before processing ID.`);
            }
        }
        // --- END NEW LOGIC ---

        const currentId = ids[i];
        console.log(`\n--- Processing ID ${idsAttempted}/${totalIdsToProcess}: ${currentId} ---`);
        let didModal1Appear = false;

        try {
            // --- Step 1: Search ---
            const searchInput = document.querySelector(SEARCH_INPUT_SELECTOR);
            if (!searchInput) throw new Error(`Search input (${SEARCH_INPUT_SELECTOR}) not found.`);
            searchInput.focus();
            searchInput.value = currentId;
            searchInput.dispatchEvent(new Event('input', { bubbles: true, cancelable: true }));
            searchInput.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, cancelable: true }));
            console.log(`Entered ID: ${currentId} and dispatched events.`);
            console.log(`Waiting ${TIME_AFTER_INPUT / 1000}s for search results...`);
            await delay(TIME_AFTER_INPUT);

            // --- Step 2: Click Result ---
            const searchResult = document.querySelector(SEARCH_RESULT_SELECTOR);
            if (!isElementVisible(SEARCH_RESULT_SELECTOR)) {
                throw new Error(`Search result (${SEARCH_RESULT_SELECTOR}) not found or not visible for ID ${currentId}. Skipping.`);
            }
            console.log("Clicking search result...");
            searchResult.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true }));
            console.log(`Waiting ${TIME_AFTER_RESULT_CLICK / 1000}s for potential popups...`);
            await delay(TIME_AFTER_RESULT_CLICK);

            // --- Step 3 & 4: Modal Handling ---
            if (isElementVisible(MODAL_1_CONTAINER_SELECTOR)) {
                console.log(`Modal 1 (${MODAL_1_CONTAINER_SELECTOR}) detected.`);
                didModal1Appear = true;
                const dontServeButton = document.querySelector(MODAL_1_DONT_SERVE_BUTTON_SELECTOR);
                if (isElementVisible(MODAL_1_DONT_SERVE_BUTTON_SELECTOR)) {
                    console.log("Clicking 'Don't Serve' button on Modal 1...");
                    dontServeButton.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true }));
                    const modal1Disappeared = await waitForElementToDisappear(MODAL_1_CONTAINER_SELECTOR);
                    if (!modal1Disappeared) {
                        throw new Error(`Modal 1 (${MODAL_1_CONTAINER_SELECTOR}) did not disappear after clicking 'Don't Serve'. Stopping processing for this ID.`);
                    }
                    await delay(POLL_INTERVAL);
                    if (isElementVisible(MODAL_2_CONTAINER_SELECTOR)) {
                        console.log(`Modal 2 (${MODAL_2_CONTAINER_SELECTOR}) detected.`);
                        const okButton = document.querySelector(MODAL_2_OK_BUTTON_SELECTOR);
                        if (isElementVisible(MODAL_2_OK_BUTTON_SELECTOR)) {
                            console.log("Clicking 'OK' button on Modal 2...");
                            okButton.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true }));
                            const modal2Disappeared = await waitForElementToDisappear(MODAL_2_CONTAINER_SELECTOR);
                            if (!modal2Disappeared) {
                                console.warn(`Modal 2 (${MODAL_2_CONTAINER_SELECTOR}) did not disappear after clicking 'OK'. May interfere with next ID.`);
                            }
                        } else {
                            console.warn(`'OK' button (${MODAL_2_OK_BUTTON_SELECTOR}) not found or visible on Modal 2.`);
                        }
                    } else {
                        console.log(`Modal 2 (${MODAL_2_CONTAINER_SELECTOR}) did not appear after closing Modal 1.`);
                    }
                } else {
                    console.warn(`'Don't Serve' button (${MODAL_1_DONT_SERVE_BUTTON_SELECTOR}) not found or visible on Modal 1.`);
                }
            } else {
                console.log(`Modal 1 (${MODAL_1_CONTAINER_SELECTOR}) was not detected.`);
                successfulNoPopupCount++;
            }
            // --- End of your core processing logic for an ID ---

            totalSuccessCount++;

            if (!didModal1Appear) {
                console.log(`Successfully processed ID (no modals): ${currentId}`);
            } else {
                console.log(`Successfully processed modal workflow for ID: ${currentId}`);
            }

        } catch (error) {
            console.error(`Error processing ID ${currentId}:`, error.message);
        }

        // --- MODIFIED SECTION: Check 'Served' count on the page with polling ---
        // This check is now redundant for stopping the *next* ID,
        // but it's still useful for logging the *current* state of the served count.
        // It will only break the loop if target is met *during* its polling window
        // for the *current* ID, or if manual stop occurs.
        // The primary "stop before processing next ID" logic is now at the top of the loop.
        if (targetServedCount !== Infinity && !window.stopAutomation) { 
            console.log(`Polling for 'Served' count to reach target of ${targetServedCount}...`);
            let pollingElapsedTime = 0;
            let targetReachedInPolling = false;

            while (pollingElapsedTime < POLLING_TOTAL_DURATION_MS) {
                const serveCountElement = document.querySelector(SERVE_COUNT_SELECTOR);
                if (serveCountElement) {
                    const currentServedCountText = serveCountElement.textContent || serveCountElement.innerText || "0";
                    const currentServedCount = parseInt(currentServedCountText, 10);
                    
                    console.log(`Polling: Page 'Served' count is ${currentServedCount} (Raw: '${currentServedCountText}'). Target: ${targetServedCount}.`);

                    if (!isNaN(currentServedCount) && currentServedCount >= targetServedCount) {
                        console.log(`Target 'Served' count of ${targetServedCount} reached on page (current: ${currentServedCount}). Stopping automation.`);
                        stoppedByServedCountLimit = true;
                        targetReachedInPolling = true;
                        break; // Exit this polling loop
                    }
                } else {
                    console.warn(`Polling: Could not find the 'Served' count element (${SERVE_COUNT_SELECTOR}). Will retry.`);
                }

                // If already decided to stop due to target being reached in polling, exit while loop.
                if (targetReachedInPolling) break;

                await delay(POLLING_CHECK_INTERVAL_MS); // Use the adjusted polling interval
                pollingElapsedTime += POLLING_CHECK_INTERVAL_MS;

                // Check if manual stop was triggered during polling delay
                if (window.stopAutomation) {
                    console.log("Manual stop signal received during polling.");
                    break;  
                }
            }

            if (targetReachedInPolling || window.stopAutomation) {
                // If target was reached by polling OR manual stop, break the main loop over IDs
                if(window.stopAutomation && !targetReachedInPolling) console.log("Manual stop signal honored, breaking main loop.");
                break;  
            } else if (pollingElapsedTime >= POLLING_TOTAL_DURATION_MS) {
                console.log(`Polling timed out after ${POLLING_TOTAL_DURATION_MS / 1000}s. 'Served' count did not reach ${targetServedCount} for ID ${currentId}. Continuing...`);
            }
        }
        // --- END MODIFIED SECTION ---

        if (i < totalIdsToProcess - 1 && !window.stopAutomation && !stoppedByServedCountLimit) {
            console.log(`Waiting ${TIME_BETWEEN_IDS / 1000}s before next ID...`);
            await delay(TIME_BETWEEN_IDS);
        }
    } // End of main for loop over IDs

    // --- FINAL SUMMARY LOGGING (Should be largely the same) ---
    console.log("\n--- Automation finished ---");
    console.log(`Attempted to process: ${idsAttempted} / ${totalIdsToProcess} IDs`);
    console.log(`Total successful ID processing events (try block completed): ${totalSuccessCount}`);
    console.log(`    -> Successful completions where Modal 1 did NOT appear: ${successfulNoPopupCount}`);

    if (stoppedByServedCountLimit) {
        console.log(`Automation stopped: 'Served' count on page reached or exceeded target of ${targetServedCount}.`);
    } else if (window.stopAutomation) {
        console.log("Automation was stopped manually by the user.");
    } else if (idsAttempted === totalIdsToProcess) {
        console.log("Automation processed all available IDs.");
    } else if (idsAttempted < totalIdsToProcess) {
        console.log("Automation finished before processing all IDs. Check console for earlier error messages or reasons (e.g., invalid input at prompt, or polling stop).");
    }
    // --- END OF ENHANCED LOGGING ---

} // End of automateCustomerAction function

// --- To Run the Automation ---
 automateCustomerAction();
