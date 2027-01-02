/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 671:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EngineContext: () => (/* binding */ EngineContext),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6540);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4300);
/* harmony import */ var _WasmContext__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(3701);
/* harmony import */ var _detectWasm__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(6649);
/* harmony import */ var _util_cachePrefill__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(2895);
var __assign = (undefined && undefined.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __rest = (undefined && undefined.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};





// Helper to make RPC calls to the server
function callRpc(request) {
    return __awaiter(this, void 0, void 0, function () {
        var bodyString, rpcUrl, response, errorText, responseText, result, type, responseData;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    bodyString = JSON.stringify(request);
                    rpcUrl = (0,_api__WEBPACK_IMPORTED_MODULE_1__/* .apiUrl */ .y0)("/api/rpc");
                    return [4 /*yield*/, fetch(rpcUrl, {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                            },
                            body: bodyString,
                        })];
                case 1:
                    response = _a.sent();
                    if (!!response.ok) return [3 /*break*/, 3];
                    return [4 /*yield*/, response.text()];
                case 2:
                    errorText = _a.sent();
                    console.error("RPC call failed with status ".concat(response.status, ":"), errorText);
                    console.error("Failed request was:", bodyString);
                    throw new Error("RPC call failed: ".concat(response.statusText));
                case 3: return [4 /*yield*/, response.text()];
                case 4:
                    responseText = _a.sent();
                    try {
                        result = JSON.parse(responseText);
                    }
                    catch (_b) {
                        console.error("Failed to parse JSON response:", responseText);
                        throw new Error("Invalid JSON response from server: ".concat(responseText.substring(0, 100)));
                    }
                    // Check if it's an error response
                    if (result.type === "Error") {
                        throw new Error(result.Error || "Unknown error");
                    }
                    // Since the response uses serde tag="type", the structure is { type: "ResponseType", ...data }
                    // We need to return the whole result minus the type field for most responses
                    // or extract based on the actual response structure
                    if (!result.type) {
                        console.error("Invalid RPC response - missing type field:", result);
                        throw new Error("Invalid RPC response structure");
                    }
                    type = result.type, responseData = __rest(result, ["type"]);
                    // Some responses might be wrapped, others might have the data directly
                    // BatchGetCardInfo should have results directly in responseData
                    return [2 /*return*/, responseData];
            }
        });
    });
}
// Create async versions of each function that can fallback to RPC
var createAsyncFunctions = function (useWasm, wasmModule) {
    if (useWasm && wasmModule) {
        // WASM is available and loaded, use synchronous WASM functions wrapped in promises
        return {
            findViablePlays: function (trump_1, tractorRequirements_1, cards_1) {
                var args_1 = [];
                for (var _i = 3; _i < arguments.length; _i++) {
                    args_1[_i - 3] = arguments[_i];
                }
                return __awaiter(void 0, __spreadArray([trump_1, tractorRequirements_1, cards_1], args_1, true), void 0, function (trump, tractorRequirements, cards, allGroupings) {
                    if (allGroupings === void 0) { allGroupings = false; }
                    return __generator(this, function (_a) {
                        return [2 /*return*/, wasmModule.find_viable_plays({
                                trump: trump,
                                cards: cards,
                                tractor_requirements: tractorRequirements,
                                all_groupings: allGroupings,
                            }).results];
                    });
                });
            },
            findValidBids: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, wasmModule.find_valid_bids(req).results];
                });
            }); },
            sortAndGroupCards: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, wasmModule.sort_and_group_cards(req).results];
                });
            }); },
            decomposeTrickFormat: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, wasmModule.decompose_trick_format(req).results];
                });
            }); },
            canPlayCards: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, wasmModule.can_play_cards(req).playable];
                });
            }); },
            explainScoring: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, wasmModule.explain_scoring(req)];
                });
            }); },
            nextThresholdReachable: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                var response;
                return __generator(this, function (_a) {
                    response = wasmModule.next_threshold_reachable(req);
                    return [2 /*return*/, response.reachable];
                });
            }); },
            computeScore: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, wasmModule.compute_score(req)];
                });
            }); },
            computeDeckLen: function (decks) { return __awaiter(void 0, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, wasmModule.compute_deck_len({ decks: decks })];
                });
            }); },
            batchGetCardInfo: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                var results;
                return __generator(this, function (_a) {
                    results = req.requests.map(function (r) { return wasmModule.get_card_info(r); });
                    return [2 /*return*/, { results: results }];
                });
            }); },
            ddzPlays: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, wasmModule.ddz_plays(req)];
                });
            }); },
            suggestPlay: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    return [2 /*return*/, wasmModule.suggest_play(req)];
                });
            }); },
        };
    }
    else {
        // WASM not available, use RPC calls
        return {
            findViablePlays: function (trump_1, tractorRequirements_1, cards_1) {
                var args_1 = [];
                for (var _i = 3; _i < arguments.length; _i++) {
                    args_1[_i - 3] = arguments[_i];
                }
                return __awaiter(void 0, __spreadArray([trump_1, tractorRequirements_1, cards_1], args_1, true), void 0, function (trump, tractorRequirements, cards, allGroupings) {
                    var response;
                    if (allGroupings === void 0) { allGroupings = false; }
                    return __generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, callRpc({
                                    type: "FindViablePlays",
                                    trump: trump,
                                    tractor_requirements: tractorRequirements,
                                    cards: cards,
                                    all_groupings: allGroupings,
                                })];
                            case 1:
                                response = _a.sent();
                                return [2 /*return*/, response.results];
                        }
                    });
                });
            },
            findValidBids: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                var response;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, callRpc(__assign({ type: "FindValidBids" }, req))];
                        case 1:
                            response = _a.sent();
                            return [2 /*return*/, response.results];
                    }
                });
            }); },
            sortAndGroupCards: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                var response;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, callRpc(__assign({ type: "SortAndGroupCards" }, req))];
                        case 1:
                            response = _a.sent();
                            return [2 /*return*/, response.results];
                    }
                });
            }); },
            decomposeTrickFormat: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                var response;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, callRpc(__assign({ type: "DecomposeTrickFormat" }, req))];
                        case 1:
                            response = _a.sent();
                            return [2 /*return*/, response.results];
                    }
                });
            }); },
            canPlayCards: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                var response;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, callRpc(__assign({ type: "CanPlayCards" }, req))];
                        case 1:
                            response = _a.sent();
                            return [2 /*return*/, response.playable];
                    }
                });
            }); },
            explainScoring: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, callRpc(__assign({ type: "ExplainScoring" }, req))];
                        case 1: return [2 /*return*/, _a.sent()];
                    }
                });
            }); },
            nextThresholdReachable: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                var response;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, callRpc(__assign({ type: "NextThresholdReachable" }, req))];
                        case 1:
                            response = _a.sent();
                            return [2 /*return*/, response.reachable];
                    }
                });
            }); },
            computeScore: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, callRpc(__assign({ type: "ComputeScore" }, req))];
                        case 1: return [2 /*return*/, _a.sent()];
                    }
                });
            }); },
            computeDeckLen: function (decks) { return __awaiter(void 0, void 0, void 0, function () {
                var response;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, callRpc({
                                type: "ComputeDeckLen",
                                decks: decks,
                            })];
                        case 1:
                            response = _a.sent();
                            return [2 /*return*/, response.length];
                    }
                });
            }); },
            batchGetCardInfo: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                var response;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, callRpc(__assign({ type: "BatchGetCardInfo" }, req))];
                        case 1:
                            response = _a.sent();
                            return [2 /*return*/, response];
                    }
                });
            }); },
            ddzPlays: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, callRpc(__assign({ type: "DdzPlays" }, req))];
                        case 1: return [2 /*return*/, _a.sent()];
                    }
                });
            }); },
            suggestPlay: function (req) { return __awaiter(void 0, void 0, void 0, function () {
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, callRpc(__assign({ type: "SuggestPlay" }, req))];
                        case 1: return [2 /*return*/, _a.sent()];
                    }
                });
            }); },
        };
    }
};
var EngineContext = react__WEBPACK_IMPORTED_MODULE_0__.createContext(null);
var WasmOrRpcProvider = function (props) {
    var useWasm = (0,_detectWasm__WEBPACK_IMPORTED_MODULE_4__/* .isWasmAvailable */ .u)();
    var _a = react__WEBPACK_IMPORTED_MODULE_0__.useState(null), wasmModule = _a[0], setWasmModule = _a[1];
    var _b = react__WEBPACK_IMPORTED_MODULE_0__.useState(useWasm), isLoading = _b[0], setIsLoading = _b[1];
    // Load WASM module dynamically if available
    react__WEBPACK_IMPORTED_MODULE_0__.useEffect(function () {
        if (useWasm) {
            // Load WASM module dynamically
            __webpack_require__.e(/* import() */ 411).then(__webpack_require__.bind(__webpack_require__, 3411))
                .then(function (module) {
                setWasmModule(module);
                // Set module on window for debugging
                window.shengji = module;
                // WASM module loaded successfully
                setIsLoading(false);
            })
                .catch(function (error) {
                console.error("Failed to load WASM module:", error);
                setIsLoading(false);
            });
        }
        else {
            // Using server-side RPC fallback (no-WASM mode)
            setIsLoading(false);
        }
    }, [useWasm]);
    var engineFuncs = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(function () { return createAsyncFunctions(useWasm, wasmModule); }, [useWasm, wasmModule]);
    // Only provide decodeWireFormat in the synchronous context
    var syncContextValue = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(function () { return ({
        decodeWireFormat: function (req) {
            if (useWasm && wasmModule) {
                return JSON.parse(wasmModule.zstd_decompress(req));
            }
            else {
                // When WASM is not available, messages should already be decompressed
                // by the server, so we can just parse them directly
                var text = new TextDecoder().decode(req);
                return JSON.parse(text);
            }
        },
    }); }, [useWasm, wasmModule]);
    var engineContextValue = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(function () { return (__assign(__assign({}, engineFuncs), { decodeWireFormat: syncContextValue.decodeWireFormat, isUsingWasm: useWasm && wasmModule !== null })); }, [engineFuncs, syncContextValue, useWasm, wasmModule]);
    // Track if initial prefill is complete
    var _c = react__WEBPACK_IMPORTED_MODULE_0__.useState(false), isPrefillComplete = _c[0], setIsPrefillComplete = _c[1];
    // Eagerly prefill cache for common trump configurations when engine is ready
    react__WEBPACK_IMPORTED_MODULE_0__.useEffect(function () {
        if (!isLoading && engineContextValue && !isPrefillComplete) {
            // Engine ready, eagerly prefill card cache for common trumps
            // Create an array of prefill promises
            var prefillPromises = [];
            // Prefill for NoTrump (used in JoinRoom for the joker cards display)
            var noTrumpBasic = { NoTrump: {} };
            prefillPromises.push((0,_util_cachePrefill__WEBPACK_IMPORTED_MODULE_3__/* .prefillCardInfoCache */ .j9)(engineContextValue, noTrumpBasic)
                .then(function () {
                /* Prefilled cache for NoTrump (no rank) */
            })
                .catch(function (error) {
                return console.error("Failed to prefill NoTrump cache:", error);
            }));
            // Also prefill for NoTrump with rank 2 (most common starting rank)
            var noTrump2 = { NoTrump: { number: "2" } };
            prefillPromises.push((0,_util_cachePrefill__WEBPACK_IMPORTED_MODULE_3__/* .prefillCardInfoCache */ .j9)(engineContextValue, noTrump2)
                .then(function () {
                /* Prefilled cache for NoTrump rank 2 */
            })
                .catch(function (error) {
                return console.error("Failed to prefill NoTrump rank 2 cache:", error);
            }));
            // Wait for all prefills to complete before marking as done
            Promise.all(prefillPromises).then(function () {
                setIsPrefillComplete(true);
                // All initial prefills complete
            });
        }
    }, [isLoading, engineContextValue, isPrefillComplete]);
    // Show loading indicator while WASM is being loaded or initial cache is being prefilled
    if (isLoading) {
        return react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, "Loading game engine...");
    }
    // Optionally wait for prefill to complete before rendering children
    // This prevents the initial cards from making individual requests
    if (!isPrefillComplete) {
        return react__WEBPACK_IMPORTED_MODULE_0__.createElement("div", null, "Initializing game data...");
    }
    return (react__WEBPACK_IMPORTED_MODULE_0__.createElement(EngineContext.Provider, { value: engineContextValue },
        react__WEBPACK_IMPORTED_MODULE_0__.createElement(_WasmContext__WEBPACK_IMPORTED_MODULE_2__/* ["default"] */ .A.Provider, { value: syncContextValue }, props.children)));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (WasmOrRpcProvider);


/***/ }),

/***/ 2895:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   L9: () => (/* binding */ explainScoringCache),
/* harmony export */   O3: () => (/* binding */ getExplainScoringKey),
/* harmony export */   PU: () => (/* binding */ cardInfoCache),
/* harmony export */   bM: () => (/* binding */ prefillExplainScoringCache),
/* harmony export */   i7: () => (/* binding */ getPrefillPromise),
/* harmony export */   j9: () => (/* binding */ prefillCardInfoCache),
/* harmony export */   us: () => (/* binding */ getTrumpKey)
/* harmony export */ });
/* unused harmony exports isPrefillInProgress, markPrefillStarted */
/* harmony import */ var _preloadedCards__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7236);
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};

// Cache for card info to avoid repeated async calls
var cardInfoCache = {};
// Cache for explainScoring results
var explainScoringCache = {};
// Track which trumps are currently being prefilled to avoid duplicate requests
var prefillInProgressMap = {};
function isPrefillInProgress(trump) {
    var trumpKey = getTrumpKey(trump);
    return (prefillInProgressMap[trumpKey] !== undefined &&
        prefillInProgressMap[trumpKey] !== null);
}
function markPrefillStarted(trump, promise) {
    var trumpKey = getTrumpKey(trump);
    prefillInProgressMap[trumpKey] = promise;
}
function markPrefillCompleted(trump) {
    var trumpKey = getTrumpKey(trump);
    delete prefillInProgressMap[trumpKey];
}
function getPrefillPromise(trump) {
    var trumpKey = getTrumpKey(trump);
    return prefillInProgressMap[trumpKey] || null;
}
// Helper to create a stable cache key from trump
var getTrumpKey = function (trump) {
    if ("Standard" in trump) {
        return "std_".concat(trump.Standard.suit, "_").concat(trump.Standard.number);
    }
    else if ("NoTrump" in trump) {
        return "nt_".concat(trump.NoTrump.number || "none");
    }
    return "unknown";
};
// Prefill card info cache for all cards with a given trump using batch API
var prefillCardInfoCache = function (engine, trump) { return __awaiter(void 0, void 0, void 0, function () {
    var trumpKey, existingPromise, prefillPromise;
    return __generator(this, function (_a) {
        trumpKey = getTrumpKey(trump);
        existingPromise = getPrefillPromise(trump);
        if (existingPromise) {
            // Prefill already in progress for this trump, return existing promise
            return [2 /*return*/, existingPromise];
        }
        prefillPromise = (function () { return __awaiter(void 0, void 0, void 0, function () {
            var requestsToMake, _i, preloadedCards_1, cardInfo, cacheKey, unknownCacheKey, batchResponse, error_1, _loop_1, _a, requestsToMake_1, _b, card, cacheKey;
            return __generator(this, function (_c) {
                switch (_c.label) {
                    case 0:
                        requestsToMake = [];
                        // Get all unique card values from preloadedCards
                        for (_i = 0, preloadedCards_1 = _preloadedCards__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A; _i < preloadedCards_1.length; _i++) {
                            cardInfo = preloadedCards_1[_i];
                            cacheKey = "".concat(cardInfo.value, "_").concat(trumpKey);
                            // Skip if already cached
                            if (cacheKey in cardInfoCache) {
                                continue;
                            }
                            requestsToMake.push({ card: cardInfo.value, cacheKey: cacheKey });
                        }
                        unknownCacheKey = "\uD83C\uDCA0_".concat(trumpKey);
                        if (!(unknownCacheKey in cardInfoCache)) {
                            requestsToMake.push({ card: "🂠", cacheKey: unknownCacheKey });
                        }
                        // If nothing to fetch, return early
                        if (requestsToMake.length === 0) {
                            // Card info cache already filled for this trump
                            return [2 /*return*/];
                        }
                        _c.label = 1;
                    case 1:
                        _c.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, engine.batchGetCardInfo({
                                requests: requestsToMake.map(function (r) { return ({
                                    card: r.card,
                                    trump: trump,
                                }); }),
                            })];
                    case 2:
                        batchResponse = _c.sent();
                        // Process batch response
                        // Validate response structure
                        if (!batchResponse ||
                            !batchResponse.results ||
                            !Array.isArray(batchResponse.results)) {
                            throw new Error("Invalid batch response structure: ".concat(JSON.stringify(batchResponse)));
                        }
                        if (batchResponse.results.length !== requestsToMake.length) {
                            console.warn("Response length mismatch: expected ".concat(requestsToMake.length, ", got ").concat(batchResponse.results.length));
                        }
                        // Store results in cache
                        batchResponse.results.forEach(function (info, index) {
                            if (index >= requestsToMake.length) {
                                console.warn("Skipping extra response at index ".concat(index));
                                return;
                            }
                            var cacheKey = requestsToMake[index].cacheKey;
                            cardInfoCache[cacheKey] = info;
                        });
                        return [3 /*break*/, 4];
                    case 3:
                        error_1 = _c.sent();
                        console.error("❌ Error batch fetching card info:", error_1);
                        console.error("Error details:", error_1 instanceof Error ? error_1.stack : error_1);
                        _loop_1 = function (card, cacheKey) {
                            var cardData = _preloadedCards__WEBPACK_IMPORTED_MODULE_0__/* ["default"] */ .A.find(function (c) { return c.value === card; });
                            cardInfoCache[cacheKey] = {
                                suit: null,
                                effective_suit: "Unknown",
                                value: card,
                                display_value: (cardData === null || cardData === void 0 ? void 0 : cardData.display_value) || card,
                                typ: (cardData === null || cardData === void 0 ? void 0 : cardData.typ) || "unknown",
                                number: (cardData === null || cardData === void 0 ? void 0 : cardData.number) || null,
                                points: (cardData === null || cardData === void 0 ? void 0 : cardData.points) || 0,
                            };
                        };
                        // Fallback to individual requests or static data
                        for (_a = 0, requestsToMake_1 = requestsToMake; _a < requestsToMake_1.length; _a++) {
                            _b = requestsToMake_1[_a], card = _b.card, cacheKey = _b.cacheKey;
                            _loop_1(card, cacheKey);
                        }
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        }); })();
        // Store the promise and set up cleanup
        markPrefillStarted(trump, prefillPromise);
        // Clear the in-progress flag when done
        prefillPromise.finally(function () {
            markPrefillCompleted(trump);
        });
        return [2 /*return*/, prefillPromise];
    });
}); };
// Create a cache key for explainScoring requests
var getExplainScoringKey = function (params, smallerLandlordTeamSize, decks) {
    // Create a stable key based on the request parameters
    return JSON.stringify({
        params: params,
        smallerLandlordTeamSize: smallerLandlordTeamSize,
        deckCount: decks.length,
        // We assume deck configuration is the same for a given count
    });
};
// Prefill explainScoring cache
var prefillExplainScoringCache = function (engine, params, decks) { return __awaiter(void 0, void 0, void 0, function () {
    var promises, _loop_2, _i, _a, smallerTeamSize;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                promises = [];
                _loop_2 = function (smallerTeamSize) {
                    var cacheKey = getExplainScoringKey(params, smallerTeamSize, decks);
                    if (cacheKey in explainScoringCache) {
                        return "continue";
                    }
                    var promise = engine
                        .explainScoring({
                        params: params,
                        smaller_landlord_team_size: smallerTeamSize,
                        decks: decks,
                    })
                        .then(function (result) {
                        explainScoringCache[cacheKey] = result;
                    })
                        .catch(function (error) {
                        console.error("Error prefilling explainScoring cache:", error);
                        // Fallback to empty result
                        explainScoringCache[cacheKey] = {
                            results: [],
                            step_size: 10,
                            total_points: 100,
                        };
                    });
                    promises.push(promise);
                };
                // Prefill both regular and bonus scoring
                for (_i = 0, _a = [false, true]; _i < _a.length; _i++) {
                    smallerTeamSize = _a[_i];
                    _loop_2(smallerTeamSize);
                }
                return [4 /*yield*/, Promise.all(promises)];
            case 1:
                _b.sent();
                return [2 /*return*/];
        }
    });
}); };


/***/ }),

/***/ 3701:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* unused harmony export WasmContext */
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6540);

var WasmContext = react__WEBPACK_IMPORTED_MODULE_0__.createContext({
    decodeWireFormat: function (_) {
        throw new Error("cannot decode wire format");
    },
});
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (WasmContext);


/***/ }),

/***/ 3904:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   P: () => (/* binding */ TimerContext)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6540);
// Provides a WebWorker-based timer implementation which doesn't get
// wakeup-limited by the browser when the tab is running in the background.
//
// Relies on timer-worker.js to service the underlying timing requests.

var TimerContext = react__WEBPACK_IMPORTED_MODULE_0__.createContext({
    setTimeout: function (_fn, _delay) { return 0; },
    clearTimeout: function (_id) { },
    setInterval: function (_fn, _interval) { return 0; },
    clearInterval: function (_id) { },
});
var _TimerProvider = function (props) {
    var _a = react__WEBPACK_IMPORTED_MODULE_0__.useState(null), worker = _a[0], setWorker = _a[1];
    var timeoutId = react__WEBPACK_IMPORTED_MODULE_0__.useRef(0);
    var callbacks = react__WEBPACK_IMPORTED_MODULE_0__.useRef(new Map());
    react__WEBPACK_IMPORTED_MODULE_0__.useEffect(function () {
        var timerWorker = new Worker("timer-worker.js");
        timerWorker.addEventListener("message", function (evt) {
            var data = evt.data;
            var id = data.id;
            if (callbacks.current.has(id)) {
                var cb = callbacks.current.get(id);
                if (cb) {
                    cb();
                }
            }
            if (data.variant === "timeout") {
                callbacks.current.delete(id);
            }
        });
        setWorker(timerWorker);
        return function () {
            timerWorker.terminate();
        };
    }, []);
    var setTimeout = function (fn, delay) {
        timeoutId.current += 1;
        delay = delay === undefined ? 0 : delay;
        var id = timeoutId.current;
        callbacks.current.set(id, fn);
        if (worker !== null) {
            worker.postMessage({ command: "setTimeout", id: id, timeout: delay });
        }
        return id;
    };
    var clearTimeout = function (id) {
        if (worker) {
            worker.postMessage({ command: "clearTimeout", id: id });
        }
        callbacks.current.delete(id);
    };
    var setInterval = function (fn, interval) {
        timeoutId.current += 1;
        interval = interval === undefined ? 0 : interval;
        var id = timeoutId.current;
        callbacks.current.set(id, fn);
        if (worker !== null) {
            worker.postMessage({ command: "setInterval", id: id, interval: interval });
        }
        return id;
    };
    var clearInterval = function (id) {
        if (worker !== null) {
            worker.postMessage({ command: "clearInterval", id: id });
        }
        callbacks.current.delete(id);
    };
    return (react__WEBPACK_IMPORTED_MODULE_0__.createElement(TimerContext.Provider, { value: { setTimeout: setTimeout, clearTimeout: clearTimeout, setInterval: setInterval, clearInterval: clearInterval } }, props.children));
};
var TimerProvider = function (props) { return react__WEBPACK_IMPORTED_MODULE_0__.createElement(_TimerProvider, null, props.children); };
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (TimerProvider);


/***/ }),

/***/ 4300:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Ab: () => (/* binding */ googleSignIn),
/* harmony export */   CW: () => (/* binding */ formatDelta),
/* harmony export */   Ie: () => (/* binding */ logoutAll),
/* harmony export */   RM: () => (/* binding */ fetchPerRoundLeaderboard),
/* harmony export */   UC: () => (/* binding */ ladderName),
/* harmony export */   WG: () => (/* binding */ setToken),
/* harmony export */   Xq: () => (/* binding */ formatRating),
/* harmony export */   Yq: () => (/* binding */ formatDate),
/* harmony export */   eH: () => (/* binding */ isNeedsUsername),
/* harmony export */   eO: () => (/* binding */ fetchProfile),
/* harmony export */   gJ: () => (/* binding */ errorMessage),
/* harmony export */   gf: () => (/* binding */ getToken),
/* harmony export */   hD: () => (/* binding */ ApiError),
/* harmony export */   il: () => (/* binding */ TOKEN_KEY),
/* harmony export */   k6: () => (/* binding */ formatRatingWithRecord),
/* harmony export */   kK: () => (/* binding */ fetchLeaderboard),
/* harmony export */   me: () => (/* binding */ me),
/* harmony export */   nz: () => (/* binding */ apiHost),
/* harmony export */   pE: () => (/* binding */ devLogin),
/* harmony export */   po: () => (/* binding */ formatWinLossDraw),
/* harmony export */   ri: () => (/* binding */ logout),
/* harmony export */   rk: () => (/* binding */ fetchAuthConfig),
/* harmony export */   us: () => (/* binding */ fetchMatches),
/* harmony export */   vJ: () => (/* binding */ googleComplete),
/* harmony export */   wE: () => (/* binding */ deviceId),
/* harmony export */   y0: () => (/* binding */ apiUrl),
/* harmony export */   yq: () => (/* binding */ wsUrl)
/* harmony export */ });
/* unused harmony exports NOT_SIGNED_IN, isNotSignedIn, apiFetch, formatRecord */
// Backend location and authenticated fetch helpers.
//
// The static (GitHub Pages) build reads the backend origin from
// `window._API_HOST`, set by `runtime.js`. An empty string / null means
// "same origin as this page" (the backend serving the frontend itself).
var __extends = (undefined && undefined.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
function isNeedsUsername(r) {
    return r.needs_username === true;
}
/// `GET /api/matches` (public).
function fetchMatches(query) {
    var params = new URLSearchParams();
    for (var _i = 0, _a = Object.entries(query); _i < _a.length; _i++) {
        var _b = _a[_i], key = _b[0], value = _b[1];
        if (value !== undefined && value !== "") {
            params.set(key, String(value));
        }
    }
    var qs = params.toString();
    return apiFetch("/api/matches".concat(qs ? "?" + qs : ""), {
        auth: false,
    });
}
/// localStorage key of the session token. Exported so AuthBootstrap can
/// watch for it changing in another tab (the `storage` event).
var TOKEN_KEY = "auth_token";
var DEVICE_KEY = "device_id";
/// The documented body of a 401 from an authenticated endpoint whose token
/// is missing, unknown or expired.
var NOT_SIGNED_IN = "not signed in";
/// Origin of the backend, without a trailing slash. "" = same origin.
function apiHost() {
    var host = window._API_HOST;
    if (typeof host === "string" && host.length > 0) {
        return host.replace(/\/+$/, "");
    }
    return "";
}
/// Absolute URL for a backend path such as "/api/auth/me" or
/// "public_games.json". Relative paths are resolved against the page's
/// directory when the API is same-origin (the app lives under /shengji/).
function apiUrl(path) {
    var host = apiHost();
    if (host !== "") {
        return host + (path.startsWith("/") ? path : "/" + path);
    }
    if (path.startsWith("/")) {
        var dir = location.pathname.endsWith("/")
            ? location.pathname
            : location.pathname.replace(/[^/]*$/, "");
        return dir.replace(/\/$/, "") + path;
    }
    return path;
}
/// WebSocket URL for the game endpoint.
function wsUrl() {
    var host = apiHost();
    if (host !== "") {
        return (host.replace(/^https:\/\//, "wss://").replace(/^http:\/\//, "ws://") +
            "/api");
    }
    return ((location.protocol === "https:" ? "wss://" : "ws://") +
        location.host +
        location.pathname +
        (location.pathname.endsWith("/") ? "api" : "/api"));
}
function getToken() {
    try {
        return window.localStorage.getItem(TOKEN_KEY);
    }
    catch (_a) {
        return null;
    }
}
function setToken(token) {
    try {
        if (token === null) {
            window.localStorage.removeItem(TOKEN_KEY);
        }
        else {
            window.localStorage.setItem(TOKEN_KEY, token);
        }
    }
    catch (_a) {
        // ignore (private mode etc.)
    }
}
/// A random per-browser identifier, sent on login and room join as a cheap
/// "same device" signal for alt detection. Not a secret.
function deviceId() {
    try {
        var id = window.localStorage.getItem(DEVICE_KEY);
        if (id === null || id.length === 0) {
            var arr = new Uint8Array(16);
            window.crypto.getRandomValues(arr);
            id = Array.from(arr, function (d) { return ("0" + d.toString(16)).slice(-2); }).join("");
            window.localStorage.setItem(DEVICE_KEY, id);
        }
        return id;
    }
    catch (_a) {
        return "";
    }
}
var ApiError = /** @class */ (function (_super) {
    __extends(ApiError, _super);
    function ApiError(status, message) {
        var _this = _super.call(this, message) || this;
        _this.status = status;
        // TS targets ES5: restore the prototype chain so `instanceof` works.
        Object.setPrototypeOf(_this, ApiError.prototype);
        return _this;
    }
    return ApiError;
}(Error));

/// True when `e` is the server telling us our session token is no longer
/// valid (as opposed to, say, a wrong password on the login form).
function isNotSignedIn(e) {
    return (e instanceof ApiError && e.status === 401 && e.message === NOT_SIGNED_IN);
}
/// Human-readable error text for anything thrown by `apiFetch`.
function errorMessage(e) {
    if (e instanceof ApiError) {
        return e.message;
    }
    if (e instanceof Error) {
        return e.message.length > 0 ? e.message : "request failed";
    }
    return "request failed";
}
/// fetch() against the backend. Adds the bearer token when signed in, sends
/// JSON bodies, parses JSON responses, and throws ApiError with the
/// server's `error` message on non-2xx. Never sends cookies.
///
/// `init.token` sends that session token instead of the stored one (the
/// in-memory session of a tab whose stored token was replaced or removed
/// by another tab); by default the stored token is used.
///
/// A 401 whose body is the documented "not signed in" clears the stored
/// token if it is the one that was sent (the session is dead either way);
/// the caller is responsible for clearing `AppState.auth`.
function apiFetch(path_1) {
    return __awaiter(this, arguments, void 0, function (path, init) {
        var headers, body, token, sendAuth, response, text, parsed, unparsable, message;
        var _a;
        if (init === void 0) { init = {}; }
        return __generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    headers = {};
                    if (init.body !== undefined) {
                        headers["Content-Type"] = "application/json";
                        body = JSON.stringify(init.body);
                    }
                    token = init.token !== undefined && init.token !== null ? init.token : getToken();
                    sendAuth = init.auth !== false && token !== null;
                    if (sendAuth) {
                        headers["Authorization"] = "Bearer " + token;
                    }
                    return [4 /*yield*/, fetch(apiUrl(path), {
                            method: (_a = init.method) !== null && _a !== void 0 ? _a : (init.body !== undefined ? "POST" : "GET"),
                            headers: headers,
                            body: body,
                            credentials: "omit",
                            // Revalidate: a stale non-JSON answer (e.g. the page served for an API
                            // path before the backend knew it) must not be reused.
                            cache: "no-cache",
                        })];
                case 1:
                    response = _b.sent();
                    return [4 /*yield*/, response.text()];
                case 2:
                    text = _b.sent();
                    parsed = null;
                    unparsable = false;
                    if (text.length > 0) {
                        try {
                            parsed = JSON.parse(text);
                        }
                        catch (_c) {
                            parsed = null;
                            unparsable = true;
                        }
                    }
                    if (!response.ok) {
                        message = parsed !== null && typeof parsed.error === "string"
                            ? parsed.error
                            : "request failed (".concat(response.status, ")");
                        if (sendAuth &&
                            response.status === 401 &&
                            message === NOT_SIGNED_IN &&
                            getToken() === token) {
                            setToken(null);
                        }
                        throw new ApiError(response.status, message);
                    }
                    if (unparsable) {
                        throw new ApiError(response.status, "unexpected response from the server");
                    }
                    return [2 /*return*/, parsed];
            }
        });
    });
}
// --- typed wrappers for the endpoints in DESIGN.md ("HTTP API") ---------
var authConfigPromise = null;
/// `GET /api/auth/config`, fetched once per page load and shared.
function fetchAuthConfig() {
    if (authConfigPromise === null) {
        authConfigPromise = apiFetch("/api/auth/config", {
            auth: false,
        }).catch(function (e) {
            // Let a later caller retry (e.g. the backend was still starting).
            authConfigPromise = null;
            throw e;
        });
    }
    return authConfigPromise;
}
function googleSignIn(credential) {
    return apiFetch("/api/auth/google", {
        auth: false,
        body: { credential: credential, device_id: deviceId() },
    });
}
function googleComplete(pending, username) {
    return apiFetch("/api/auth/google/complete", {
        auth: false,
        body: { pending: pending, username: username, device_id: deviceId() },
    });
}
/// `POST /api/auth/dev_login`. Only reachable when the server sets
/// `DEV_LOGIN=1` (local development); a 404 means it is off.
function devLogin(username) {
    return apiFetch("/api/auth/dev_login", {
        auth: false,
        body: { username: username, device_id: deviceId() },
    });
}
function me() {
    return apiFetch("/api/auth/me");
}
/// Revoke the session. Pass the in-memory session token (`AppState.auth
/// .token`) so that signing out still reaches the server after another
/// tab has removed or replaced the stored token; without it the stored
/// token is used.
function logout(token) {
    return apiFetch("/api/auth/logout", { method: "POST", token: token });
}
function logoutAll(token) {
    return apiFetch("/api/auth/logout_all", { method: "POST", token: token });
}
function fetchLeaderboard(mode, limit) {
    if (limit === void 0) { limit = 50; }
    return apiFetch("/api/leaderboard?mode=".concat(encodeURIComponent(mode), "&limit=").concat(limit), { auth: false });
}
/// `GET /api/leaderboard/per_round` (public): best average per round, over
/// every finished round of that game (rated or not).
function fetchPerRoundLeaderboard(game, limit) {
    if (limit === void 0) { limit = 50; }
    return apiFetch("/api/leaderboard/per_round?game=".concat(encodeURIComponent(game), "&limit=").concat(limit), { auth: false });
}
/// `GET /api/users/:username` (public). A 404 means there is no such
/// account.
function fetchProfile(username) {
    return apiFetch("/api/users/".concat(encodeURIComponent(username)), {
        auth: false,
    });
}
/// `1512`. Ratings are plain integers: no rating deviation, no provisional
/// period.
function formatRating(r) {
    if (r === null || r === undefined) {
        return "—";
    }
    return "".concat(r.rating);
}
/// `2–1` (wins–losses), or `2–1–1` when there are draws.
function formatRecord(r) {
    if (r === null || r === undefined) {
        return "—";
    }
    var record = "".concat(r.wins, "\u2013").concat(r.losses);
    return r.draws > 0 ? "".concat(record, "\u2013").concat(r.draws) : record;
}
/// `2–1–0` (wins–losses–draws), for a table column of its own.
function formatWinLossDraw(r) {
    if (r === null || r === undefined) {
        return "—";
    }
    return "".concat(r.wins, "\u2013").concat(r.losses, "\u2013").concat(r.draws);
}
/// `1512 (3 matches, 2–1)`, or `1500 (no matches yet)`.
function formatRatingWithRecord(r) {
    if (r === null || r === undefined) {
        return "—";
    }
    if (r.matches === 0) {
        return "".concat(r.rating, " (no matches yet)");
    }
    var matches = r.matches === 1 ? "1 match" : "".concat(r.matches, " matches");
    return "".concat(r.rating, " (").concat(matches, ", ").concat(formatRecord(r), ")");
}
/// `+180` / `−180` (a real minus sign), for a rating change.
/// The ladder a rating mode names, e.g. "team ladder".
function ladderName(mode) {
    switch (mode) {
        case "1v1":
            return "1v1 ladder";
        case "ddz":
            return "Fight the Landlord ladder";
        default:
            return "team ladder";
    }
}
function formatDelta(delta) {
    return delta < 0 ? "\u2212".concat(Math.abs(delta)) : "+".concat(delta);
}
/// A unix-seconds timestamp as a local date, e.g. "18 Sep 2026".
function formatDate(unixSeconds) {
    var date = new Date(unixSeconds * 1000);
    if (isNaN(date.getTime())) {
        return "unknown";
    }
    return date.toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}


/***/ }),

/***/ 6649:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   u: () => (/* binding */ isWasmAvailable)
/* harmony export */ });
function isWasmAvailable() {
    // Check for URL parameter to force no-WASM mode
    var urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("no-wasm") === "true") {
        console.log("No-WASM mode enabled via URL parameter");
        return false;
    }
    try {
        if (typeof WebAssembly === "object" &&
            typeof WebAssembly.instantiate === "function") {
            var module_1 = new WebAssembly.Module(Uint8Array.of(0x0, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00));
            if (module_1 instanceof WebAssembly.Module) {
                return new WebAssembly.Instance(module_1) instanceof WebAssembly.Instance;
            }
        }
    }
    catch (e) {
        console.warn("WebAssembly not available:", e);
    }
    return false;
}


/***/ }),

/***/ 7236:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  A: () => (/* binding */ preloadedCards)
});

;// ./src/generated/cards.json
const cards_namespaceObject = /*#__PURE__*/JSON.parse('{"k":[{"value":"🃁","display_value":"🃁","typ":"♢","number":"A","points":0},{"value":"🃎","display_value":"🃎","typ":"♢","number":"K","points":10},{"value":"🃍","display_value":"🃍","typ":"♢","number":"Q","points":0},{"value":"🃋","display_value":"🃋","typ":"♢","number":"J","points":0},{"value":"🃊","display_value":"🃊","typ":"♢","number":"10","points":10},{"value":"🃉","display_value":"🃉","typ":"♢","number":"9","points":0},{"value":"🃈","display_value":"🃈","typ":"♢","number":"8","points":0},{"value":"🃇","display_value":"🃇","typ":"♢","number":"7","points":0},{"value":"🃆","display_value":"🃆","typ":"♢","number":"6","points":0},{"value":"🃅","display_value":"🃅","typ":"♢","number":"5","points":5},{"value":"🃄","display_value":"🃄","typ":"♢","number":"4","points":0},{"value":"🃃","display_value":"🃃","typ":"♢","number":"3","points":0},{"value":"🃂","display_value":"🃂","typ":"♢","number":"2","points":0},{"value":"🃑","display_value":"🃑","typ":"♧","number":"A","points":0},{"value":"🃞","display_value":"🃞","typ":"♧","number":"K","points":10},{"value":"🃝","display_value":"🃝","typ":"♧","number":"Q","points":0},{"value":"🃛","display_value":"🃛","typ":"♧","number":"J","points":0},{"value":"🃚","display_value":"🃚","typ":"♧","number":"10","points":10},{"value":"🃙","display_value":"🃙","typ":"♧","number":"9","points":0},{"value":"🃘","display_value":"🃘","typ":"♧","number":"8","points":0},{"value":"🃗","display_value":"🃗","typ":"♧","number":"7","points":0},{"value":"🃖","display_value":"🃖","typ":"♧","number":"6","points":0},{"value":"🃕","display_value":"🃕","typ":"♧","number":"5","points":5},{"value":"🃔","display_value":"🃔","typ":"♧","number":"4","points":0},{"value":"🃓","display_value":"🃓","typ":"♧","number":"3","points":0},{"value":"🃒","display_value":"🃒","typ":"♧","number":"2","points":0},{"value":"🂱","display_value":"🂱","typ":"♡","number":"A","points":0},{"value":"🂾","display_value":"🂾","typ":"♡","number":"K","points":10},{"value":"🂽","display_value":"🂽","typ":"♡","number":"Q","points":0},{"value":"🂻","display_value":"🂻","typ":"♡","number":"J","points":0},{"value":"🂺","display_value":"🂺","typ":"♡","number":"10","points":10},{"value":"🂹","display_value":"🂹","typ":"♡","number":"9","points":0},{"value":"🂸","display_value":"🂸","typ":"♡","number":"8","points":0},{"value":"🂷","display_value":"🂷","typ":"♡","number":"7","points":0},{"value":"🂶","display_value":"🂶","typ":"♡","number":"6","points":0},{"value":"🂵","display_value":"🂵","typ":"♡","number":"5","points":5},{"value":"🂴","display_value":"🂴","typ":"♡","number":"4","points":0},{"value":"🂳","display_value":"🂳","typ":"♡","number":"3","points":0},{"value":"🂲","display_value":"🂲","typ":"♡","number":"2","points":0},{"value":"🂡","display_value":"🂡","typ":"♤","number":"A","points":0},{"value":"🂮","display_value":"🂮","typ":"♤","number":"K","points":10},{"value":"🂭","display_value":"🂭","typ":"♤","number":"Q","points":0},{"value":"🂫","display_value":"🂫","typ":"♤","number":"J","points":0},{"value":"🂪","display_value":"🂪","typ":"♤","number":"10","points":10},{"value":"🂩","display_value":"🂩","typ":"♤","number":"9","points":0},{"value":"🂨","display_value":"🂨","typ":"♤","number":"8","points":0},{"value":"🂧","display_value":"🂧","typ":"♤","number":"7","points":0},{"value":"🂦","display_value":"🂦","typ":"♤","number":"6","points":0},{"value":"🂥","display_value":"🂥","typ":"♤","number":"5","points":5},{"value":"🂤","display_value":"🂤","typ":"♤","number":"4","points":0},{"value":"🂣","display_value":"🂣","typ":"♤","number":"3","points":0},{"value":"🂢","display_value":"🂢","typ":"♤","number":"2","points":0},{"value":"🃟","display_value":"🃟","typ":"🃟","number":null,"points":0},{"value":"🃏","display_value":"🃟","typ":"🃏","number":null,"points":0}]}');
;// ./src/preloadedCards.ts

/* harmony default export */ const preloadedCards = (cards_namespaceObject.k);


/***/ }),

/***/ 7909:
/***/ ((__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) => {


// EXTERNAL MODULE: ./node_modules/react-dom/client.js
var client = __webpack_require__(5338);
// EXTERNAL MODULE: ./node_modules/react/index.js
var react = __webpack_require__(6540);
// EXTERNAL MODULE: ./node_modules/react-modal/lib/index.js
var lib = __webpack_require__(312);
var lib_default = /*#__PURE__*/__webpack_require__.n(lib);
;// ./src/util/object.ts
var mapValues = function (object, mapper) {
    var result = {};
    Object.keys(object).forEach(function (k) {
        result[k] = mapper(object[k]);
    });
    return result;
};
var filter = function (object, predicate) {
    var result = {};
    Object.keys(object).forEach(function (key) {
        var value = object[key];
        if (predicate(key, value)) {
            result[key] = value;
        }
    });
    return result;
};
/* harmony default export */ const util_object = ({
    mapValues: mapValues,
    filter: filter,
});

;// ./src/State.ts

var noPersistence = function (loadDefault) {
    return {
        loadDefault: loadDefault,
        persist: function () { },
    };
};
var combineState = function (object) {
    return {
        loadDefault: function () {
            return util_object.mapValues(object, function (p) { return p.loadDefault(); });
        },
        persist: function (before, after) {
            Object.keys(after).forEach(function (k) {
                if (before[k] !== after[k]) {
                    object[k].persist(before[k], after[k]);
                }
            });
        },
    };
};

;// ./src/localStorageState.ts
var localStorageState = function (key, extractor, serializer) {
    return {
        loadDefault: function () { return extractor(window.localStorage.getItem(key)); },
        persist: function (before, after) {
            window.localStorage.setItem(key, serializer(after));
        },
    };
};
var booleanLocalStorageState = function (key, defaultValue) {
    if (defaultValue === void 0) { defaultValue = false; }
    return localStorageState(key, function (value) { return value === "on" || (value == null && defaultValue); }, function (state) { return (state ? "on" : "off"); });
};
var stringLocalStorageState = function (key, defaultValue) {
    if (defaultValue === void 0) { defaultValue = ""; }
    return localStorageState(key, function (value) { return (typeof value === "string" ? value : defaultValue); }, function (state) { return state; });
};
var numberLocalStorageState = function (key, defaultValue) {
    if (defaultValue === void 0) { defaultValue = 0; }
    return localStorageState(key, function (value) {
        return value != null && !isNaN(value) ? parseInt(value, 10) : defaultValue;
    }, function (state) { return state; });
};
var nullableNumberLocalStorageState = function (key, defaultValue) {
    if (defaultValue === void 0) { defaultValue = 0; }
    return localStorageState(key, function (value) {
        return value != null && !isNaN(value) ? parseInt(value, 10) : defaultValue;
    }, function (state) { return state; });
};
function JSONLocalStorageState(key, defaultValue) {
    return localStorageState(key, function (value) {
        try {
            var val = JSON.parse(value);
            if (val !== undefined && val !== null) {
                return val;
            }
            else {
                return defaultValue;
            }
        }
        catch (_a) {
            return defaultValue;
        }
    }, function (state) { return JSON.stringify(state); });
}

;// ./src/state/GameStatistics.ts


var gamesPlayed = numberLocalStorageState("games_played");
var gamesPlayedAsDefending = numberLocalStorageState("games_played_as_defending");
var gamesPlayedAsLandlord = numberLocalStorageState("games_played_as_landlord");
var gamesWon = numberLocalStorageState("games_won");
var gamesWonAsDefending = numberLocalStorageState("games_won_as_defending");
var gamesWonAsLandlord = numberLocalStorageState("games_won_as_landlord");
var ranksUp = numberLocalStorageState("ranks_up");
var gameStatistics = combineState({
    gamesPlayed: gamesPlayed,
    gamesPlayedAsDefending: gamesPlayedAsDefending,
    gamesPlayedAsLandlord: gamesPlayedAsLandlord,
    gamesWon: gamesWon,
    gamesWonAsDefending: gamesWonAsDefending,
    gamesWonAsLandlord: gamesWonAsLandlord,
    ranksUp: ranksUp,
});
/* harmony default export */ const GameStatistics = (gameStatistics);

;// ./src/state/Settings.ts


var fourColor = booleanLocalStorageState("four_color");
var darkMode = booleanLocalStorageState("dark_mode");
var svgCards = booleanLocalStorageState("svg_cards");
var showCardLabels = booleanLocalStorageState("show_card_labels");
var showLastTrick = booleanLocalStorageState("show_last_trick");
var beepOnTurn = booleanLocalStorageState("beep_on_turn");
var reverseCardOrder = booleanLocalStorageState("reverse_card_order");
var unsetAutoPlayWhenWinnerChanges = booleanLocalStorageState("unset_autoplay_on_winner_change");
var showTrickInPlayerOrder = booleanLocalStorageState("show_trick_in_player_order", true);
var separateCardsBySuit = booleanLocalStorageState("separate_cards_by_suit");
var disableSuitHighlights = booleanLocalStorageState("disable_suit_highlights");
var suitColorOverrides = JSONLocalStorageState("suit_color_overrides", {});
var playDrawCardSound = booleanLocalStorageState("play_draw_card_sound");
var showDebugInfo = booleanLocalStorageState("show_debug_info");
var showPlayerName = booleanLocalStorageState("show_player_name_in_title");
var hideChatBox = booleanLocalStorageState("hide_chat_box");
var chatFilter = stringLocalStorageState("chat_filter");
var chatFilterEnabled = booleanLocalStorageState("chat_filter_enabled", true);
var showBlockedNotice = booleanLocalStorageState("show_blocked_notice");
var showPointsAboveGame = booleanLocalStorageState("points_above_game");
var DEFAULT_POINT_CARD_ICON = "💰";
var pointCardIcon = stringLocalStorageState("point_card_icon", DEFAULT_POINT_CARD_ICON);
var DEFAULT_TRUMP_CARD_ICON = "👑";
var trumpCardIcon = stringLocalStorageState("trump_card_icon", DEFAULT_TRUMP_CARD_ICON);
// Default to the "fast" autodraw speed.
var DEFAULT_AUTODRAW_SPEED_MS = 50;
// "fast" used to be 10 ms; a saved 10 now means the new fast.
var autodrawSpeedMs = localStorageState("autodrawSpeedMs", function (value) {
    var ms = value != null && !isNaN(value)
        ? parseInt(value, 10)
        : DEFAULT_AUTODRAW_SPEED_MS;
    return ms < DEFAULT_AUTODRAW_SPEED_MS ? DEFAULT_AUTODRAW_SPEED_MS : ms;
}, function (state) { return state; });
var settings = combineState({
    fourColor: fourColor,
    darkMode: darkMode,
    showCardLabels: showCardLabels,
    showLastTrick: showLastTrick,
    beepOnTurn: beepOnTurn,
    reverseCardOrder: reverseCardOrder,
    unsetAutoPlayWhenWinnerChanges: unsetAutoPlayWhenWinnerChanges,
    showTrickInPlayerOrder: showTrickInPlayerOrder,
    svgCards: svgCards,
    separateCardsBySuit: separateCardsBySuit,
    disableSuitHighlights: disableSuitHighlights,
    suitColorOverrides: suitColorOverrides,
    playDrawCardSound: playDrawCardSound,
    showDebugInfo: showDebugInfo,
    showPlayerName: showPlayerName,
    hideChatBox: hideChatBox,
    chatFilter: chatFilter,
    chatFilterEnabled: chatFilterEnabled,
    showBlockedNotice: showBlockedNotice,
    showPointsAboveGame: showPointsAboveGame,
    pointCardIcon: pointCardIcon,
    trumpCardIcon: trumpCardIcon,
    autodrawSpeedMs: autodrawSpeedMs,
});
/* harmony default export */ const Settings = (settings);

;// ./src/AppStateProvider.tsx
var __assign = (undefined && undefined.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};





/// The part of the hash that names a room ("" for `#user/<name>` and for an
/// empty hash). Room codes are exactly 16 characters.
var roomNameFromHash = function (hash) {
    var trimmed = hash.startsWith("#") ? hash.slice(1) : hash;
    return trimmed.startsWith("user/") ? "" : trimmed.slice(0, 16);
};
/// Leave the current room and show the lobby (the landing page). This is a
/// full navigation to the page without its hash, so the websocket closes and
/// the server frees the seat; the stored sign-in token survives it.
var leaveRoom = function () {
    window.location.assign(window.location.pathname + window.location.search);
};
var appState = combineState({
    settings: Settings,
    gameStatistics: GameStatistics,
    connected: noPersistence(function () { return false; }),
    everConnected: noPersistence(function () { return false; }),
    roomName: noPersistence(function () { return roomNameFromHash(window.location.hash); }),
    name: stringLocalStorageState("name"),
    auth: noPersistence(function () { return null; }),
    authLoading: noPersistence(function () { return true; }),
    seats: noPersistence(function () { return null; }),
    roomRatings: noPersistence(function () { return null; }),
    lastMatchFinished: noPersistence(function () { return null; }),
    lastMatchRated: noPersistence(function () { return null; }),
    changeLogLastViewed: numberLocalStorageState("change_log_last_viewed"),
    gameState: noPersistence(function () { return null; }),
    headerMessages: noPersistence(function () { return []; }),
    errors: noPersistence(function () { return []; }),
    messages: noPersistence(function () { return []; }),
    confetti: noPersistence(function () { return null; }),
});
var AppStateContext = react.createContext({
    state: appState.loadDefault(),
    updateState: function () { },
    getState: function () { return appState.loadDefault(); },
});
var SettingsContext = react.createContext(appState.loadDefault().settings);
var AppStateConsumer = AppStateContext.Consumer;
var AppStateProvider = function (props) {
    var _a = react.useState(function () {
        return appState.loadDefault();
    }), state = _a[0], setState = _a[1];
    var latest = react.useRef(state);
    var getState = react.useCallback(function () { return latest.current; }, []);
    var updateState = react.useCallback(function (newState) {
        var before = latest.current;
        var combined = __assign(__assign({}, before), newState);
        latest.current = combined;
        appState.persist(before, combined);
        setState(combined);
    }, []);
    return (react.createElement(AppStateContext.Provider, { value: { state: state, updateState: updateState, getState: getState } },
        react.createElement(SettingsContext.Provider, { value: state.settings }, props.children)));
};
/* harmony default export */ const src_AppStateProvider = (AppStateProvider);

;// ./src/memoize.ts
var memoize = function (f) {
    var state = { called: false };
    return function () {
        if (state.called) {
            return state.result;
        }
        else {
            state = { called: true, result: f() };
            return state.result;
        }
    };
};
/* harmony default export */ const src_memoize = (memoize);

;// ./src/beep.ts

var getContext = src_memoize(function () { return new window.AudioContext(); });
var beep = function (vol, freq, duration) {
    if (window.AudioContext !== undefined) {
        var beepContext = getContext();
        // Browsers keep a context suspended until the page has been interacted
        // with; resuming is a no-op otherwise.
        void beepContext.resume();
        var v = beepContext.createOscillator();
        var u = beepContext.createGain();
        v.connect(u);
        v.frequency.value = freq;
        v.type = "square";
        u.connect(beepContext.destination);
        u.gain.value = vol * 0.01;
        v.start(beepContext.currentTime);
        v.stop(beepContext.currentTime + duration * 0.001);
    }
    else {
        alert("Your browser doesn't support the beep feature! Beep!");
    }
};
/* harmony default export */ const src_beep = (beep);

// EXTERNAL MODULE: ./src/api.ts
var api = __webpack_require__(4300);
;// ./src/websocketHandler.ts
var websocketHandler_assign = (undefined && undefined.__assign) || function () {
    websocketHandler_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return websocketHandler_assign.apply(this, arguments);
};
var __spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};


var truncate = function (length) {
    return function (array) {
        if (array.length > length) {
            return array.slice(array.length - length);
        }
        else {
            return array;
        }
    };
};
var truncateMessages = truncate(1000);
var formatMatchRated = function (mode, changes) {
    return "Match rated (".concat((0,api/* ladderName */.UC)(mode), "): ") +
        changes
            .map(function (c) { return "".concat(c.username, " ").concat(c.before, " \u2192 ").concat(c.after, " (").concat((0,api/* formatDelta */.CW)(c.delta), ")"); })
            .join(", ");
};
/// The chat line a server message stands for, or null if the chat does not
/// show it. Used for live messages and for the history sent on joining.
var chatLineOf = function (message) {
    if ("Message" in message) {
        return message.Message;
    }
    else if ("Broadcast" in message) {
        return {
            from: "GAME",
            message: message.Broadcast.message,
            data: message.Broadcast.data,
            from_game: true,
        };
    }
    else if ("System" in message) {
        return { from: "GAME", message: message.System.message, from_game: true };
    }
    else if ("ReplaySaved" in message) {
        return {
            from: "GAME",
            message: "Replay",
            from_game: true,
            replay: message.ReplaySaved.id,
        };
    }
    else if ("MatchRated" in message) {
        var u = message.MatchRated;
        return {
            from: "GAME",
            message: formatMatchRated(u.mode, u.changes),
            from_game: true,
            ratings: { match_id: u.match_id, mode: u.mode, changes: u.changes },
        };
    }
    return null;
};
var appendMessage = function (state, message) { return ({
    messages: truncateMessages(__spreadArray(__spreadArray([], state.messages, true), [message], false)),
}); };
/// `ChatHistory` arrives on joining (and on every reconnect): the room's
/// recent chat, which replaces what we have. Of our own lines only those
/// after the last one it contains are kept (live lines it doesn't have yet,
/// matched one for one, so repeated lines are not lost); older ones, from
/// before a reconnect, would otherwise land after it, out of order (the
/// trick table would then mix two rounds).
var chatHistoryHandler = function (state, message) {
    var _a;
    if (!("ChatHistory" in message)) {
        return null;
    }
    var history = message.ChatHistory.messages
        .map(chatLineOf)
        .filter(function (m) { return m !== null; });
    var unmatched = new Map();
    for (var _i = 0, history_1 = history; _i < history_1.length; _i++) {
        var m = history_1[_i];
        var key = JSON.stringify(m);
        unmatched.set(key, ((_a = unmatched.get(key)) !== null && _a !== void 0 ? _a : 0) + 1);
    }
    var lastMatched = -1;
    var matched = state.messages.map(function (m, i) {
        var _a;
        var key = JSON.stringify(m);
        var left = (_a = unmatched.get(key)) !== null && _a !== void 0 ? _a : 0;
        if (left > 0) {
            unmatched.set(key, left - 1);
            lastMatched = i;
            return true;
        }
        return false;
    });
    // Nothing in common: what we have is all older than the history (a long
    // disconnect), so none of it is kept.
    var extra = lastMatched < 0 && history.length > 0
        ? []
        : state.messages.filter(function (_, i) { return i > lastMatched && !matched[i]; });
    return { messages: truncateMessages(__spreadArray(__spreadArray([], history, true), extra, true)) };
};
/// Live chat: `Message`, `Broadcast`, `System` and `MatchRated` lines.
var chatHandler = function (state, message) {
    var line = chatLineOf(message);
    return line === null ? null : appendMessage(state, line);
};
var errorHandler = function (state, message) {
    if ("Error" in message) {
        return { errors: __spreadArray(__spreadArray([], state.errors, true), [message.Error], false) };
    }
    else {
        return null;
    }
};
var stateHandler = function (_, message) {
    if ("State" in message) {
        return { gameState: message.State.state };
    }
    else {
        return null;
    }
};
var headerMessageHandler = function (_, message) {
    if ("Header" in message) {
        return { headerMessages: message.Header.messages };
    }
    else {
        return null;
    }
};
var BEEP_MS = 2000;
var lastBeeped = performance.now() - BEEP_MS;
var beepHandler = function (message) {
    if ("Beep" in message) {
        var now = performance.now();
        // Rate-limit beeps to prevent annoyance.
        if (now - lastBeeped >= BEEP_MS) {
            // Full volume and comically long: a beep is someone asking you to
            // hurry up. One at a time, so they never overlap.
            src_beep(100, 261.63, BEEP_MS);
            lastBeeped = now;
        }
    }
};
var lastReadyChecked = performance.now();
var readyCheckHandler = function (message, send) {
    if ("ReadyCheck" in message) {
        var now = performance.now();
        // Rate-limit beeps to prevent annoyance.
        if (now - lastReadyChecked >= 1000) {
            src_beep(3, 261.63, 200);
            lastReadyChecked = now;
            if (confirm("Are you ready to start the game?")) {
                send("Ready");
            }
        }
    }
};
var gameFinishedHandler = function (state, message) {
    if ("Broadcast" in message &&
        message.Broadcast.data.variant.type === "GameFinished") {
        var result = message.Broadcast.data.variant.result;
        var updates = {};
        if (state.name in result) {
            var ownResult = result[state.name];
            var gameStatistics = state.gameStatistics;
            var newGameStatistics = websocketHandler_assign({}, gameStatistics);
            newGameStatistics.gamesPlayed++;
            if (ownResult.is_defending) {
                newGameStatistics.gamesPlayedAsDefending++;
                if (ownResult.is_landlord) {
                    newGameStatistics.gamesPlayedAsLandlord++;
                }
            }
            if (ownResult.won_game) {
                newGameStatistics.gamesWon++;
                if (ownResult.is_defending) {
                    newGameStatistics.gamesWonAsDefending++;
                    if (ownResult.is_landlord) {
                        newGameStatistics.gamesWonAsLandlord++;
                    }
                }
            }
            newGameStatistics.ranksUp += ownResult.ranks_up;
            updates.gameStatistics = newGameStatistics;
        }
        var gameWinners = Object.entries(result)
            .filter(function (r) { return r[1].confetti; })
            .map(function (r) { return r[0]; });
        if (gameWinners.length > 0) {
            var group = gameWinners
                .join(", ")
                .replace(/, ((?:.(?!, ))+)$/, " and $1");
            updates.confetti = "".concat(group, " successfully defended on the final level!");
        }
        if (updates.gameStatistics !== undefined ||
            updates.confetti !== undefined) {
            return updates;
        }
    }
    return null;
};
var joinedHandler = function (_, message) {
    if ("Joined" in message) {
        var j = message.Joined;
        return {
            name: j.username,
            seats: {
                username: j.username,
                names: j.names,
                playerIds: j.player_ids,
                playerMode: j.player_mode,
            },
        };
    }
    else {
        return null;
    }
};
var roomRatingsHandler = function (_, message) {
    if ("RoomRatings" in message) {
        return {
            roomRatings: {
                mode: message.RoomRatings.mode,
                ratings: message.RoomRatings.ratings,
            },
        };
    }
    else {
        return null;
    }
};
/// `MatchRated` arrives once, after a rated match has ended: it feeds the
/// match summary modal (it is a chat line too, see `chatLineOf`).
var matchRatedHandler = function (_, message) {
    if ("MatchRated" in message) {
        var u = message.MatchRated;
        return {
            lastMatchRated: {
                matchId: u.match_id,
                mode: u.mode,
                changes: u.changes,
            },
        };
    }
    else {
        return null;
    }
};
/// The `MatchFinished` broadcast opens the match summary modal (and any
/// `MatchRated` that follows fills in the rating changes).
var matchFinishedHandler = function (_, message) {
    if ("Broadcast" in message &&
        message.Broadcast.data.variant.type === "MatchFinished") {
        var variant = message.Broadcast.data.variant;
        return {
            lastMatchFinished: {
                matchKey: variant.match_key,
                firstToRank: variant.first_to_rank,
                standings: variant.standings,
            },
            lastMatchRated: null,
        };
    }
    else if ("Broadcast" in message &&
        message.Broadcast.data.variant.type === "DdzMatchFinished") {
        var variant = message.Broadcast.data.variant;
        return {
            lastMatchFinished: {
                matchKey: variant.match_key,
                firstToRank: "",
                standings: [],
                ddz: { rounds: variant.rounds, standings: variant.standings },
            },
            lastMatchRated: null,
        };
    }
    else {
        return null;
    }
};
var allHandlers = [
    chatHandler,
    chatHistoryHandler,
    errorHandler,
    stateHandler,
    headerMessageHandler,
    gameFinishedHandler,
    joinedHandler,
    roomRatingsHandler,
    matchRatedHandler,
    matchFinishedHandler,
];
var composedHandlers = function (state, message, send) {
    var partials = {};
    allHandlers.forEach(function (h) {
        var partial = h(state, message);
        partials = websocketHandler_assign(websocketHandler_assign({}, partials), partial);
        state = websocketHandler_assign(websocketHandler_assign({}, state), partial);
    });
    beepHandler(message);
    readyCheckHandler(message, send);
    return partials;
};
/* harmony default export */ const websocketHandler = (composedHandlers);

// EXTERNAL MODULE: ./src/TimerProvider.tsx
var TimerProvider = __webpack_require__(3904);
// EXTERNAL MODULE: ./src/WasmContext.tsx
var WasmContext = __webpack_require__(3701);
;// ./src/WebsocketProvider.tsx
var WebsocketProvider_assign = (undefined && undefined.__assign) || function () {
    WebsocketProvider_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return WebsocketProvider_assign.apply(this, arguments);
};
var WebsocketProvider_spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};







var WebsocketProvider_WebsocketContext = react.createContext({
    send: function () { },
});
var getFileReader = src_memoize(function () {
    var queue = [];
    var fr = new FileReader();
    fr.onload = function () {
        var next = queue.shift();
        if (next !== undefined) {
            next.handler(fr.result);
            if (queue.length > 0) {
                fr.readAsArrayBuffer(queue[0].blob);
            }
        }
    };
    return {
        enqueue: function (blob, handler) {
            queue.push({ blob: blob, handler: handler });
            if (queue.length > 0 &&
                (fr.readyState === FileReader.EMPTY ||
                    fr.readyState === FileReader.DONE)) {
                fr.readAsArrayBuffer(queue[0].blob);
            }
        },
    };
});
var getBlobArrayBuffer = src_memoize(function () {
    var queue = [];
    var inflight = [];
    var onload = function (arr) {
        var next = queue.shift();
        if (next !== undefined) {
            inflight.shift();
            next.handler(arr);
            if (queue.length > 0) {
                inflight.push(0);
                queue[0].blob.arrayBuffer().then(onload, function (err) { return console.log(err); });
            }
        }
    };
    return {
        enqueue: function (blob, handler) {
            queue.push({ blob: blob, handler: handler });
            if (inflight.length === 0 && queue.length > 0) {
                inflight.push(0);
                blob.arrayBuffer().then(onload, function (err) { return console.log(err); });
            }
        },
    };
});
/// Decode a binary frame from the server. Frames are normally zstd
/// compressed and go through the WASM decoder, but the no-WASM fallback
/// cannot decompress, and the backend sends some messages (pre-join errors)
/// as plain JSON bytes, so fall back to reading the bytes as UTF-8 JSON.
/// Returns null when neither works.
function decodeBinaryMessage(buf, decode) {
    try {
        return decode(new Uint8Array(buf));
    }
    catch (e) {
        console.warn("could not decode a binary message; trying plain JSON:", e);
    }
    try {
        return JSON.parse(new TextDecoder().decode(buf));
    }
    catch (e) {
        console.error("could not decode a message from the server:", e);
        return null;
    }
}
var WebsocketProvider = function (props) {
    var _a = react.useContext(AppStateContext), updateState = _a.updateState, getState = _a.getState;
    var decodeWireFormat = react.useContext(WasmContext/* default */.A).decodeWireFormat;
    var _b = react.useContext(TimerProvider/* TimerContext */.P), setTimeout = _b.setTimeout, clearTimeout = _b.clearTimeout;
    var _c = react.useState(null), timer = _c[0], setTimer = _c[1];
    // The socket is opened lazily, on the first `send` (i.e. when the user
    // joins a room), not on page load: the server hangs up on sockets that
    // don't authenticate within a few seconds, and people sit on the landing
    // page (signing in, reading the rules) for much longer than that.
    var wsRef = react.useRef(null);
    var pendingRef = react.useRef([]);
    // Listeners outlive the render that registered them, so they go through
    // refs. App state is read with `getState`, never from a render: messages
    // can arrive faster than a slow device renders, and each has to build on
    // the one before it or chat lines (and so new rounds) are lost.
    var timerRef = react.useRef(timer);
    var setTimerRef = react.useRef(setTimer);
    var setTimeoutRef = react.useRef(setTimeout);
    var clearTimeoutRef = react.useRef(clearTimeout);
    var decodeRef = react.useRef(decodeWireFormat);
    react.useEffect(function () {
        setTimeoutRef.current = setTimeout;
        clearTimeoutRef.current = clearTimeout;
    }, [setTimeout, clearTimeout]);
    react.useEffect(function () {
        timerRef.current = timer;
        setTimerRef.current = setTimer;
    }, [timer, setTimerRef]);
    react.useEffect(function () {
        decodeRef.current = decodeWireFormat;
    }, [decodeWireFormat]);
    var handleMessage = function (ws, message) {
        if (message && typeof message === "object" && "Kicked" in message) {
            ws.close();
        }
        else {
            updateState(WebsocketProvider_assign({ connected: true, everConnected: true }, websocketHandler(getState(), message, function (msg) {
                ws.send(JSON.stringify(msg));
            })));
        }
    };
    /// Returns an open or connecting socket, creating one if needed.
    var connect = function () {
        var existing = wsRef.current;
        if (existing !== null &&
            (existing.readyState === WebSocket.OPEN ||
                existing.readyState === WebSocket.CONNECTING)) {
            return existing;
        }
        var ws = new WebSocket((0,api/* wsUrl */.yq)());
        wsRef.current = ws;
        ws.addEventListener("open", function () {
            updateState({ connected: true, everConnected: true });
            var pending = pendingRef.current;
            pendingRef.current = [];
            pending.forEach(function (m) { return ws.send(m); });
        });
        ws.addEventListener("close", function () {
            if (wsRef.current === ws) {
                wsRef.current = null;
            }
            pendingRef.current = [];
            updateState({ connected: false });
        });
        ws.addEventListener("error", function () {
            // Only surface connection failures on the landing page; in a room the
            // "disconnected, please refresh" screen takes over.
            if (getState().gameState === null) {
                updateState({
                    errors: WebsocketProvider_spreadArray(WebsocketProvider_spreadArray([], getState().errors, true), [
                        "Could not connect to the game server at ".concat((0,api/* apiHost */.nz)(), ". ") +
                            "Try disabling your ad blocker. If you're on a filtered network, " +
                            "use a VPN or switch networks.",
                    ], false),
                });
            }
        });
        ws.addEventListener("message", function (event) {
            if (timerRef.current !== null) {
                clearTimeoutRef.current(timerRef.current);
            }
            setTimerRef.current(null);
            // Check if the message is text (uncompressed JSON) or binary (compressed)
            if (typeof event.data === "string") {
                // Plain text JSON message (uncompressed)
                try {
                    handleMessage(ws, JSON.parse(event.data));
                }
                catch (e) {
                    console.error("Failed to parse JSON message:", e);
                }
            }
            else {
                // Binary message (compressed)
                var f = function (buf) {
                    var message = decodeBinaryMessage(buf, decodeRef.current);
                    if (message === null) {
                        updateState({
                            errors: WebsocketProvider_spreadArray(WebsocketProvider_spreadArray([], getState().errors, true), [
                                "Could not decode a message from the server.",
                            ], false),
                        });
                        return;
                    }
                    handleMessage(ws, message);
                };
                if (event.data.arrayBuffer !== undefined) {
                    var b2a = getBlobArrayBuffer();
                    b2a.enqueue(event.data, f);
                }
                else {
                    var frs = getFileReader();
                    frs.enqueue(event.data, f);
                }
            }
        });
        return ws;
    };
    react.useEffect(function () {
        return function () {
            if (timerRef.current !== null) {
                clearTimeoutRef.current(timerRef.current);
            }
            if (wsRef.current !== null) {
                wsRef.current.close();
                wsRef.current = null;
            }
        };
    }, []);
    var send = function (value) {
        if (timerRef.current !== null) {
            clearTimeoutRef.current(timerRef.current);
        }
        // We expect a response back from the server within 5 seconds. Otherwise,
        // we should assume we have lost our websocket connection.
        var localTimerRef = setTimeoutRef.current(function () {
            if (timerRef.current === localTimerRef) {
                updateState({ connected: false });
            }
        }, 5000);
        setTimerRef.current(localTimerRef);
        var ws = connect();
        var payload = JSON.stringify(value);
        if (ws.readyState === WebSocket.OPEN) {
            ws.send(payload);
        }
        else {
            pendingRef.current.push(payload);
        }
    };
    return (react.createElement(WebsocketProvider_WebsocketContext.Provider, { value: { send: send } }, props.children));
};
/* harmony default export */ const src_WebsocketProvider = (WebsocketProvider);

// EXTERNAL MODULE: ./src/Timeout.tsx
var Timeout = __webpack_require__(9625);
;// ./src/Errors.tsx



var Errors = function (props) {
    var updateState = react.useContext(AppStateContext).updateState;
    return (react.createElement("div", { className: "errors", onClick: function () { return updateState({ errors: [] }); } },
        react.createElement(Timeout/* default */.A, { timeout: 5000, callback: function () { return updateState({ errors: [] }); } }),
        props.errors.map(function (err, idx) { return (react.createElement("p", { key: idx },
            react.createElement("code", null, err))); })));
};
/* harmony default export */ const src_Errors = (Errors);

// EXTERNAL MODULE: ./node_modules/styled-components/dist/styled-components.browser.esm.js + 9 modules
var styled_components_browser_esm = __webpack_require__(1510);
;// ./src/phoneContext.ts

/// Whether the phone layout is in use. Provided by `Root` around the pages
/// that have one; everything else (and every desktop) sees `false`.
var PhoneContext = react.createContext(false);
var usePhone = function () { return react.useContext(PhoneContext); };
var MAX_PHONE_WIDTH = 600;
/// A touch screen no wider than a phone, held upright. This looks at the
/// screen, not the viewport: without a viewport meta phones report ~980px,
/// and the on-screen keyboard changes the viewport's height.
var isPhoneScreen = function () {
    var _a;
    return window.matchMedia("(pointer: coarse)").matches &&
        Math.min(window.screen.width, window.screen.height) <= MAX_PHONE_WIDTH &&
        ((_a = window.screen.orientation) === null || _a === void 0 ? void 0 : _a.type.startsWith("landscape")) !== true;
};
/// `isPhoneScreen`, kept up to date as the phone is turned.
var usePhoneScreen = function () {
    var _a = react.useState(isPhoneScreen), phone = _a[0], setPhone = _a[1];
    react.useEffect(function () {
        var _a, _b;
        var update = function () { return setPhone(isPhoneScreen()); };
        window.addEventListener("resize", update);
        (_b = (_a = window.screen.orientation) === null || _a === void 0 ? void 0 : _a.addEventListener) === null || _b === void 0 ? void 0 : _b.call(_a, "change", update);
        return function () {
            var _a, _b;
            window.removeEventListener("resize", update);
            (_b = (_a = window.screen.orientation) === null || _a === void 0 ? void 0 : _a.removeEventListener) === null || _b === void 0 ? void 0 : _b.call(_a, "change", update);
        };
    }, []);
    return phone;
};

;// ./src/PublicRoomsPane.tsx
var __makeTemplateObject = (undefined && undefined.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};





var Row = styled_components_browser_esm/* default */.Ay.div(templateObject_1 || (templateObject_1 = __makeTemplateObject(["\n  display: table-row;\n  line-height: 23px;\n"], ["\n  display: table-row;\n  line-height: 23px;\n"])));
var LabelCell = styled_components_browser_esm/* default */.Ay.div(templateObject_2 || (templateObject_2 = __makeTemplateObject(["\n  display: table-cell;\n  padding-right: 2em;\n  font-weight: bold;\n  width: 200px;\n"], ["\n  display: table-cell;\n  padding-right: 2em;\n  font-weight: bold;\n  width: 200px;\n"])));
var Cell = styled_components_browser_esm/* default */.Ay.div(templateObject_3 || (templateObject_3 = __makeTemplateObject(["\n  display: table-cell;\n"], ["\n  display: table-cell;\n"])));
var PublicRoomRow = function (_a) {
    var roomName = _a.roomName, numPlayers = _a.numPlayers, setRoomName = _a.setRoomName;
    return (react.createElement(Row, null,
        react.createElement(Cell, null,
            react.createElement("button", { onClick: function (e) { return setRoomName(roomName, e); }, className: "normal" }, roomName)),
        react.createElement(Cell, null, numPlayers)));
};
var PublicRoomsPane = function (props) {
    var phone = usePhone();
    var _a = (0,react.useState)([]), publicRooms = _a[0], setPublicRooms = _a[1];
    (0,react.useEffect)(function () {
        loadPublicRooms();
    }, []);
    var loadPublicRooms = function () {
        try {
            var fetchAsync = function () { return __awaiter(void 0, void 0, void 0, function () {
                var fetchResult, resultJSON;
                return __generator(this, function (_a) {
                    switch (_a.label) {
                        case 0: return [4 /*yield*/, fetch((0,api/* apiUrl */.y0)("public_games.json"))];
                        case 1:
                            fetchResult = _a.sent();
                            return [4 /*yield*/, fetchResult.json()];
                        case 2:
                            resultJSON = _a.sent();
                            setPublicRooms(resultJSON);
                            return [2 /*return*/];
                    }
                });
            }); };
            fetchAsync().catch(function (e) {
                console.error(e);
            });
        }
        catch (err) {
            console.log(err);
        }
    };
    if (phone) {
        return (react.createElement("div", { className: "phone-rooms" },
            react.createElement("div", { className: "phone-rooms-heading" },
                react.createElement("h3", null, "Public Rooms"),
                react.createElement("button", { onClick: loadPublicRooms, className: "normal" }, "Refresh")),
            publicRooms.length === 0 && react.createElement("p", null, "No public rooms available"),
            publicRooms.map(function (room) { return (react.createElement("div", { className: "phone-room", key: room.name },
                react.createElement("code", null, room.name),
                react.createElement("span", null,
                    room.num_players,
                    " ",
                    room.num_players === 1 ? "player" : "players"),
                react.createElement("button", { className: "normal", onClick: function () { return props.setRoomName(room.name); } }, "Pick"))); })));
    }
    return (react.createElement("div", { className: "" },
        react.createElement("h3", null, "Public Rooms"),
        react.createElement("div", null,
            react.createElement("p", null, "The games listed below are open to the public. Join them to find new friends to play with!")),
        react.createElement("div", { style: { display: "table", borderSpacing: 10 } },
            react.createElement(Row, null,
                react.createElement(LabelCell, null, "Room Name"),
                react.createElement(LabelCell, null, "Players"),
                react.createElement(LabelCell, null,
                    react.createElement("button", { onClick: loadPublicRooms, className: "normal" }, "Refresh"))),
            publicRooms.length === 0 && react.createElement(Cell, null, "No public rooms available"),
            publicRooms.map(function (roomInfo) {
                return (react.createElement(PublicRoomRow, { key: roomInfo.name, roomName: roomInfo.name, numPlayers: roomInfo.num_players, setRoomName: props.setRoomName }));
            }))));
};
/* harmony default export */ const src_PublicRoomsPane = (PublicRoomsPane);
var templateObject_1, templateObject_2, templateObject_3;

// EXTERNAL MODULE: ./src/detectWasm.ts
var detectWasm = __webpack_require__(6649);
;// ./src/JoinRoom.tsx
var JoinRoom_spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};








var JoinRoom = function (props) {
    var _a = react.useState(false), editable = _a[0], setEditable = _a[1];
    var _b = react.useState(props.room_name.length !== 16), shouldGenerate = _b[0], setShouldGenerate = _b[1];
    var phone = usePhone();
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var _c = react.useContext(AppStateContext), state = _c.state, updateState = _c.updateState;
    var setTimeout = react.useContext(TimerProvider/* TimerContext */.P).setTimeout;
    var handleRoomChange = function (event) {
        return props.setRoomName(event.target.value.trim());
    };
    var handleSubmit = function (event) {
        event.preventDefault();
        if (props.name.length > 0 && props.room_name.length === 16) {
            var token = api/* getToken */.gf();
            if (token === null || token.length === 0) {
                // The stored token went away underneath us (signed out in another
                // tab, or a 401 cleared it): go back to the sign-in form instead of
                // sending a join with `token: null`.
                updateState({
                    auth: null,
                    errors: JoinRoom_spreadArray(JoinRoom_spreadArray([], state.errors, true), [
                        "You are signed out; please sign in again.",
                    ], false),
                });
                return;
            }
            send({
                room_name: props.room_name,
                token: token,
                disable_compression: !(0,detectWasm/* isWasmAvailable */.u)(),
                device_id: api/* deviceId */.wE(),
            });
        }
    };
    var editableRoomName = (react.createElement("input", { type: "text", placeholder: "Enter a room code", value: props.room_name, onChange: handleRoomChange, maxLength: 16 }));
    var nonEditableRoomName = (react.createElement("span", { title: "Set the room name", onClick: function (evt) {
            evt.preventDefault();
            setEditable(true);
        } }, props.room_name));
    var generateRoomName = function () {
        var arr = new Uint8Array(8);
        window.crypto.getRandomValues(arr);
        setShouldGenerate(false);
        props.setRoomName(Array.from(arr, function (d) { return ("0" + d.toString(16)).substr(-2); }).join(""));
    };
    if (shouldGenerate) {
        setTimeout(generateRoomName, 0);
    }
    if (phone) {
        return (react.createElement("div", null,
            react.createElement("form", { className: "phone-join", onSubmit: handleSubmit },
                react.createElement("h3", null, "Room Name"),
                react.createElement("div", { className: "phone-room-name" },
                    react.createElement("input", { type: "text", placeholder: "Enter a room code", value: props.room_name, onChange: handleRoomChange, maxLength: 16, autoCapitalize: "none", autoCorrect: "off", spellCheck: false }),
                    react.createElement("button", { type: "button", "aria-label": "Generate new room", onClick: function () { return generateRoomName(); } }, "\uD83C\uDFB2")),
                react.createElement("input", { type: "submit", value: "Join (or create) the game!", disabled: props.room_name.length !== 16 || props.name.length === 0 })),
            react.createElement(src_PublicRoomsPane, { setRoomName: props.setRoomName })));
    }
    return (react.createElement("div", null,
        react.createElement("form", { className: "join-room", onSubmit: handleSubmit },
            react.createElement("div", null,
                react.createElement("h2", null,
                    react.createElement("label", null,
                        react.createElement("strong", null, "Room Name:"),
                        " ",
                        editable ? editableRoomName : nonEditableRoomName,
                        " ",
                        react.createElement("span", { title: "Generate new room", onClick: function () { return generateRoomName(); } }, "\uD83C\uDFB2"),
                        " "))),
            react.createElement("div", null,
                react.createElement("strong", null, "Playing as:"),
                " ",
                react.createElement("span", { className: "join-room-name", title: "Your account username" }, props.name),
                " ",
                react.createElement("span", { className: "auth-hint" }, "(account name)")),
            react.createElement("div", null,
                react.createElement("input", { type: "submit", value: "Join (or create) the game!", disabled: props.room_name.length !== 16 || props.name.length === 0 }))),
        react.createElement("div", null,
            react.createElement("p", null, "Pick a room code above (or roll the dice) to create a new room, or enter the code of an existing room to (re-)join it."),
            react.createElement("p", null,
                "If you're unfamiliar with the game, it might be helpful to",
                " ",
                react.createElement("a", { href: "rules.html", target: "_blank" }, "read the rules"),
                " ",
                "first."),
            react.createElement("p", null, "Once you are in the game, share the link to start playing!")),
        react.createElement(src_PublicRoomsPane, { setRoomName: props.setRoomName })));
};
/* harmony default export */ const src_JoinRoom = (JoinRoom);

;// ./src/Auth.tsx
var Auth_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var Auth_generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};



var GSI_SRC = "https://accounts.google.com/gsi/client";
var gsiPromise = null;
/// Inject the GSI script once and resolve with `google.accounts.id`.
function loadGoogleIdentity() {
    if (gsiPromise !== null) {
        return gsiPromise;
    }
    gsiPromise = new Promise(function (resolve, reject) {
        var _a, _b;
        var existing = (_b = (_a = window.google) === null || _a === void 0 ? void 0 : _a.accounts) === null || _b === void 0 ? void 0 : _b.id;
        if (existing !== undefined) {
            resolve(existing);
            return;
        }
        var script = document.createElement("script");
        script.src = GSI_SRC;
        script.async = true;
        script.defer = true;
        script.onload = function () {
            var _a, _b;
            var id = (_b = (_a = window.google) === null || _a === void 0 ? void 0 : _a.accounts) === null || _b === void 0 ? void 0 : _b.id;
            if (id !== undefined) {
                resolve(id);
            }
            else {
                reject(new Error("Google sign-in script loaded but is unusable"));
            }
        };
        script.onerror = function () {
            reject(new Error("could not load the Google sign-in script"));
        };
        document.head.appendChild(script);
    }).catch(function (e) {
        gsiPromise = null; // allow a retry on the next mount
        throw e;
    });
    return gsiPromise;
}
/// `GET /api/auth/config`, shared across the landing page.
function useAuthConfig() {
    var _a = react.useState(null), config = _a[0], setConfig = _a[1];
    var _b = react.useState(null), error = _b[0], setError = _b[1];
    react.useEffect(function () {
        var cancelled = false;
        api/* fetchAuthConfig */.rk().then(function (c) {
            if (!cancelled) {
                setConfig(c);
            }
        }, function (e) {
            if (!cancelled) {
                setError(api/* errorMessage */.gJ(e));
            }
        });
        return function () {
            cancelled = true;
        };
    }, []);
    return { config: config, error: error };
}
/// The official "Sign in with Google" button. Each mount (re)initializes
/// GSI with its own callback, which is fine because only one of these is on
/// screen at a time (sign-in form vs. account bar).
var GoogleButton = function (props) {
    var _a;
    var state = react.useContext(AppStateContext).state;
    var container = react.useRef(null);
    var callbackRef = react.useRef(props.onCredential);
    callbackRef.current = props.onCredential;
    var _b = react.useState(null), error = _b[0], setError = _b[1];
    var dark = state.settings.darkMode;
    var text = (_a = props.text) !== null && _a !== void 0 ? _a : "signin_with";
    react.useEffect(function () {
        var cancelled = false;
        loadGoogleIdentity().then(function (id) {
            if (cancelled || container.current === null) {
                return;
            }
            id.initialize({
                client_id: props.clientId,
                callback: function (r) { return callbackRef.current(r.credential); },
                ux_mode: "popup",
                auto_select: false,
                itp_support: true,
            });
            container.current.innerHTML = "";
            id.renderButton(container.current, {
                type: "standard",
                theme: dark ? "filled_black" : "outline",
                size: "large",
                text: text,
                shape: "rectangular",
                logo_alignment: "left",
            });
        }, function (e) {
            if (!cancelled) {
                setError(api/* errorMessage */.gJ(e));
            }
        });
        return function () {
            cancelled = true;
        };
    }, [props.clientId, text, dark]);
    return (react.createElement("div", { className: "google-button" },
        react.createElement("div", { ref: container }),
        error !== null && (react.createElement("p", { className: "auth-error" },
            "Google sign-in is unavailable: ",
            error))));
};
// ---------------------------------------------------------------------------
// Startup: turn a stored token back into a session.
// ---------------------------------------------------------------------------
/// Mounted once at app start. If a token is stored, asks the server who we
/// are; a 401 means the token is dead and gets cleared. Either way
/// `authLoading` ends up false.
///
/// It also follows the stored token across tabs (the `storage` event):
/// signing out in another tab signs this one out, and signing in (or as
/// someone else) in another tab restores that session here.
var AuthBootstrap = function () {
    var _a, _b;
    var _c = react.useContext(AppStateContext), state = _c.state, updateState = _c.updateState;
    // The token AppState currently holds, readable from the event listener
    // without a stale closure.
    var authTokenRef = react.useRef(null);
    authTokenRef.current = (_b = (_a = state.auth) === null || _a === void 0 ? void 0 : _a.token) !== null && _b !== void 0 ? _b : null;
    react.useEffect(function () {
        // Only the most recent lookup may touch the state: a slow /me response
        // must not resurrect a session that was signed out while it was in
        // flight.
        var latest = 0;
        var restore = function () {
            var seq = ++latest;
            var token = api/* getToken */.gf();
            if (token === null || token.length === 0) {
                updateState({ auth: null, authLoading: false });
                return;
            }
            api.me().then(function (user) {
                if (seq !== latest) {
                    return;
                }
                updateState({
                    auth: { token: token, user: user },
                    name: user.username,
                    authLoading: false,
                });
            }, function (e) {
                if (seq !== latest) {
                    return;
                }
                if (e instanceof api/* ApiError */.hD && e.status === 401) {
                    api/* setToken */.WG(null);
                }
                else {
                    // Network / server trouble: keep the token so a refresh retries,
                    // but show the sign-in form rather than spinning forever.
                    console.error("could not restore session:", e);
                }
                updateState({ auth: null, authLoading: false });
            });
        };
        restore();
        var onStorage = function (event) {
            // `key === null` is another tab calling localStorage.clear().
            if (event.key !== null && event.key !== api/* TOKEN_KEY */.il) {
                return;
            }
            if (api/* getToken */.gf() !== authTokenRef.current) {
                restore();
            }
        };
        window.addEventListener("storage", onStorage);
        return function () {
            window.removeEventListener("storage", onStorage);
            latest++;
        };
    }, []);
    return null;
};
// ---------------------------------------------------------------------------
// The signed-out landing panel: Google sign-in (plus a dev login locally).
// ---------------------------------------------------------------------------
var USERNAME_RE = /^[A-Za-z0-9_]{3,20}$/;
function usernameProblem(username) {
    if (!USERNAME_RE.test(username)) {
        return "Usernames are 3–20 characters: letters, digits and underscores only.";
    }
    return null;
}
var NoAltsRule = function () { return (react.createElement("div", { className: "auth-rule" },
    react.createElement("p", null, "Please don't make alts. I'll ban you."))); };
var Auth = function () {
    var _a;
    var updateState = react.useContext(AppStateContext).updateState;
    var _b = useAuthConfig(), config = _b.config, configError = _b.error;
    var _c = react.useState(""), devUsername = _c[0], setDevUsername = _c[1];
    var _d = react.useState(false), busy = _d[0], setBusy = _d[1];
    var _e = react.useState(null), error = _e[0], setError = _e[1];
    // Google sign-in for an account we have not seen before.
    var _f = react.useState(null), pending = _f[0], setPending = _f[1];
    var _g = react.useState(""), pickedUsername = _g[0], setPickedUsername = _g[1];
    var finish = function (session) {
        api/* setToken */.WG(session.token);
        updateState({
            auth: session,
            name: session.user.username,
            authLoading: false,
        });
    };
    var handleDevLogin = function (event) { return Auth_awaiter(void 0, void 0, void 0, function () {
        var name, problem, _a, e_1;
        return Auth_generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    event.preventDefault();
                    if (busy) {
                        return [2 /*return*/];
                    }
                    name = devUsername.trim();
                    problem = usernameProblem(name);
                    if (problem !== null) {
                        setError(problem);
                        return [2 /*return*/];
                    }
                    setBusy(true);
                    setError(null);
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, 4, 5]);
                    _a = finish;
                    return [4 /*yield*/, api/* devLogin */.pE(name)];
                case 2:
                    _a.apply(void 0, [_b.sent()]);
                    return [3 /*break*/, 5];
                case 3:
                    e_1 = _b.sent();
                    setError(api/* errorMessage */.gJ(e_1));
                    return [3 /*break*/, 5];
                case 4:
                    setBusy(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); };
    var handleGoogle = function (credential) { return Auth_awaiter(void 0, void 0, void 0, function () {
        var response, e_2;
        return Auth_generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    setBusy(true);
                    setError(null);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, 4, 5]);
                    return [4 /*yield*/, api/* googleSignIn */.Ab(credential)];
                case 2:
                    response = _a.sent();
                    if (api/* isNeedsUsername */.eH(response)) {
                        setPending(response);
                        setPickedUsername(response.suggested_username);
                    }
                    else {
                        finish(response);
                    }
                    return [3 /*break*/, 5];
                case 3:
                    e_2 = _a.sent();
                    setError(api/* errorMessage */.gJ(e_2));
                    return [3 /*break*/, 5];
                case 4:
                    setBusy(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); };
    var handleComplete = function (event) { return Auth_awaiter(void 0, void 0, void 0, function () {
        var name, problem, _a, e_3;
        return Auth_generator(this, function (_b) {
            switch (_b.label) {
                case 0:
                    event.preventDefault();
                    if (busy || pending === null) {
                        return [2 /*return*/];
                    }
                    name = pickedUsername.trim();
                    problem = usernameProblem(name);
                    if (problem !== null) {
                        setError(problem);
                        return [2 /*return*/];
                    }
                    setBusy(true);
                    setError(null);
                    _b.label = 1;
                case 1:
                    _b.trys.push([1, 3, 4, 5]);
                    _a = finish;
                    return [4 /*yield*/, api/* googleComplete */.vJ(pending.pending, name)];
                case 2:
                    _a.apply(void 0, [_b.sent()]);
                    return [3 /*break*/, 5];
                case 3:
                    e_3 = _b.sent();
                    setError(api/* errorMessage */.gJ(e_3));
                    return [3 /*break*/, 5];
                case 4:
                    setBusy(false);
                    return [7 /*endfinally*/];
                case 5: return [2 /*return*/];
            }
        });
    }); };
    var googleClientId = (_a = config === null || config === void 0 ? void 0 : config.google_client_id) !== null && _a !== void 0 ? _a : null;
    var devLoginEnabled = (config === null || config === void 0 ? void 0 : config.dev_login) === true;
    if (pending !== null) {
        return (react.createElement("div", { className: "auth" },
            react.createElement("h2", null, "Almost there"),
            react.createElement("p", null, "Your Google account is verified. Pick a username other players will see (3\u201320 characters). You can't change it later."),
            react.createElement("form", { className: "auth-form", onSubmit: handleComplete },
                react.createElement("label", null,
                    react.createElement("strong", null, "Username:"),
                    " ",
                    react.createElement("input", { type: "text", value: pickedUsername, onChange: function (e) { return setPickedUsername(e.target.value); }, autoComplete: "username", maxLength: 20, autoFocus: true })),
                react.createElement(NoAltsRule, null),
                error !== null && react.createElement("p", { className: "auth-error" }, error),
                react.createElement("div", null,
                    react.createElement("input", { type: "submit", value: "Create account", disabled: busy }),
                    " ",
                    react.createElement("button", { type: "button", className: "normal", onClick: function () {
                            setPending(null);
                            setError(null);
                        }, disabled: busy }, "Cancel")))));
    }
    return (react.createElement("div", { className: "auth" },
        react.createElement("p", null, "You need an account to play. Sign in with Google below."),
        googleClientId !== null && (react.createElement("div", { className: "auth-google" },
            react.createElement(GoogleButton, { clientId: googleClientId, onCredential: function (credential) {
                    handleGoogle(credential).catch(function (e) { return console.error(e); });
                }, text: "continue_with" }),
            react.createElement("p", { className: "auth-hint" }, "The first time you sign in, you pick the username other players will see. There is nothing else to set up."))),
        devLoginEnabled && (react.createElement("div", { className: "auth-dev" },
            googleClientId !== null && react.createElement("p", { className: "auth-or" }, "or"),
            react.createElement("h4", null, "Dev sign-in (local testing only)"),
            react.createElement("p", { className: "auth-hint" },
                "This server has ",
                react.createElement("code", null, "DEV_LOGIN"),
                " turned on: any username signs in (and is created) without any verification. It is never on in production."),
            react.createElement("form", { className: "auth-form", onSubmit: handleDevLogin },
                react.createElement("label", null,
                    react.createElement("strong", null, "Username:"),
                    " ",
                    react.createElement("input", { type: "text", value: devUsername, onChange: function (e) { return setDevUsername(e.target.value); }, autoComplete: "username", maxLength: 20 })),
                react.createElement("div", null,
                    react.createElement("input", { type: "submit", value: "Dev sign-in", disabled: busy }))))),
        googleClientId === null && !devLoginEnabled && config !== null && (react.createElement("p", { className: "auth-error" },
            "Sign-in is not configured on this server: it has no Google client ID and no dev login, so there is no way to make or use an account. If this is your server, set ",
            react.createElement("code", null, "GOOGLE_CLIENT_ID"),
            ".")),
        react.createElement(NoAltsRule, null),
        error !== null && react.createElement("p", { className: "auth-error" }, error),
        configError !== null && (react.createElement("p", { className: "auth-hint" },
            "(Could not check how sign-in is configured on this server:",
            " ",
            configError,
            ")"))));
};
/* harmony default export */ const src_Auth = (Auth);

;// ./src/AccountBar.tsx
var AccountBar_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var AccountBar_generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};



/// Signed-in header on the landing page: who you are, your two ratings, a
/// link to your account page, and sign out (here and everywhere).
var AccountBar = function () {
    var _a = react.useContext(AppStateContext), state = _a.state, updateState = _a.updateState;
    var auth = state.auth;
    var _b = react.useState(false), busy = _b[0], setBusy = _b[1];
    if (auth === null) {
        return null;
    }
    var user = auth.user;
    var signOutLocally = function () {
        api/* setToken */.WG(null);
        updateState({ auth: null });
    };
    var signOut = function (everywhere) { return AccountBar_awaiter(void 0, void 0, void 0, function () {
        var e_1;
        return AccountBar_generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    setBusy(true);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 6, 7, 8]);
                    if (!everywhere) return [3 /*break*/, 3];
                    return [4 /*yield*/, api/* logoutAll */.Ie()];
                case 2:
                    _a.sent();
                    return [3 /*break*/, 5];
                case 3: return [4 /*yield*/, api/* logout */.ri()];
                case 4:
                    _a.sent();
                    _a.label = 5;
                case 5: return [3 /*break*/, 8];
                case 6:
                    e_1 = _a.sent();
                    // The token is being thrown away regardless.
                    console.warn("logout request failed:", e_1);
                    return [3 /*break*/, 8];
                case 7:
                    setBusy(false);
                    signOutLocally();
                    return [7 /*endfinally*/];
                case 8: return [2 /*return*/];
            }
        });
    }); };
    var ratingTitle = "Your rating on this ladder, with the number of rated matches and your win–loss (–draw) record. Ratings only move when a match ends.";
    return (react.createElement("div", { className: "account-bar" },
        react.createElement("div", { className: "account-summary" },
            react.createElement("span", null,
                "Signed in as ",
                react.createElement("strong", null, user.username)),
            react.createElement("span", { className: "account-ratings", title: ratingTitle },
                react.createElement("span", null,
                    "team",
                    " ",
                    react.createElement("strong", null, api/* formatRatingWithRecord */.k6(user.ratings.team))),
                react.createElement("span", null,
                    "1v1",
                    " ",
                    react.createElement("strong", null, api/* formatRatingWithRecord */.k6(user.ratings["1v1"]))),
                react.createElement("span", null,
                    "\u6597\u5730\u4E3B",
                    " ",
                    react.createElement("strong", null, api/* formatRatingWithRecord */.k6(user.ratings.ddz)))),
            react.createElement("span", { className: "account-actions" },
                react.createElement("a", { href: "#user/".concat(encodeURIComponent(user.username)) }, "Your account page"),
                " ",
                react.createElement("button", { type: "button", className: "normal", onClick: function () {
                        signOut(false).catch(function (e) { return console.error(e); });
                    }, disabled: busy }, "Sign out"),
                " ",
                react.createElement("button", { type: "button", className: "normal", onClick: function () {
                        signOut(true).catch(function (e) { return console.error(e); });
                    }, disabled: busy, title: "Revokes every session of this account, including this one" }, "Sign out everywhere")))));
};
/* harmony default export */ const src_AccountBar = (AccountBar);

;// ./src/Landing.tsx







/// The landing page: title, sign-in / registration, and (once signed in)
/// the account bar and the join-room form. The leaderboards live on their
/// own page (`#leaderboard`).
var Landing = function () {
    var phone = usePhone();
    var _a = react.useContext(AppStateContext), state = _a.state, updateState = _a.updateState;
    var title = (react.createElement("h1", null,
        "\u5347\u7EA7 / ",
        react.createElement("span", { className: "red" }, "Tractor"),
        " / \u627E\u670B\u53CB /",
        " ",
        react.createElement("span", { className: "red" }, "Finding Friends"),
        " / \u6597\u5730\u4E3B /",
        " ",
        react.createElement("span", { className: "red" }, "Fight the Landlord")));
    var intro = phone ? (react.createElement("p", { className: "phone-links" },
        react.createElement("a", { href: "rules.html" }, "Rules"),
        react.createElement("a", { href: "#leaderboard" }, "Leaderboards"),
        react.createElement("a", { href: "#matches" }, "Matches"))) : (react.createElement(react.Fragment, null,
        react.createElement("p", null, "Play rated \u5347\u7EA7 / Tractor / \u627E\u670B\u53CB / Finding Friends / \u6597\u5730\u4E3B / Fight the Landlord online."),
        react.createElement("p", null,
            "If you're not familiar with the rules, check them out",
            " ",
            react.createElement("a", { href: "rules.html" }, "here"),
            "! See",
            " ",
            react.createElement("a", { href: "#leaderboard" }, "leaderboards"),
            " and browse all",
            " ",
            react.createElement("a", { href: "#matches" }, "matches"),
            ".")));
    var content;
    if (state.authLoading) {
        content = react.createElement("p", null, "Loading...");
    }
    else if (state.auth === null) {
        content = react.createElement(src_Auth, null);
    }
    else {
        content = (react.createElement(react.Fragment, null,
            react.createElement(src_AccountBar, null),
            react.createElement(src_JoinRoom, { name: state.auth.user.username, room_name: state.roomName, setRoomName: function (roomName) {
                    updateState({ roomName: roomName });
                    window.location.hash = roomName;
                } })));
    }
    return (react.createElement(react.Fragment, null,
        react.createElement(src_Errors, { errors: state.errors }),
        react.createElement("div", { className: "game" },
            title,
            intro,
            content)));
};
/* harmony default export */ const src_Landing = (Landing);

// EXTERNAL MODULE: ./node_modules/classnames/index.js
var classnames = __webpack_require__(6942);
var classnames_default = /*#__PURE__*/__webpack_require__.n(classnames);
// EXTERNAL MODULE: ./node_modules/react-tooltip/dist/react-tooltip.min.mjs
var react_tooltip_min = __webpack_require__(7008);
// EXTERNAL MODULE: ./node_modules/emoji-picker-react/dist/emoji-picker-react.esm.js + 1 modules
var emoji_picker_react_esm = __webpack_require__(4063);
;// ./src/ReadyCheck.tsx


var ReadyCheck = function () {
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    return (react.createElement("button", { className: "big", onClick: function () {
            return confirm("Are you ready to start the game?") && send("ReadyCheck");
        } }, "Check if everyone is ready!"));
};
/* harmony default export */ const src_ReadyCheck = (ReadyCheck);

;// ./src/LandlordSelector.tsx

var LandlordSelector = function (props) {
    var handleChange = function (e) {
        if (e.target.value === "") {
            props.onChange(null);
        }
        else {
            props.onChange(parseInt(e.target.value, 10));
        }
    };
    return (react.createElement("div", { className: "landlord-picker" },
        react.createElement("label", null,
            "Current leader:",
            " ",
            react.createElement("select", { value: props.landlordId === null ? "" : props.landlordId, onChange: handleChange, disabled: props.disabled },
                react.createElement("option", { value: "" }, "determined by the bid"),
                props.players.map(function (player) { return (react.createElement("option", { value: player.id, key: player.id }, player.name)); })))));
};
/* harmony default export */ const src_LandlordSelector = (LandlordSelector);

;// ./src/util/array.ts
var array_spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var sum = function (array) { return array.reduce(function (a, b) { return a + b; }, 0); };
var identity = function (l, r) { return l === r; };
// Subtracts one array from another. Works with arrays with duplicate values,
// and throws an exception if the smaller array is not completely contained in
// the larger one.
var minus = function (large, small, equality) {
    if (equality === void 0) { equality = identity; }
    var result = array_spreadArray([], large, true);
    small.forEach(function (valueToRemove) {
        var index = result.findIndex(function (t) { return equality(t, valueToRemove); });
        if (index >= 0) {
            result.splice(index, 1);
        }
    });
    return result;
};
var mapObject = function (array, mapper) {
    var result = {};
    array.forEach(function (t) {
        var _a = mapper(t), key = _a[0], value = _a[1];
        result[key] = value;
    });
    return result;
};
var range = function (count, fn) {
    return count !== undefined && count >= 0
        ? Array(count)
            .fill(undefined)
            .map(function (_, idx) { return fn(idx); })
        : [];
};
var shuffled = function (array) {
    return array
        .map(function (a) { return ({ sort: Math.random(), value: a }); })
        .sort(function (a, b) { return a.sort - b.sort; })
        .map(function (a) { return a.value; });
};
/* harmony default export */ const array = ({
    mapObject: mapObject,
    minus: minus,
    range: range,
    sum: sum,
    shuffled: shuffled,
});

;// ./src/NumDecksSelector.tsx


var NumDecksSelector = function (props) {
    var handleChange = function (e) {
        var newNumDecks = e.target.value === "" ? null : parseInt(e.target.value, 10);
        props.onChange(newNumDecks);
    };
    return (react.createElement("div", { className: "num-decks-picker" },
        react.createElement("label", null,
            "Number of decks:",
            " ",
            react.createElement("select", { value: props.numDecks === null ? "" : props.numDecks, onChange: handleChange },
                react.createElement("option", { value: "" }, "default"),
                array.range(props.numPlayers, function (idx) {
                    var val = idx + 1;
                    return (react.createElement("option", { value: val, key: idx }, val));
                })))));
};
/* harmony default export */ const src_NumDecksSelector = (NumDecksSelector);

// EXTERNAL MODULE: ./src/WasmOrRpcProvider.tsx
var WasmOrRpcProvider = __webpack_require__(671);
;// ./src/useEngine.tsx


function useEngine() {
    var context = react.useContext(WasmOrRpcProvider.EngineContext);
    if (!context) {
        throw new Error("useEngine must be used within a WasmOrRpcProvider");
    }
    return context;
}

;// ./src/KittySizeSelector.tsx



var KittySizeSelector = function (props) {
    var engine = useEngine();
    var _a = react.useState(0), deckLen = _a[0], setDeckLen = _a[1];
    var _b = react.useState(true), isLoading = _b[0], setIsLoading = _b[1];
    react.useEffect(function () {
        setIsLoading(true);
        engine
            .computeDeckLen(props.decks)
            .then(function (len) {
            setDeckLen(len);
            setIsLoading(false);
        })
            .catch(function (error) {
            console.error("Error computing deck length:", error);
            // Fallback: estimate based on number of decks
            setDeckLen(props.decks.length * 54);
            setIsLoading(false);
        });
    }, [props.decks, engine]);
    var handleChange = function (e) {
        var newKittySize = e.target.value === "" ? null : parseInt(e.target.value, 10);
        props.onChange(newKittySize);
    };
    var kittyOffset = deckLen % props.numPlayers;
    var defaultOptions = [
        kittyOffset,
        kittyOffset + props.numPlayers,
        kittyOffset + 2 * props.numPlayers,
        kittyOffset + 3 * props.numPlayers,
        kittyOffset + 4 * props.numPlayers,
    ];
    var potentialOptions = array.range(kittyOffset + 4 * props.numPlayers, function (v) { return v; });
    var options = potentialOptions.filter(function (v) {
        return !defaultOptions.includes(v) &&
            v < deckLen - props.numPlayers &&
            // Note: this isn't quite right, but it seems fine for the common case of no short decks.
            (deckLen - v) % props.numPlayers <= props.decks.length * 4;
    });
    if (isLoading) {
        return react.createElement("div", null, "Loading kitty size options...");
    }
    return (react.createElement("div", null,
        react.createElement("label", null,
            "Number of cards in the bottom:",
            " ",
            react.createElement("select", { value: props.kittySize !== undefined && props.kittySize !== null
                    ? props.kittySize
                    : "", onChange: handleChange },
                react.createElement("optgroup", { label: "Standard" },
                    react.createElement("option", { value: "" }, "default"),
                    defaultOptions
                        .filter(function (v) { return v < deckLen - props.numPlayers; })
                        .map(function (v) { return (react.createElement("option", { value: v, key: v },
                        v,
                        " card",
                        v === 1 ? "" : "s")); })),
                react.createElement("optgroup", { label: "Requires removing cards from the deck" }, options.map(function (v) { return (react.createElement("option", { value: v, key: v },
                    v,
                    " card",
                    v === 1 ? "" : "s")); }))))));
};
/* harmony default export */ const src_KittySizeSelector = (KittySizeSelector);

;// ./src/RankSelector.tsx

// prettier-ignore
var allRanks = [
    '2', '3', '4', '5', '6', '7', '8',
    '9', '10', 'J', 'Q', 'K', 'A', 'NT'
];
var RankSelector = function (props) {
    var _a = react.useState(false), showMetaRank = _a[0], setShowMetaRank = _a[1];
    var handleChange = function (e) {
        if (e.target.value !== "") {
            props.onChangeRank(e.target.value);
        }
    };
    var handleMetaChange = function (e) {
        if (e.target.value !== "") {
            var v = parseInt(e.target.value, 10);
            props.onChangeMetaRank(v);
        }
    };
    var metaranks = [];
    if (props.metaRank > 0) {
        for (var i = 1; i <= props.metaRank + 3; i++) {
            metaranks.push(i);
        }
    }
    else {
        metaranks.push(props.metaRank);
        metaranks.push(1);
    }
    return (react.createElement("div", { className: "rank-picker" },
        react.createElement("label", null,
            "Your rank:",
            " ",
            react.createElement("select", { value: props.rank, onChange: handleChange, disabled: props.disabled }, allRanks.map(function (rank) { return (react.createElement("option", { value: rank, key: rank }, rank)); })),
            react.createElement("input", { type: "checkbox", checked: showMetaRank, onChange: function () { return setShowMetaRank(!showMetaRank); }, title: "show meta-rank", disabled: props.disabled }),
            showMetaRank && (react.createElement("select", { value: props.metaRank, onChange: handleMetaChange, disabled: props.disabled }, metaranks.map(function (metarank) { return (react.createElement("option", { value: metarank, key: metarank }, metarank)); }))))));
};
/* harmony default export */ const src_RankSelector = (RankSelector);

;// ./src/Kicker.tsx

var Kicker = function (props) {
    var _a = react.useState(null), selection = _a[0], setSelection = _a[1];
    var handleChange = function (e) {
        setSelection(e.target.value === "" ? null : parseInt(e.target.value, 10));
    };
    return (react.createElement("div", { className: "kicker" },
        react.createElement("label", null,
            "Kick player:",
            " ",
            react.createElement("select", { value: selection === null ? "" : selection, onChange: handleChange },
                react.createElement("option", { value: "" }),
                props.players.map(function (player) { return (react.createElement("option", { value: player.id, key: player.id }, player.name)); })),
            react.createElement("button", { className: "normal", onClick: function () {
                    if (selection) {
                        props.onKick(selection);
                    }
                }, disabled: selection === null }, "Kick"))));
};
/* harmony default export */ const src_Kicker = (Kicker);

;// ./src/RandomizePlayersButton.tsx



var RandomizePlayersButton = function (props) {
    var players = props.players;
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var randomize = function () {
        send({
            Action: { ReorderPlayers: array.shuffled(players.map(function (p) { return p.id; })) },
        });
    };
    return (react.createElement("button", { className: "big", onClick: randomize, disabled: props.disabled }, props.children));
};

;// ./src/RatedBanner.tsx



/// The room-level settings shared by every phase, or null when there is no
/// game state yet.
var propagatedOf = function (gameState) {
    if (gameState === null) {
        return null;
    }
    if ("Initialize" in gameState) {
        return gameState.Initialize.propagated;
    }
    if ("Draw" in gameState) {
        return gameState.Draw.propagated;
    }
    if ("Exchange" in gameState) {
        return gameState.Exchange.propagated;
    }
    if ("Play" in gameState) {
        return gameState.Play.propagated;
    }
    if ("Ddz" in gameState) {
        return gameState.Ddz.propagated;
    }
    return null;
};
/// `rated` defaults to true on the server (serde default), so a missing
/// field means rated.
var isRated = function (propagated) {
    return propagated === null ||
        propagated.rated === undefined ||
        propagated.rated === null ||
        propagated.rated;
};
/// The rank a player has to reach to win the match. Defaults to 5 (serde
/// default on the server).
var firstToRankOf = function (propagated) {
    var rank = propagated === null || propagated === void 0 ? void 0 : propagated.first_to_rank;
    return rank === undefined || rank === null || rank === "" ? "5" : rank;
};
/// How many rounds of the current match have finished. A match is in
/// progress once this is greater than zero.
var roundsFinishedOf = function (propagated) {
    var finished = propagated === null || propagated === void 0 ? void 0 : propagated.num_games_finished;
    return finished === undefined || finished === null ? 0 : finished;
};
/// A one-line banner at the top of the game area: whether this match counts
/// towards ratings, how long it is, and which round of it is being played.
/// Visible in every phase; the settings themselves are changed from the
/// Initialize phase's game settings.
var RatedBanner = function () {
    var _a, _b, _c;
    var state = react.useContext(AppStateContext).state;
    var propagated = propagatedOf(state.gameState);
    if (propagated === null) {
        return null;
    }
    var oneVsOne = propagated.player_mode === "OneVsOne";
    var rated = isRated(propagated);
    if (propagated.player_mode === "DouDiZhu") {
        var game = state.gameState !== null && "Ddz" in state.gameState
            ? state.gameState.Ddz.game
            : null;
        var rounds = (_c = (_a = game === null || game === void 0 ? void 0 : game.settings.rounds) !== null && _a !== void 0 ? _a : (_b = propagated.ddz) === null || _b === void 0 ? void 0 : _b.rounds) !== null && _c !== void 0 ? _c : 6;
        return (react.createElement("div", { className: classnames_default()("rated-banner", { rated: rated, unrated: !rated }) }, [
            rated ? "Rated match" : "Unrated match",
            "".concat(rounds, " rounds"),
            game !== null ? "round ".concat(game.round_number) : "not started",
        ].join(" · ")));
    }
    var firstToRank = firstToRankOf(propagated);
    var roundsFinished = roundsFinishedOf(propagated);
    // Before the first round of a match starts the room sits in the lobby;
    // once cards are dealt it's round 1 even though nothing has finished yet.
    var inLobby = state.gameState !== null && "Initialize" in state.gameState;
    var parts = [
        rated ? "Rated match" : "Unrated match",
        "first to rank ".concat(firstToRank),
        roundsFinished > 0 || !inLobby
            ? "round ".concat(roundsFinished + 1)
            : "not started",
    ];
    if (oneVsOne) {
        parts.push("1v1 ladder");
    }
    return (react.createElement("div", { className: classnames_default()("rated-banner", {
            rated: rated,
            unrated: !rated,
        }), title: rated
            ? "This ".concat(oneVsOne ? "1v1" : "team", " match is rated.")
            : "This match does not affect ratings." }, parts.join(" · ")));
};
/* harmony default export */ const src_RatedBanner = (RatedBanner);

;// ./src/GameMode.tsx

var GameModeE = function (props) {
    var rules = (react.createElement("a", { href: "rules.html", target: "_blank" }, "rules"));
    if (props.gameMode === "Tractor") {
        return (react.createElement("span", null,
            "\u5347\u7EA7 / ",
            react.createElement("span", { className: "red" }, "Tractor"),
            " (",
            rules,
            ")"));
    }
    else {
        return (react.createElement("span", null,
            "\u627E\u670B\u53CB / ",
            react.createElement("span", { className: "red" }, "Finding Friends"),
            " (",
            rules,
            ")"));
    }
};
/* harmony default export */ const GameMode = (GameModeE);

;// ./src/IconButton.tsx
var IconButton_makeTemplateObject = (undefined && undefined.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var IconButton_assign = (undefined && undefined.__assign) || function () {
    IconButton_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return IconButton_assign.apply(this, arguments);
};


var Button = styled_components_browser_esm/* default */.Ay.button(IconButton_templateObject_1 || (IconButton_templateObject_1 = IconButton_makeTemplateObject(["\n  outline: none;\n  padding: 0;\n  margin: 0;\n  border: 0;\n  background-color: transparent;\n  transition:\n    opacity 100ms ease-in-out,\n    color 150ms ease-in-out,\n    transform 100ms ease-in-out;\n  color: #111;\n  &:hover {\n    color: #666;\n  }\n"], ["\n  outline: none;\n  padding: 0;\n  margin: 0;\n  border: 0;\n  background-color: transparent;\n  transition:\n    opacity 100ms ease-in-out,\n    color 150ms ease-in-out,\n    transform 100ms ease-in-out;\n  color: #111;\n  &:hover {\n    color: #666;\n  }\n"])));
var IconButton = function (props) {
    return react.createElement(Button, IconButton_assign({ className: "icon-button" }, props));
};
/* harmony default export */ const src_IconButton = (IconButton);
var IconButton_templateObject_1;

;// ./src/icons/BarChart.tsx

var BarChart = function (_a) {
    var _b = _a.width, width = _b === void 0 ? "100%" : _b;
    return (react.createElement("svg", { focusable: "false", role: "img", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 16 16", fill: "currentColor", width: width },
        react.createElement("rect", { width: "4", height: "5", x: "1", y: "10", rx: "1" }),
        react.createElement("rect", { width: "4", height: "9", x: "6", y: "6", rx: "1" }),
        react.createElement("rect", { width: "4", height: "14", x: "11", y: "1", rx: "1" })));
};
/* harmony default export */ const icons_BarChart = (BarChart);

;// ./src/GameStatisticsPane.tsx
var GameStatisticsPane_makeTemplateObject = (undefined && undefined.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};


var GameStatisticsPane_Row = styled_components_browser_esm/* default */.Ay.div(GameStatisticsPane_templateObject_1 || (GameStatisticsPane_templateObject_1 = GameStatisticsPane_makeTemplateObject(["\n  display: table-row;\n  line-height: 23px;\n"], ["\n  display: table-row;\n  line-height: 23px;\n"])));
var GameStatisticsPane_LabelCell = styled_components_browser_esm/* default */.Ay.div(GameStatisticsPane_templateObject_2 || (GameStatisticsPane_templateObject_2 = GameStatisticsPane_makeTemplateObject(["\n  display: table-cell;\n  padding-right: 2em;\n  font-weight: bold;\n"], ["\n  display: table-cell;\n  padding-right: 2em;\n  font-weight: bold;\n"])));
var GameStatisticsPane_Cell = styled_components_browser_esm/* default */.Ay.div(GameStatisticsPane_templateObject_3 || (GameStatisticsPane_templateObject_3 = GameStatisticsPane_makeTemplateObject(["\n  display: table-cell;\n"], ["\n  display: table-cell;\n"])));
var percentage = function (numerator, denominator) {
    if (denominator > 0) {
        return ((numerator / denominator) * 100).toFixed(2) + "%";
    }
    return "n/a";
};
var ranksPerGame = function (ranks, numGames) {
    if (numGames > 0) {
        return (ranks / numGames).toFixed(3);
    }
    return "n/a";
};
var GameStatisticsRow = function (_a) {
    var label = _a.label, numPlayed = _a.numPlayed, numWon = _a.numWon;
    return (react.createElement(GameStatisticsPane_Row, null,
        react.createElement(GameStatisticsPane_LabelCell, null, label),
        react.createElement(GameStatisticsPane_Cell, null, numPlayed),
        react.createElement(GameStatisticsPane_Cell, null, numWon),
        react.createElement(GameStatisticsPane_Cell, null, percentage(numWon, numPlayed))));
};
var GameStatisticsPane = function (props) {
    var gameStatistics = props.gameStatistics;
    var gamesPlayedAsAttacking = gameStatistics.gamesPlayed - gameStatistics.gamesPlayedAsDefending;
    var gamesWonAsAttacking = gameStatistics.gamesWon - gameStatistics.gamesWonAsDefending;
    return (react.createElement("div", { className: "gameStatistics" },
        react.createElement("h3", null, "win statistics"),
        react.createElement("div", { style: { display: "table" } },
            react.createElement(GameStatisticsPane_Row, null,
                react.createElement(GameStatisticsPane_Cell, null),
                react.createElement(GameStatisticsPane_LabelCell, null, "played"),
                react.createElement(GameStatisticsPane_LabelCell, null, "won"),
                react.createElement(GameStatisticsPane_LabelCell, null, "percentage")),
            react.createElement(GameStatisticsRow, { label: "attacking", numPlayed: gamesPlayedAsAttacking, numWon: gamesWonAsAttacking }),
            react.createElement(GameStatisticsRow, { label: "defending", numPlayed: gameStatistics.gamesPlayedAsDefending, numWon: gameStatistics.gamesWonAsDefending }),
            react.createElement(GameStatisticsRow, { label: "as landlord", numPlayed: gameStatistics.gamesPlayedAsLandlord, numWon: gameStatistics.gamesWonAsLandlord }),
            react.createElement(GameStatisticsRow, { label: "total", numPlayed: gameStatistics.gamesPlayed, numWon: gameStatistics.gamesWon })),
        react.createElement("h3", null, "rank up statistics"),
        react.createElement("div", { style: { display: "table" } },
            react.createElement(GameStatisticsPane_Row, null,
                react.createElement(GameStatisticsPane_LabelCell, null, "ranks/game"),
                react.createElement(GameStatisticsPane_Cell, null, ranksPerGame(gameStatistics.ranksUp, gameStatistics.gamesPlayed))),
            react.createElement(GameStatisticsPane_Row, null,
                react.createElement(GameStatisticsPane_LabelCell, null, "ranks/win"),
                react.createElement(GameStatisticsPane_Cell, null, ranksPerGame(gameStatistics.ranksUp, gameStatistics.gamesWon))))));
};
/* harmony default export */ const src_GameStatisticsPane = (GameStatisticsPane);
var GameStatisticsPane_templateObject_1, GameStatisticsPane_templateObject_2, GameStatisticsPane_templateObject_3;

;// ./src/GameStatisticsButton.tsx






var contentStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
};
var GameStatisticsButton = function () {
    var _a = react.useState(false), modalOpen = _a[0], setModalOpen = _a[1];
    var state = react.useContext(AppStateContext).state;
    return (react.createElement(react.Fragment, null,
        react.createElement(src_IconButton, { style: { paddingLeft: "10px" }, onClick: function () { return setModalOpen(true); } },
            react.createElement(icons_BarChart, { width: "2em" })),
        react.createElement((lib_default()), { isOpen: modalOpen, onRequestClose: function () { return setModalOpen(false); }, shouldCloseOnOverlayClick: true, shouldCloseOnEsc: true, style: { content: contentStyle } },
            react.createElement(src_GameStatisticsPane, { gameStatistics: state.gameStatistics }))));
};
/* harmony default export */ const src_GameStatisticsButton = (GameStatisticsButton);

;// ./src/icons/Gear.tsx

var Gear = function (_a) {
    var _b = _a.width, width = _b === void 0 ? "100%" : _b;
    return (react.createElement("svg", { focusable: "false", role: "img", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 512 512", width: width },
        react.createElement("path", { fill: "currentcolor", d: "M487.4 315.7l-42.6-24.6c4.3-23.2 4.3-47 0-70.2l42.6-24.6c4.9-2.8 7.1-8.6 5.5-14-11.1-35.6-30-67.8-54.7-94.6-3.8-4.1-10-5.1-14.8-2.3L380.8 110c-17.9-15.4-38.5-27.3-60.8-35.1V25.8c0-5.6-3.9-10.5-9.4-11.7-36.7-8.2-74.3-7.8-109.2 0-5.5 1.2-9.4 6.1-9.4 11.7V75c-22.2 7.9-42.8 19.8-60.8 35.1L88.7 85.5c-4.9-2.8-11-1.9-14.8 2.3-24.7 26.7-43.6 58.9-54.7 94.6-1.7 5.4.6 11.2 5.5 14L67.3 221c-4.3 23.2-4.3 47 0 70.2l-42.6 24.6c-4.9 2.8-7.1 8.6-5.5 14 11.1 35.6 30 67.8 54.7 94.6 3.8 4.1 10 5.1 14.8 2.3l42.6-24.6c17.9 15.4 38.5 27.3 60.8 35.1v49.2c0 5.6 3.9 10.5 9.4 11.7 36.7 8.2 74.3 7.8 109.2 0 5.5-1.2 9.4-6.1 9.4-11.7v-49.2c22.2-7.9 42.8-19.8 60.8-35.1l42.6 24.6c4.9 2.8 11 1.9 14.8-2.3 24.7-26.7 43.6-58.9 54.7-94.6 1.5-5.5-.7-11.3-5.6-14.1zM256 336c-44.1 0-80-35.9-80-80s35.9-80 80-80 80 35.9 80 80-35.9 80-80 80z" })));
};
/* harmony default export */ const icons_Gear = (Gear);

;// ./src/chatFilter.ts
/// The compiled filter, null for none, or "invalid" for a bad expression.
/// Every non-empty line of `filter` is a pattern of its own; a chat line is
/// hidden when it matches any of them. Matching ignores case.
var chatFilterRegex = function (filter) {
    var patterns = filter.split("\n").filter(function (p) { return p.trim() !== ""; });
    if (patterns.length === 0) {
        return null;
    }
    try {
        return new RegExp(patterns.map(function (p) { return "(?:".concat(p, ")"); }).join("|"), "i");
    }
    catch (_a) {
        return "invalid";
    }
};
/// The text the filter is matched against: `player: message`.
var chatLine = function (m) {
    return "".concat(m.from_game ? "GAME" : m.from, ": ").concat(m.message);
};
/// Whether the chat shows `m` under `filter` (an invalid one hides nothing).
var passesChatFilter = function (filter, m) {
    return filter === null || filter === "invalid" || !filter.test(chatLine(m));
};
/// The lines the chat shows. With `notice`, each run of hidden lines becomes
/// one `blocked` item ("GAME: 2 blocked messages"); otherwise they vanish.
var visibleChat = function (messages, filter, notice) {
    var items = [];
    messages.forEach(function (message, index) {
        if (passesChatFilter(filter, message)) {
            items.push({ message: message, index: index });
            return;
        }
        var last = items[items.length - 1];
        if (!notice) {
            return;
        }
        if (last !== undefined && "blocked" in last) {
            last.blocked += 1;
        }
        else {
            items.push({ blocked: 1, index: index });
        }
    });
    return items;
};

// EXTERNAL MODULE: ./node_modules/react-color/es/index.js + 218 modules
var es = __webpack_require__(5189);
;// ./src/SettingsPane.tsx
var SettingsPane_makeTemplateObject = (undefined && undefined.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var SettingsPane_assign = (undefined && undefined.__assign) || function () {
    SettingsPane_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return SettingsPane_assign.apply(this, arguments);
};
var SettingsPane_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var SettingsPane_generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};






var Picker = react.lazy(function () { return SettingsPane_awaiter(void 0, void 0, void 0, function () { return SettingsPane_generator(this, function (_a) {
    switch (_a.label) {
        case 0: return [4 /*yield*/, Promise.resolve(/* import() */).then(__webpack_require__.bind(__webpack_require__, 4063))];
        case 1: return [2 /*return*/, _a.sent()];
    }
}); }); });
var SettingsPane_Row = styled_components_browser_esm/* default */.Ay.div(SettingsPane_templateObject_1 || (SettingsPane_templateObject_1 = SettingsPane_makeTemplateObject(["\n  display: table-row;\n  line-height: 23px;\n"], ["\n  display: table-row;\n  line-height: 23px;\n"])));
var SettingsPane_LabelCell = styled_components_browser_esm/* default */.Ay.div(SettingsPane_templateObject_2 || (SettingsPane_templateObject_2 = SettingsPane_makeTemplateObject(["\n  display: table-cell;\n  padding-right: 2em;\n"], ["\n  display: table-cell;\n  padding-right: 2em;\n"])));
var SettingsPane_Cell = styled_components_browser_esm/* default */.Ay.div(SettingsPane_templateObject_3 || (SettingsPane_templateObject_3 = SettingsPane_makeTemplateObject(["\n  display: table-cell;\n"], ["\n  display: table-cell;\n"])));
var SettingsPane = function (props) {
    var settings = props.settings;
    var makeChangeHandler = function (partialSettings) { return function () {
        var newSettings = SettingsPane_assign(SettingsPane_assign({}, props.settings), partialSettings);
        props.onChangeSettings(newSettings);
    }; };
    var _a = react.useState(""), link = _a[0], setLink = _a[1];
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var setChatLink = function (event) {
        event.preventDefault();
        if (link.length > 0) {
            send({ Action: { SetChatLink: link } });
        }
        else {
            send({ Action: { SetChatLink: null } });
        }
        setLink("");
    };
    var editor = (react.createElement("div", { style: { marginBottom: "15px" } },
        react.createElement("input", { type: "text", style: { width: "150px" }, value: link, onChange: function (evt) {
                evt.preventDefault();
                setLink(evt.target.value);
            }, placeholder: "https://... link to voice chat" }),
        react.createElement("input", { type: "button", onClick: setChatLink, value: "set" })));
    return (react.createElement("div", { className: "settings" },
        react.createElement("div", { style: { display: "table" } },
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "four-color mode"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "four-color-mode", type: "checkbox", checked: settings.fourColor, onChange: makeChangeHandler({ fourColor: !settings.fourColor }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "dark mode"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "dark-mode", type: "checkbox", checked: settings.darkMode, onChange: makeChangeHandler({ darkMode: !settings.darkMode }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "use SVG cards"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "svg-cards", type: "checkbox", checked: settings.svgCards, onChange: makeChangeHandler({ svgCards: !settings.svgCards }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "always show card labels"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "show-card-labels", type: "checkbox", checked: settings.showCardLabels, onChange: makeChangeHandler({
                            showCardLabels: !settings.showCardLabels,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "icon on point cards"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement(EmojiPicker, { value: settings.pointCardIcon, setEmoji: function (emoji) {
                            makeChangeHandler({
                                pointCardIcon: emoji,
                            })();
                        }, setDefault: makeChangeHandler({
                            pointCardIcon: DEFAULT_POINT_CARD_ICON,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "icon on trump cards"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement(EmojiPicker, { value: settings.trumpCardIcon, setEmoji: function (emoji) {
                            makeChangeHandler({
                                trumpCardIcon: emoji,
                            })();
                        }, setDefault: makeChangeHandler({
                            trumpCardIcon: DEFAULT_TRUMP_CARD_ICON,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "show last trick"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "show-last-trick", type: "checkbox", checked: settings.showLastTrick, onChange: makeChangeHandler({
                            showLastTrick: !settings.showLastTrick,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "beep on turn"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "beep-on-turn", type: "checkbox", checked: settings.beepOnTurn, onChange: makeChangeHandler({ beepOnTurn: !settings.beepOnTurn }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "reverse card order (in hand)"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "reverse-card-order", type: "checkbox", checked: settings.reverseCardOrder, onChange: makeChangeHandler({
                            reverseCardOrder: !settings.reverseCardOrder,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "separate cards by effective suit (in hand)"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "separate-cards-by-suit", type: "checkbox", checked: settings.separateCardsBySuit, onChange: makeChangeHandler({
                            separateCardsBySuit: !settings.separateCardsBySuit,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "disable suit highlights"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "disable-suit-highlights", type: "checkbox", checked: settings.disableSuitHighlights, onChange: makeChangeHandler({
                            disableSuitHighlights: !settings.disableSuitHighlights,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "unset auto-play if winner changes"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "unset-auto-play-when-winner-changes", type: "checkbox", checked: settings.unsetAutoPlayWhenWinnerChanges, onChange: makeChangeHandler({
                            unsetAutoPlayWhenWinnerChanges: !settings.unsetAutoPlayWhenWinnerChanges,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "show tricks in player order"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "show-trick-in-player-order", type: "checkbox", checked: settings.showTrickInPlayerOrder, onChange: makeChangeHandler({
                            showTrickInPlayerOrder: !settings.showTrickInPlayerOrder,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "suit color overrides"),
                react.createElement(SettingsPane_Cell, null, settings.svgCards ? ("disabled with SVG cards") : (react.createElement(SuitOverrides, { suitColors: settings.suitColorOverrides, setSuitColors: function (newOverrides) {
                        return props.onChangeSettings(SettingsPane_assign(SettingsPane_assign({}, props.settings), { suitColorOverrides: newOverrides }));
                    } })))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "play sound when drawing card"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "play-sound-when-drawing-card", type: "checkbox", checked: settings.playDrawCardSound, onChange: makeChangeHandler({
                            playDrawCardSound: !settings.playDrawCardSound,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "show debugging information"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "show-debug-info", type: "checkbox", checked: settings.showDebugInfo, onChange: makeChangeHandler({
                            showDebugInfo: !settings.showDebugInfo,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "show player name in title bar"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "show-player-name", type: "checkbox", checked: settings.showPlayerName, onChange: makeChangeHandler({
                            showPlayerName: !settings.showPlayerName,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "hide chat box"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "hide-chat-box", type: "checkbox", checked: settings.hideChatBox, onChange: makeChangeHandler({
                            hideChatBox: !settings.hideChatBox,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "block chat lines matching the filter below"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "chat-filter-enabled", type: "checkbox", checked: settings.chatFilterEnabled, onChange: makeChangeHandler({
                            chatFilterEnabled: !settings.chatFilterEnabled,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "hide chat lines matching (regex, one per line)"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("textarea", { name: "chat-filter", rows: 5, style: { width: "60em", maxWidth: "100%" }, placeholder: "one regex per line, e.g.\n^alice:\nlol", value: settings.chatFilter, onChange: function (evt) {
                            return props.onChangeSettings(SettingsPane_assign(SettingsPane_assign({}, props.settings), { chatFilter: evt.target.value }));
                        } }),
                    chatFilterRegex(settings.chatFilter) === "invalid" ? (react.createElement("div", null, "not a valid regular expression")) : null)),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "show \"N blocked messages\" for hidden lines"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "show-blocked-notice", type: "checkbox", checked: settings.showBlockedNotice, onChange: makeChangeHandler({
                            showBlockedNotice: !settings.showBlockedNotice,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "show points bar above the game (rather than below)"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("input", { name: "show-points-above-game", type: "checkbox", checked: settings.showPointsAboveGame, onChange: makeChangeHandler({
                            showPointsAboveGame: !settings.showPointsAboveGame,
                        }) }))),
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "autodraw speed"),
                react.createElement(SettingsPane_Cell, null,
                    react.createElement("select", { value: settings.autodrawSpeedMs !== null
                            ? settings.autodrawSpeedMs
                            : "", onChange: function (e) {
                            return makeChangeHandler({
                                autodrawSpeedMs: parseInt(e.target.value),
                            })();
                        } },
                        react.createElement("option", { value: "50" }, "fast (default)"),
                        react.createElement("option", { value: "250" }, "medium"),
                        react.createElement("option", { value: "500" }, "slow"))))),
        react.createElement("hr", null),
        react.createElement("div", { style: { display: "table" } },
            react.createElement(SettingsPane_Row, null,
                react.createElement(SettingsPane_LabelCell, null, "chat link"),
                react.createElement(SettingsPane_Cell, null, editor)))));
};
var SuitOverrides = function (props) {
    var suits = ["♢", "♡", "♤", "♧", "🃟", "🃏"];
    var labels = ["♦", "♥", "♠", "♣", "LJ", "HJ"];
    return (react.createElement(react.Fragment, null,
        suits.map(function (suit, idx) { return (react.createElement(SuitColorPicker, { key: suit, suit: suit, label: labels[idx], suitColor: props.suitColors[suit], setSuitColor: function (color) {
                var n = SettingsPane_assign({}, props.suitColors);
                n[suit] = color;
                props.setSuitColors(n);
            } })); }),
        react.createElement("button", { className: "normal", onClick: function (evt) {
                evt.preventDefault();
                props.setSuitColors({});
            } }, "reset")));
};
var SuitColorPicker = function (props) {
    var _a = react.useState(false), showPicker = _a[0], setShowPicker = _a[1];
    return (react.createElement(react.Fragment, null,
        react.createElement("span", { className: props.suit, style: { color: props.suitColor, cursor: "pointer" }, onClick: function () { return setShowPicker(true); } }, props.label),
        showPicker ? (react.createElement("div", { style: { position: "absolute" } },
            react.createElement("div", { style: { position: "fixed", top: 0, left: 0, right: 0, bottom: 0 }, onClick: function () { return setShowPicker(false); } }),
            react.createElement(es/* CompactPicker */.WU, { color: props.suitColor, onChangeComplete: function (c) { return props.setSuitColor(c.hex); } }))) : null));
};
var EmojiPicker = function (props) {
    var _a = react.useState(false), showPicker = _a[0], setShowPicker = _a[1];
    return (react.createElement(react.Fragment, null,
        react.createElement("span", null, props.value),
        !showPicker && (react.createElement("button", { className: "normal", onClick: function () { return setShowPicker(true); } }, "pick")),
        showPicker && (react.createElement("button", { className: "normal", onClick: function () { return setShowPicker(false); } }, "hide")),
        react.createElement("button", { className: "normal", onClick: props.setDefault }, "reset"),
        props.value !== "" && (react.createElement("button", { className: "normal", onClick: function () { return props.setEmoji(""); } }, "no icon")),
        showPicker && (react.createElement(react.Suspense, { fallback: "..." },
            react.createElement(Picker, { onEmojiClick: function (emoji) {
                    props.setEmoji(emoji.emoji);
                } })))));
};
/* harmony default export */ const src_SettingsPane = (SettingsPane);
var SettingsPane_templateObject_1, SettingsPane_templateObject_2, SettingsPane_templateObject_3;

;// ./src/SettingsButton.tsx







var SettingsButton_contentStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "80%",
    transform: "translate(-50%, -50%)",
};
var SettingsButton = function () {
    var _a = react.useState(false), modalOpen = _a[0], setModalOpen = _a[1];
    var _b = react.useContext(AppStateContext), state = _b.state, updateState = _b.updateState;
    return (react.createElement(react.Fragment, null,
        react.createElement(react_tooltip_min/* Tooltip */.m_, { id: "settingsTip", place: "top" }),
        react.createElement(src_IconButton, { onClick: function () { return setModalOpen(true); }, "data-tooltip-id": "settingsTip", "data-tooltip-content": "Change user interface settings" },
            react.createElement(icons_Gear, { width: "2em" })),
        react.createElement((lib_default()), { isOpen: modalOpen, onRequestClose: function () { return setModalOpen(false); }, shouldCloseOnOverlayClick: true, shouldCloseOnEsc: true, style: { content: SettingsButton_contentStyle } },
            react.createElement(src_SettingsPane, { settings: state.settings, onChangeSettings: function (settings) { return updateState({ settings: settings }); } }))));
};
/* harmony default export */ const src_SettingsButton = (SettingsButton);

;// ./src/Header.tsx




var Header = function (props) { return (react.createElement("div", null,
    react.createElement("h1", null,
        react.createElement(GameMode, { gameMode: props.gameMode }),
        "\u00A0",
        react.createElement(src_SettingsButton, null),
        react.createElement(src_GameStatisticsButton, null)),
    props.chatLink !== undefined && props.chatLink !== null ? (react.createElement("p", null,
        "Join the chat at",
        " ",
        react.createElement("a", { href: props.chatLink, target: "_blank", rel: "noreferrer" }, props.chatLink))) : null)); };
/* harmony default export */ const src_Header = (Header);

;// ./src/MovePlayerButton.tsx
var MovePlayerButton_spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};


function MovePlayerButton(relative, children) {
    var component = function (props) {
        var players = props.players, player = props.player;
        var send = react.useContext(WebsocketProvider_WebsocketContext).send;
        var movePlayer = function () {
            var index = players.findIndex(function (p) { return p === player; });
            var newIndex = (index + relative) % players.length;
            var withoutPlayer = players.filter(function (p) { return p !== player; });
            var newPlayers = MovePlayerButton_spreadArray(MovePlayerButton_spreadArray(MovePlayerButton_spreadArray([], withoutPlayer.slice(0, newIndex), true), [
                player
            ], false), withoutPlayer.slice(newIndex, withoutPlayer.length), true);
            send({ Action: { ReorderPlayers: newPlayers.map(function (p) { return p.id; }) } });
        };
        return (react.createElement("button", { onClick: movePlayer, disabled: props.disabled }, children));
    };
    component.displayName = "MovePlayerButton";
    return component;
}
var MovePlayerLeft = MovePlayerButton(-1, "<");
var MovePlayerRight = MovePlayerButton(1, ">");
var MovePlayerUp = MovePlayerButton(-1, "↑");
var MovePlayerDown = MovePlayerButton(1, "↓");

;// ./src/AccountPage.tsx


/// The link to another account page. The base URL is the page itself, so a
/// bare hash is enough.
var accountHref = function (username) {
    return "#user/".concat(encodeURIComponent(username));
};
/// `#matches` (everyone's) or `#matches/<username>`.
var matchesHref = function (username) {
    return username === undefined
        ? "#matches"
        : "#matches/".concat(encodeURIComponent(username));
};
var ladderName = api/* ladderName */.UC;
/// `47 (68.12%)`, or just `0` when there is nothing to take a percentage of.
var withPercent = function (count, total) {
    return total > 0 ? "".concat(count, " (").concat(((count / total) * 100).toFixed(2), "%)") : "".concat(count);
};
/// `+0.0776 (won +1.0965, lost −0.9068)`: the net levels per round against the
/// other side, then the average gain in rounds won and the average the other
/// side gained in rounds lost.
var averageRankChange = function (s) {
    var _a;
    var conceded = (_a = s.levels_conceded) !== null && _a !== void 0 ? _a : 0;
    var lost = s.rounds - s.rounds_won;
    if (s.rounds === 0) {
        return "0";
    }
    var signed = function (x) {
        return "".concat(x < 0 ? "−" : "+").concat(Math.abs(x).toFixed(4));
    };
    var net = (s.levels_gained - conceded) / s.rounds;
    var gain = s.rounds_won > 0 ? s.levels_gained / s.rounds_won : 0;
    var loss = lost > 0 ? conceded / lost : 0;
    return "".concat(signed(net), " (won ").concat(signed(gain), ", lost ").concat(signed(-loss), ")");
};
var Ladders = function (props) { return (react.createElement("table", { className: "leaderboard-table account-ladders" },
    react.createElement("thead", null,
        react.createElement("tr", null,
            react.createElement("th", null, "Ladder"),
            react.createElement("th", null, "Rating"),
            react.createElement("th", null, "Matches"),
            react.createElement("th", null, "W\u2013L\u2013D"))),
    react.createElement("tbody", null, ["team", "1v1", "ddz"].map(function (mode) {
        var _a;
        var rating = props.ratings[mode];
        return (react.createElement("tr", { key: mode },
            react.createElement("td", null, ladderName(mode)),
            react.createElement("td", null, api/* formatRating */.Xq(rating)),
            react.createElement("td", null, (_a = rating === null || rating === void 0 ? void 0 : rating.matches) !== null && _a !== void 0 ? _a : 0),
            react.createElement("td", null, api/* formatWinLossDraw */.po(rating))));
    })))); };
var Stats = function (props) {
    var s = props.stats;
    var rows = [
        ["Rounds played", "".concat(s.rounds)],
        ["Rounds won", withPercent(s.rounds_won, s.rounds)],
        [
            "Rounds defending",
            "".concat(s.defender_rounds, " (won ").concat(withPercent(s.defender_wins, s.defender_rounds), ")"),
        ],
        [
            "Rounds as the landlord",
            "".concat(s.landlord_rounds, " (won ").concat(withPercent(s.landlord_wins, s.landlord_rounds), ")"),
        ],
        ["Levels gained", "".concat(s.levels_gained)],
        ["Average rank G/L", averageRankChange(s)],
        ["Matches played", "".concat(s.matches)],
        [
            "Matches won / lost / drawn",
            "".concat(s.matches_won, " / ").concat(s.matches_lost, " / ").concat(s.matches_drawn),
        ],
        ["Rated matches", "".concat(s.rated_matches)],
    ];
    return (react.createElement("table", { className: "leaderboard-table account-stats" },
        react.createElement("tbody", null, rows.map(function (_a) {
            var label = _a[0], value = _a[1];
            return (react.createElement("tr", { key: label },
                react.createElement("td", null, label),
                react.createElement("td", null, value)));
        }))));
};
var DdzStats = function (props) {
    var s = props.stats;
    var rows = [
        ["Rounds played", "".concat(s.rounds)],
        ["Rounds won", withPercent(s.rounds_won, s.rounds)],
        [
            "Rounds as the landlord",
            "".concat(s.landlord_rounds, " (won ").concat(withPercent(s.landlord_wins, s.landlord_rounds), ")"),
        ],
        ["Points", api/* formatDelta */.CW(s.levels_gained)],
        [
            "Points per round",
            s.rounds > 0
                ? "".concat(s.levels_gained < 0 ? "−" : "+").concat(Math.abs(s.levels_gained / s.rounds).toFixed(2))
                : "0",
        ],
        ["Matches played", "".concat(s.matches)],
        [
            "Matches 1st / 2nd / 3rd",
            "".concat(s.matches_won, " / ").concat(s.matches_drawn, " / ").concat(s.matches_lost),
        ],
        ["Rated matches", "".concat(s.rated_matches)],
    ];
    return (react.createElement("table", { className: "leaderboard-table account-stats" },
        react.createElement("tbody", null, rows.map(function (_a) {
            var label = _a[0], value = _a[1];
            return (react.createElement("tr", { key: label },
                react.createElement("td", null, label),
                react.createElement("td", null, value)));
        }))));
};
/// `, 1520 +20`: the rating after the match and the change, the sign green,
/// red or gray as the change is positive, negative or zero. Nothing for a
/// match that did not move ratings.
var RatingChange = function (props) {
    var _a = props.player, before = _a.rating_before, after = _a.rating_after;
    if (before === null ||
        before === undefined ||
        after === null ||
        after === undefined) {
        return null;
    }
    var delta = after - before;
    var kind = delta > 0 ? "up" : delta < 0 ? "down" : "flat";
    return (react.createElement(react.Fragment, null,
        ", ",
        after,
        " ",
        react.createElement("span", { className: "rating-delta rating-delta-".concat(kind) },
            delta < 0 ? "−" : "+",
            Math.abs(delta))));
};
/// One finished match. With `username`, that player is highlighted (any of
/// `accounts` on a bot's page).
var Match = function (props) {
    var _a, _b;
    var match = props.match, username = props.username, accounts = props.accounts;
    var ddz = match.mode === "ddz";
    var ratedLabel = !match.rated
        ? "unrated"
        : match.rating_applied === false
            ? "rated (ratings were not applied)"
            : "rated";
    return (react.createElement("li", { className: "account-match" },
        react.createElement("div", { className: "account-match-header" },
            react.createElement("strong", null, api/* formatDate */.Yq(match.finished_at)),
            " · ",
            ladderName(match.mode),
            " · ",
            ratedLabel,
            ddz ? null : (react.createElement(react.Fragment, null,
                " · ",
                "first to rank ",
                match.first_to_rank)),
            " · ",
            match.rounds === 1 ? "1 round" : "".concat(match.rounds, " rounds"),
            ((_a = match.replays) !== null && _a !== void 0 ? _a : []).length > 0 ? (react.createElement(react.Fragment, null,
                " · ",
                "replays",
                " ",
                ((_b = match.replays) !== null && _b !== void 0 ? _b : []).map(function (id, i) { return (react.createElement(react.Fragment, { key: id },
                    i > 0 ? " " : null,
                    react.createElement("a", { href: "#replay/".concat(id) }, i + 1))); }))) : null),
        react.createElement("ul", { className: "account-match-players" }, match.players.map(function (p) { return (react.createElement("li", { key: p.username, className: p.username === username || (accounts === null || accounts === void 0 ? void 0 : accounts.includes(p.username))
                ? "me"
                : undefined },
            ddz ? (react.createElement(react.Fragment, null,
                p.final_rank,
                ".",
                " ",
                react.createElement("a", { href: accountHref(p.username) }, p.username),
                " ",
                api/* formatDelta */.CW(p.levels))) : (react.createElement(react.Fragment, null,
                react.createElement("a", { href: accountHref(p.username) }, p.username),
                " \u2014 rank",
                " ",
                p.final_rank)),
            react.createElement(RatingChange, { player: p }))); }))));
};
/// The `#user/<username>` route: one account's ratings, statistics and
/// recent matches, from `GET /api/users/:username`.
var AccountPage = function (props) {
    var username = props.username;
    var _a = react.useState(null), profile = _a[0], setProfile = _a[1];
    var _b = react.useState(true), loading = _b[0], setLoading = _b[1];
    var _c = react.useState(false), notFound = _c[0], setNotFound = _c[1];
    var _d = react.useState(null), error = _d[0], setError = _d[1];
    react.useEffect(function () {
        var cancelled = false;
        setLoading(true);
        setNotFound(false);
        setError(null);
        setProfile(null);
        api/* fetchProfile */.eO(username).then(function (p) {
            if (!cancelled) {
                setProfile(p);
                setLoading(false);
            }
        }, function (e) {
            if (cancelled) {
                return;
            }
            if (e instanceof api/* ApiError */.hD && e.status === 404) {
                setNotFound(true);
            }
            else {
                setError(api/* errorMessage */.gJ(e));
            }
            setLoading(false);
        });
        return function () {
            cancelled = true;
        };
    }, [username]);
    var body;
    if (loading) {
        body = react.createElement("p", { className: "auth-hint" }, "Loading\u2026");
    }
    else if (notFound) {
        body = (react.createElement("p", { className: "auth-error" },
            "No such user: nobody plays here under the name",
            " ",
            react.createElement("strong", null, username),
            "."));
    }
    else if (profile === null) {
        body = (react.createElement("p", { className: "auth-error" },
            "Could not load this account: ", error !== null && error !== void 0 ? error : "unknown error"));
    }
    else {
        body = (react.createElement(react.Fragment, null,
            react.createElement("h2", null, profile.username),
            react.createElement("p", { className: "auth-hint" },
                "Member since ",
                api/* formatDate */.Yq(profile.created_at)),
            react.createElement("h3", null, "Ladders"),
            react.createElement(Ladders, { ratings: profile.ratings }),
            react.createElement("h3", null, "Statistics"),
            react.createElement("p", { className: "auth-hint" },
                "Every finished round and match counts here",
                profile.accounts === undefined ? ", except games with Claude" : "",
                "; the ladders above only count rated matches."),
            react.createElement(Stats, { stats: profile.stats }),
            profile.ddz_stats !== undefined && profile.ddz_stats.matches > 0 ? (react.createElement(react.Fragment, null,
                react.createElement("h3", null, "Fight the Landlord"),
                react.createElement(DdzStats, { stats: profile.ddz_stats }))) : null,
            react.createElement("h3", null, "Recent matches"),
            profile.recent_matches.length === 0 ? (react.createElement("p", { className: "auth-hint" }, "No finished matches yet.")) : (react.createElement("ul", { className: "account-matches" }, profile.recent_matches.map(function (m) { return (react.createElement(Match, { key: m.match_id, match: m, username: profile.username, accounts: profile.accounts })); }))),
            react.createElement("p", null,
                react.createElement("a", { href: matchesHref(profile.username) }, "All matches"))));
    }
    return (react.createElement("div", { className: "game account-page" },
        react.createElement("p", null,
            react.createElement("a", { href: "#" }, "\u2190 Back to the lobby")),
        body));
};
/* harmony default export */ const src_AccountPage = (AccountPage);

;// ./src/Players.tsx







/// " (1512)"; "" when the rating is not known (nobody has sent us the
/// room's ratings yet).
var ratingSuffix = function (rating) {
    if (rating === undefined || rating === null) {
        return "";
    }
    return " (".concat(rating.rating, ")");
};
/// The 1v1 second seat "alice (2)" is rated as the user "alice".
var seatUsername = function (seatName) {
    return seatName.replace(/ \(2\)$/, "");
};
var Players = function (props) {
    var _a, _b, _c;
    var players = props.players, observers = props.observers, landlord = props.landlord, landlords_team = props.landlords_team, movable = props.movable, movableDisabled = props.movableDisabled, next = props.next, name = props.name;
    var phone = usePhone();
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var state = react.useContext(AppStateContext).state;
    var ratings = (_a = state.roomRatings) === null || _a === void 0 ? void 0 : _a.ratings;
    // Every seat this connection controls counts as "you" (two in 1v1 rooms).
    var ownNames = new Set((_c = (_b = state.seats) === null || _b === void 0 ? void 0 : _b.names) !== null && _c !== void 0 ? _c : []);
    ownNames.add(name);
    var ratingFor = function (p) {
        var _a;
        return ratings === undefined || ratings === null
            ? undefined
            : ((_a = ratings[p.name]) !== null && _a !== void 0 ? _a : ratings[seatUsername(p.name)]);
    };
    var makeDescriptor = function (p) {
        var _a;
        var rating = ratingSuffix(ratingFor(p));
        // The account page is a hash route on this very page, so a bare hash is
        // enough; open it in a new tab so nobody loses their seat.
        var nameLink = (react.createElement("a", { key: "name-".concat(p.id), href: accountHref(seatUsername(p.name)), target: "_blank", rel: "noreferrer", title: "".concat(seatUsername(p.name), "'s account page") }, p.name));
        if (props.hideRank === true) {
            var score = (_a = props.scores) === null || _a === void 0 ? void 0 : _a[p.id];
            return [nameLink, score === undefined ? rating : "".concat(rating, " ").concat(score)];
        }
        if (p.metalevel <= 1) {
            return [nameLink, "".concat(rating, " (rank ").concat(p.level, ")")];
        }
        else {
            return [
                nameLink,
                "".concat(rating, " (rank ").concat(p.level),
                react.createElement("sup", { key: "meta-".concat(p.id) }, p.metalevel),
                ")",
            ];
        }
    };
    if (phone && movable === true) {
        // The waiting room: a line per seat, in seat order.
        var locked_1 = movableDisabled === true;
        return (react.createElement("div", { className: "phone-players" },
            players.map(function (player) {
                var _a;
                return (react.createElement("div", { key: player.id },
                    react.createElement("span", null,
                        makeDescriptor(player),
                        player.id === landlord
                            ? ((_a = props.landlordLabel) !== null && _a !== void 0 ? _a : " (当庄)")
                            : null,
                        ownNames.has(player.name) ? " (You!)" : null),
                    react.createElement("button", { onClick: function () { return send({ Action: { MakeObserver: player.id } }); }, disabled: locked_1 }, "\u2714\uFE0F"),
                    react.createElement(MovePlayerUp, { players: players, player: player, disabled: locked_1 }),
                    react.createElement(MovePlayerDown, { players: players, player: player, disabled: locked_1 })));
            }),
            observers.map(function (player) { return (react.createElement("div", { key: player.id },
                react.createElement("span", { style: { textDecoration: "line-through" } },
                    makeDescriptor(player),
                    ownNames.has(player.name) ? " (You!)" : null),
                react.createElement("button", { onClick: function () { return send({ Action: { MakePlayer: player.id } }); }, disabled: locked_1 }, "\uD83D\uDCA4"))); })));
    }
    return (react.createElement("table", { className: "players" },
        react.createElement("tbody", null,
            react.createElement("tr", null,
                players.map(function (player) {
                    var _a;
                    var className = classnames_default()("player", {
                        landlord: player.id === landlord || (landlords_team === null || landlords_team === void 0 ? void 0 : landlords_team.includes(player.id)),
                        movable: movable,
                        next: player.id === next,
                    });
                    var descriptor = makeDescriptor(player);
                    if (player.id === landlord) {
                        descriptor.push((_a = props.landlordLabel) !== null && _a !== void 0 ? _a : " (当庄)");
                    }
                    if (ownNames.has(player.name)) {
                        descriptor.push(" (You!)");
                    }
                    return (react.createElement("td", { key: player.id, className: className },
                        react.createElement("span", { className: "name-box" },
                            react.createElement("span", null, descriptor),
                            react.createElement("span", { className: "bold-width", "aria-hidden": "true" }, descriptor)),
                        movable && (react.createElement("span", { style: {
                                display: "block",
                                marginTop: "6px",
                                textAlign: "center",
                                width: "100%",
                            } },
                            react.createElement(MovePlayerLeft, { players: players, player: player, disabled: movableDisabled }),
                            react.createElement("span", { style: movableDisabled === true
                                    ? { cursor: "not-allowed", opacity: 0.4 }
                                    : { cursor: "pointer" }, onClick: function (_) {
                                    if (movableDisabled !== true) {
                                        send({ Action: { MakeObserver: player.id } });
                                    }
                                } }, "\u2714\uFE0F"),
                            react.createElement(MovePlayerRight, { players: players, player: player, disabled: movableDisabled })))));
                }),
                observers.map(function (player) {
                    var className = classnames_default()("player observer", { movable: movable });
                    var descriptor = makeDescriptor(player);
                    if (ownNames.has(player.name)) {
                        descriptor.push(" (You!)");
                    }
                    return (react.createElement("td", { key: player.id, className: className },
                        react.createElement("span", { style: { textDecoration: "line-through" } }, descriptor),
                        movable && (react.createElement("span", { style: {
                                display: "block",
                                marginTop: "6px",
                                textAlign: "center",
                                width: "100%",
                            } },
                            react.createElement("span", { style: movableDisabled === true
                                    ? { cursor: "not-allowed", opacity: 0.4 }
                                    : { cursor: "pointer" }, onClick: function (_) {
                                    if (movableDisabled !== true) {
                                        send({ Action: { MakePlayer: player.id } });
                                    }
                                } }, "\uD83D\uDCA4")))));
                })))));
};
/* harmony default export */ const src_Players = (Players);

// EXTERNAL MODULE: ./src/preloadedCards.ts + 1 modules
var preloadedCards = __webpack_require__(7236);
;// ./src/util/cardHelpers.ts


var cardLookup = array.mapObject(preloadedCards/* default */.A, function (c) { return [c.value, c]; });
var suitToUnicode = {
    clubs: "♧",
    diamonds: "♢",
    hearts: "♡",
    spades: "♤",
};
var suitToFilledUnicode = {
    clubs: "♣",
    diamonds: "♦",
    hearts: "♥",
    spades: "♠",
};
var cardInfoToSuit = function (cardInfo) {
    switch (cardInfo.typ) {
        case "♢":
            return "diamonds";
        case "♧":
            return "clubs";
        case "♡":
            return "hearts";
        case "♤":
            return "spades";
        default:
            throw new Error("Invalid cardInfo");
    }
};
var unicodeToCard = function (unicode) {
    if (unicode === "🂠") {
        return { type: "unknown" };
    }
    if (!(unicode in cardLookup)) {
        throw new Error("Invalid card string: ".concat(unicode));
    }
    var cardInfo = cardLookup[unicode];
    if (unicode === "🃟") {
        return { type: "little_joker" };
    }
    else if (unicode === "🃏") {
        return { type: "big_joker" };
    }
    else {
        return {
            rank: cardInfo.number,
            suit: cardInfoToSuit(cardInfo),
            type: "suit_card",
        };
    }
};
var cardToUnicodeSuit = function (card, fill) {
    if (fill === void 0) { fill = true; }
    var table = fill ? suitToFilledUnicode : suitToUnicode;
    return table[card.suit];
};

;// ./src/InlineCard.tsx
var InlineCard_makeTemplateObject = (undefined && undefined.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};
var InlineCard_assign = (undefined && undefined.__assign) || function () {
    InlineCard_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return InlineCard_assign.apply(this, arguments);
};




var InlineCardBase = styled_components_browser_esm/* default */.Ay.span(InlineCard_templateObject_1 || (InlineCard_templateObject_1 = InlineCard_makeTemplateObject(["\n  padding-left: 0.1em;\n  padding-right: 0.1em;\n"], ["\n  padding-left: 0.1em;\n  padding-right: 0.1em;\n"])));
function Suit(className) {
    var component = function (props) {
        var settings = react.useContext(SettingsContext);
        return (react.createElement(InlineCardBase, InlineCard_assign({ className: className }, props, { style: {
                color: settings.suitColorOverrides[className],
            } })));
    };
    component.displayName = "Suit";
    return component;
}
var Diamonds = Suit("♢");
var Hearts = Suit("♡");
var Spades = Suit("♤");
var Clubs = Suit("♧");
var LittleJoker = Suit("🃟");
var BigJoker = Suit("🃏");
var Unknown = Suit("🂠");
var suitComponent = function (suitCard) {
    switch (suitCard.suit) {
        case "diamonds":
            return Diamonds;
        case "hearts":
            return Hearts;
        case "clubs":
            return Clubs;
        case "spades":
            return Spades;
    }
};
var InlineCard = function (props) {
    var card = unicodeToCard(props.card);
    switch (card.type) {
        case "unknown":
            return react.createElement(Unknown, null, "\uD83C\uDCA0");
        case "big_joker":
            return react.createElement(BigJoker, null, "HJ");
        case "little_joker":
            return react.createElement(LittleJoker, null, "LJ");
        case "suit_card":
            // eslint-disable-next-line no-case-declarations
            var Component = suitComponent(card);
            return (react.createElement(Component, null,
                card.rank,
                cardToUnicodeSuit(card)));
    }
};
/* harmony default export */ const src_InlineCard = (InlineCard);
var InlineCard_templateObject_1;

;// ./src/Autocounter.tsx



var SUITS = {
    Spades: react.createElement("span", { className: "\u2664" }, "\u2660"),
    Hearts: react.createElement("span", { className: "\u2661" }, "\u2665"),
    Clubs: react.createElement("span", { className: "\u2667" }, "\u2663"),
    Diamonds: react.createElement("span", { className: "\u2662" }, "\u2666"),
};
var label = function (group) { var _a; return (_a = SUITS[group]) !== null && _a !== void 0 ? _a : group; };
/// The unseen cards the server counted for this viewer (`unseen` in the
/// Play and Ddz phases), at `High`.
var Autocounter = function (props) {
    var groups = props.groups;
    if (groups === null ||
        groups === undefined ||
        groups.every(function (g) { return g.count === 0; })) {
        return null;
    }
    return (react.createElement("table", { className: "autocounter high" },
        react.createElement("tbody", null, groups.map(function (g) { return (react.createElement("tr", { key: g.group },
            react.createElement("th", null, label(g.group)),
            react.createElement("td", null, g.count),
            react.createElement("td", null, g.cards.map(function (c, idx) { return (react.createElement(src_InlineCard, { key: idx, card: c })); })))); }))));
};
/// The room setting, in the Tractor / 1v1 and Fight the Landlord lobbies.
var AutocounterSelect = function (props) {
    var _a;
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var level = props.propagated.hide_played_cards === true
        ? "Off"
        : ((_a = props.propagated.autocounter) !== null && _a !== void 0 ? _a : "Low");
    return (react.createElement("label", null,
        "Autocounter:",
        " ",
        react.createElement("select", { value: level, onChange: function (evt) {
                return send({ Action: { SetAutocounter: evt.target.value } });
            } },
            react.createElement("option", { value: "Off" }, "Off: hide played cards"),
            react.createElement("option", { value: "Low" }, "Low: show played cards"),
            react.createElement("option", { value: "High" }, "High: also show unseen cards"))));
};
/* harmony default export */ const src_Autocounter = (Autocounter);

// EXTERNAL MODULE: ./src/util/cachePrefill.ts
var cachePrefill = __webpack_require__(2895);
;// ./src/PhoneCard.tsx




/// The face of a card in the phone layout: a large rank over the suit (the
/// desktop drawings are unreadable at this size).
var PhoneCardFace = function (props) {
    var card = unicodeToCard(props.card);
    switch (card.type) {
        case "unknown":
            return null;
        case "big_joker":
            return react.createElement(react.Fragment, null, "HJ");
        case "little_joker":
            return react.createElement(react.Fragment, null, "LJ");
        case "suit_card":
            return (react.createElement(react.Fragment, null,
                card.rank,
                react.createElement("br", null),
                cardToUnicodeSuit(card)));
    }
};
var usePhoneCardStyle = function (card) {
    var suitColorOverrides = react.useContext(SettingsContext).suitColorOverrides;
    var typ = card in cardLookup ? cardLookup[card].typ : "🂠";
    return {
        className: typ === "🂠" ? "unknown" : typ,
        color: suitColorOverrides[typ],
    };
};
/// A card outside the hand (on the table, in the bottom, a bid).
var PhoneCard = function (props) {
    var _a = usePhoneCardStyle(props.card), className = _a.className, color = _a.color;
    return (react.createElement("span", { className: classnames_default()("phone-card", className, props.className), style: { color: color }, onClick: props.onClick },
        react.createElement(PhoneCardFace, { card: props.card })));
};
/* harmony default export */ const src_PhoneCard = (PhoneCard);

;// ./src/Card.tsx
var Card_assign = (undefined && undefined.__assign) || function () {
    Card_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return Card_assign.apply(this, arguments);
};
var Card_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var Card_generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};










var SvgCard = react.lazy(function () { return Card_awaiter(void 0, void 0, void 0, function () { return Card_generator(this, function (_a) {
    switch (_a.label) {
        case 0: return [4 /*yield*/, __webpack_require__.e(/* import() */ 61).then(__webpack_require__.bind(__webpack_require__, 3469))];
        case 1: return [2 /*return*/, _a.sent()];
    }
}); }); });
var DesktopCard = function (props) {
    var settings = react.useContext(SettingsContext);
    var engine = useEngine();
    var _a = react.useState(null), cardInfo = _a[0], setCardInfo = _a[1];
    var _b = react.useState(false), isLoading = _b[0], setIsLoading = _b[1];
    var height = props.smaller ? 95 : 120;
    var bounds = getCardBounds(height);
    // Create a cache key for the card info based on card and trump
    var cacheKey = "".concat(props.card, "_").concat((0,cachePrefill/* getTrumpKey */.us)(props.trump));
    react.useEffect(function () {
        // Only load card info if the card is in the lookup
        if (!(props.card in cardLookup)) {
            return;
        }
        // Check cache first
        if (cacheKey in cachePrefill/* cardInfoCache */.PU) {
            setCardInfo(cachePrefill/* cardInfoCache */.PU[cacheKey]);
            setIsLoading(false);
            return;
        }
        setIsLoading(true);
        // Check if a prefill is already in progress for this trump
        var existingPrefillPromise = (0,cachePrefill/* getPrefillPromise */.i7)(props.trump);
        if (existingPrefillPromise) {
            // Wait for existing prefill
            existingPrefillPromise
                .then(function () {
                // Check if our card is now cached
                if (cacheKey in cachePrefill/* cardInfoCache */.PU) {
                    setCardInfo(cachePrefill/* cardInfoCache */.PU[cacheKey]);
                    setIsLoading(false);
                }
                else {
                    // If still not cached after prefill, something went wrong
                    console.error("Card ".concat(props.card, " not in cache after prefill completed"));
                    var staticInfo = cardLookup[props.card];
                    setCardInfo({
                        suit: null,
                        effective_suit: "Unknown",
                        value: staticInfo.value || props.card,
                        display_value: staticInfo.display_value || props.card,
                        typ: staticInfo.typ || props.card,
                        number: staticInfo.number || null,
                        points: staticInfo.points || 0,
                    });
                    setIsLoading(false);
                }
            })
                .catch(function (error) {
                console.error("Failed to wait for prefill:", error);
                setIsLoading(false);
            });
            return;
        }
        // Check if we should trigger a full prefill for this trump
        var trumpKey = (0,cachePrefill/* getTrumpKey */.us)(props.trump);
        // Count how many cards are cached for this trump
        var cachedCount = Object.keys(cachePrefill/* cardInfoCache */.PU).filter(function (key) {
            return key.endsWith("_".concat(trumpKey));
        }).length;
        // If we have very few cached cards for this trump, prefill everything
        if (cachedCount < 5) {
            // Trigger full prefill for uncached trump
            // Start the prefill and wait for it
            (0,cachePrefill/* prefillCardInfoCache */.j9)(engine, props.trump)
                .then(function () {
                // Check if our card is now cached
                if (cacheKey in cachePrefill/* cardInfoCache */.PU) {
                    setCardInfo(cachePrefill/* cardInfoCache */.PU[cacheKey]);
                    setIsLoading(false);
                }
                else {
                    // Fallback if card still not in cache
                    var staticInfo = cardLookup[props.card];
                    setCardInfo({
                        suit: null,
                        effective_suit: "Unknown",
                        value: staticInfo.value || props.card,
                        display_value: staticInfo.display_value || props.card,
                        typ: staticInfo.typ || props.card,
                        number: staticInfo.number || null,
                        points: staticInfo.points || 0,
                    });
                    setIsLoading(false);
                }
            })
                .catch(function (error) {
                console.error("Failed to prefill cache:", error);
                // Fallback on error
                var staticInfo = cardLookup[props.card];
                setCardInfo({
                    suit: null,
                    effective_suit: "Unknown",
                    value: staticInfo.value || props.card,
                    display_value: staticInfo.display_value || props.card,
                    typ: staticInfo.typ || props.card,
                    number: staticInfo.number || null,
                    points: staticInfo.points || 0,
                });
                setIsLoading(false);
            });
            return;
        }
        // Only make individual request if no prefill is needed
        engine
            .batchGetCardInfo({
            requests: [
                {
                    card: props.card,
                    trump: props.trump,
                },
            ],
        })
            .then(function (response) {
            if (!response || !response.results || response.results.length === 0) {
                console.error("Invalid response from batchGetCardInfo:", response);
                // Fallback to basic info from static lookup
                var staticInfo = cardLookup[props.card];
                setCardInfo({
                    suit: null,
                    effective_suit: "Unknown",
                    value: staticInfo.value || props.card,
                    display_value: staticInfo.display_value || props.card,
                    typ: staticInfo.typ || props.card,
                    number: staticInfo.number || null,
                    points: staticInfo.points || 0,
                });
                setIsLoading(false);
                return;
            }
            var info = response.results[0];
            if (!info) {
                console.error("Card info is undefined in response:", response);
                // Fallback to basic info from static lookup
                var staticInfo = cardLookup[props.card];
                setCardInfo({
                    suit: null,
                    effective_suit: "Unknown",
                    value: staticInfo.value || props.card,
                    display_value: staticInfo.display_value || props.card,
                    typ: staticInfo.typ || props.card,
                    number: staticInfo.number || null,
                    points: staticInfo.points || 0,
                });
                setIsLoading(false);
                return;
            }
            // Cache the result with the trump-specific key
            cachePrefill/* cardInfoCache */.PU[cacheKey] = info;
            setCardInfo(info);
            setIsLoading(false);
        })
            .catch(function (error) {
            console.error("Error getting card info:", error);
            console.error("Error stack:", error.stack);
            // Fallback to basic info from static lookup
            var staticInfo = cardLookup[props.card];
            setCardInfo({
                suit: null,
                effective_suit: "Unknown",
                value: staticInfo.value || props.card,
                display_value: staticInfo.display_value || props.card,
                typ: staticInfo.typ || props.card,
                number: staticInfo.number || null,
                points: staticInfo.points || 0,
            });
            setIsLoading(false);
        });
    }, [cacheKey, props.card, props.trump, engine]);
    if (!(props.card in cardLookup)) {
        var nonSVG = (react.createElement("div", { className: classnames_default()("card", "unknown", props.className), style: {
                marginRight: props.collapseRight ? "-".concat(bounds.width * 0.6, "px") : "0",
            } },
            react.createElement(CardCanvas, { card: props.card, height: height, suit: classnames_default()("unknown", settings.fourColor ? "four-color" : null, settings.darkMode ? "dark-mode" : null), backgroundColor: settings.darkMode ? "#000" : "#fff" })));
        if (settings.svgCards) {
            return (react.createElement(react.Suspense, { fallback: nonSVG },
                react.createElement("div", { className: classnames_default()("card", "svg", "unknown", props.className), style: {
                        marginRight: props.collapseRight
                            ? "-".concat(bounds.width * 0.6, "px")
                            : "0",
                    } },
                    react.createElement(SvgCard, { fourColor: settings.fourColor, height: height, card: "🂠" }))));
        }
        else {
            return nonSVG;
        }
    }
    else {
        var staticCardInfo = cardLookup[props.card];
        var label = function (offset) {
            if (isLoading || !cardInfo)
                return null;
            return (react.createElement("div", { className: "card-label", style: { bottom: "".concat(offset, "px") } },
                react.createElement(src_InlineCard, { card: props.card })));
        };
        var icon = function (offset) {
            if (isLoading || !cardInfo || props.plain === true)
                return null;
            return (react.createElement("div", { className: "card-icon", style: { bottom: "".concat(offset, "px") } },
                cardInfo.effective_suit === "Trump" && settings.trumpCardIcon,
                cardInfo.points > 0 && settings.pointCardIcon));
        };
        var nonSVG = (react.createElement("div", { className: classnames_default()("card", staticCardInfo.typ, props.className, isLoading ? "loading" : null), onClick: props.onClick, onMouseEnter: props.onMouseEnter, onMouseLeave: props.onMouseLeave, style: {
                marginRight: props.collapseRight ? "-".concat(bounds.width * 0.6, "px") : "0",
            } },
            label(bounds.height / 10),
            icon(bounds.height),
            react.createElement(CardCanvas, { card: staticCardInfo.display_value, height: height, suit: classnames_default()(staticCardInfo.typ, settings.fourColor ? "four-color" : null, settings.darkMode ? "dark-mode" : null), colorOverride: settings.suitColorOverrides[staticCardInfo.typ], backgroundColor: settings.darkMode ? "#000" : "#fff" })));
        if (settings.svgCards) {
            return (react.createElement(react.Suspense, { fallback: nonSVG },
                react.createElement("div", { className: classnames_default()("card", "svg", staticCardInfo.typ, props.className), onClick: props.onClick, onMouseEnter: props.onMouseEnter, onMouseLeave: props.onMouseLeave, style: {
                        marginRight: props.collapseRight
                            ? "-".concat(bounds.width * 0.6, "px")
                            : "0",
                    } },
                    label(height / 10),
                    icon(height),
                    react.createElement(SvgCard, { fourColor: settings.fourColor, height: height, card: props.card }))));
        }
        else {
            return nonSVG;
        }
    }
};
var Card = function (props) {
    return usePhone() ? (react.createElement(src_PhoneCard, { card: props.card, className: props.className, onClick: props.onClick })) : (react.createElement(DesktopCard, Card_assign({}, props)));
};
var computeCanvasBounds = function (font, dpr) {
    var c = document.createElement("canvas");
    c.style.display = "none";
    document.body.appendChild(c);
    var ctx = c.getContext("2d");
    if (ctx === null) {
        throw new Error("Could not get 2d context");
    }
    ctx.scale(dpr, dpr);
    ctx.font = font;
    var text = "🂠";
    var textMetrics = ctx.measureText(text);
    document.body.removeChild(c);
    return textMetrics;
};
var computeSuitColor = function (suit) {
    var c = document.createElement("div");
    c.className = suit;
    c.style.display = "none";
    document.body.appendChild(c);
    var color = getComputedStyle(c).color;
    document.body.removeChild(c);
    return color;
};
var cardBoundsCache = {};
var suitColorCache = {};
var getCardBounds = function (height) {
    var font = "".concat(height, "px solid");
    if (!(font in cardBoundsCache)) {
        cardBoundsCache[font] = src_memoize(function () { return computeCanvasBounds(font, 1); });
    }
    var textMetrics = cardBoundsCache[font]();
    var effectiveHeight = Math.round(textMetrics.actualBoundingBoxAscent +
        textMetrics.actualBoundingBoxDescent +
        2);
    var effectiveWidth = Math.round(textMetrics.actualBoundingBoxRight +
        Math.min(textMetrics.actualBoundingBoxLeft, 0) +
        2);
    return {
        metrics: textMetrics,
        height: effectiveHeight,
        width: effectiveWidth,
    };
};
var CardCanvas = function (props) {
    if (!(props.suit in suitColorCache)) {
        suitColorCache[props.suit] = src_memoize(function () { return computeSuitColor(props.suit); });
    }
    var _a = getCardBounds(props.height), metrics = _a.metrics, width = _a.width, height = _a.height;
    var style = suitColorCache[props.suit]();
    return (react.createElement("svg", { focusable: "false", role: "img", xmlns: "http://www.w3.org/2000/svg", height: height, width: width },
        react.createElement("rect", { fill: props.backgroundColor !== undefined ? props.backgroundColor : "#fff", x: metrics.actualBoundingBoxLeft, y: 0, width: metrics.width - 2, height: height }),
        react.createElement("text", { fill: props.colorOverride !== undefined ? props.colorOverride : style, fontSize: "".concat(props.height, "px"), textLength: "".concat(width, "px"), x: Math.min(metrics.actualBoundingBoxLeft, 0) + 1, y: height - metrics.actualBoundingBoxDescent - 1 }, props.card)));
};
/* harmony default export */ const src_Card = (Card);

;// ./src/phoneHandRows.ts
/// The most cards of a suit shown in one row of the phone hand; past this
/// too little of each overlapped card would be left to tap.
var MAX_ROW = 12;
/// Split a suit into as few rows as fit, as even as possible.
var splitRows = function (cards, max) {
    if (max === void 0) { max = MAX_ROW; }
    var rows = Math.ceil(cards.length / max);
    var out = [];
    var start = 0;
    for (var i = 0; i < rows; i++) {
        var size = Math.ceil((cards.length - start) / (rows - i));
        out.push(cards.slice(start, start + size));
        start += size;
    }
    return out;
};
var handCardKey = function (c) { return "".concat(c.card, "#").concat(c.n); };
/// Number the copies of each card, over all the groups.
var numberCopies = function (groups) {
    var seen = {};
    return groups.map(function (g) {
        return g.map(function (card) {
            var _a;
            var n = (_a = seen[card]) !== null && _a !== void 0 ? _a : 0;
            seen[card] = n + 1;
            return { card: card, n: n };
        });
    });
};
/// Which copies show as selected. The selection itself only counts cards,
/// so of identical ones prefer those that were tapped (`tapped` keys).
var raisedKeys = function (cards, selected, tapped) {
    var left = {};
    selected.forEach(function (c) {
        var _a;
        left[c] = ((_a = left[c]) !== null && _a !== void 0 ? _a : 0) + 1;
    });
    var raised = new Set();
    var take = function (c) {
        var _a;
        if (((_a = left[c.card]) !== null && _a !== void 0 ? _a : 0) > 0 && !raised.has(handCardKey(c))) {
            left[c.card] -= 1;
            raised.add(handCardKey(c));
        }
    };
    cards.filter(function (c) { return tapped.includes(handCardKey(c)); }).forEach(take);
    cards.forEach(take);
    return raised;
};

;// ./src/PhoneHand.tsx
var PhoneHand_assign = (undefined && undefined.__assign) || function () {
    PhoneHand_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return PhoneHand_assign.apply(this, arguments);
};
var __rest = (undefined && undefined.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var PhoneHand_spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};







var HandButton = function (props) {
    var _a = usePhoneCardStyle(props.card), className = _a.className, color = _a.color;
    return (react.createElement("button", { type: "button", className: classnames_default()("phone-card", className, { raised: props.raised }), style: { color: color }, "aria-pressed": props.raised, onClick: props.onClick },
        react.createElement(PhoneCardFace, { card: props.card })));
};
/// A hand grouped by suit and sorted (the previous one until the engine has
/// answered).
var useSortedHand = function (hand, trump) {
    var engine = useEngine();
    var reverseCardOrder = react.useContext(SettingsContext).reverseCardOrder;
    var _a = react.useState([]), groups = _a[0], setGroups = _a[1];
    // Stable while the cards stay the same (a new state is a new object).
    var handKey = Object.entries(hand !== null && hand !== void 0 ? hand : {})
        .filter(function (_a) {
        var count = _a[1];
        return count > 0;
    })
        .sort(function (_a, _b) {
        var a = _a[0];
        var b = _b[0];
        return a.localeCompare(b);
    })
        .map(function (_a) {
        var card = _a[0], count = _a[1];
        return "".concat(card, ":").concat(count);
    })
        .join(",");
    var trumpKey = JSON.stringify(trump);
    react.useEffect(function () {
        var cancelled = false;
        var cards = Object.entries(hand !== null && hand !== void 0 ? hand : {}).flatMap(function (_a) {
            var c = _a[0], ct = _a[1];
            return Array(ct).fill(c);
        });
        var show = function (sorted) {
            if (cancelled) {
                return;
            }
            setGroups(numberCopies(sorted));
        };
        if (cards.length === 0) {
            show([]);
        }
        else {
            engine
                .sortAndGroupCards({ cards: cards, trump: trump })
                .then(function (sorted) {
                var suits = sorted.map(function (g) { return PhoneHand_spreadArray([], g.cards, true); });
                if (reverseCardOrder) {
                    suits.reverse();
                    suits.forEach(function (g) { return g.reverse(); });
                }
                show(suits);
            })
                .catch(function (error) {
                console.error("Error sorting cards:", error);
                show([cards]);
            });
        }
        return function () {
            cancelled = true;
        };
    }, [handKey, trumpKey, reverseCardOrder, engine]);
    return groups;
};
/// Rows of overlapping cards that fit the width: each group on rows of its
/// own, two or more for a long one. Selected cards stay in place, raised.
var HandRows = function (props) {
    var _a, _b;
    var groups = props.groups, selectedCards = props.selectedCards, onSelect = props.onSelect, onCardClick = props.onCardClick;
    var _c = react.useState([]), tapped = _c[0], setTapped = _c[1];
    var raised = raisedKeys(groups.flat(), selectedCards !== null && selectedCards !== void 0 ? selectedCards : [], tapped);
    var clickable = onSelect !== undefined || onCardClick !== undefined;
    var handleClick = function (c) {
        onCardClick === null || onCardClick === void 0 ? void 0 : onCardClick(c.card);
        if (selectedCards === undefined || onSelect === undefined) {
            return;
        }
        var key = handCardKey(c);
        if (raised.has(key)) {
            setTapped(Array.from(raised).filter(function (k) { return k !== key; }));
            onSelect(array.minus(selectedCards, [c.card]));
        }
        else {
            setTapped(PhoneHand_spreadArray(PhoneHand_spreadArray([], Array.from(raised), true), [key], false));
            onSelect(PhoneHand_spreadArray(PhoneHand_spreadArray([], selectedCards, true), [c.card], false));
        }
    };
    var suits = groups.map(function (g) { return splitRows(g, props.maxRow); });
    var rowCount = Math.max((_a = props.minRows) !== null && _a !== void 0 ? _a : 0, suits.reduce(function (n, rows) { return n + rows.length; }, 0));
    var size = rowCount <= 4 ? "tall" : rowCount <= 6 ? "medium" : "short";
    return (react.createElement("div", { className: classnames_default()("phone-hand", size), style: { "--rows": (_b = props.minRows) !== null && _b !== void 0 ? _b : 0 } }, suits.map(function (rows, si) {
        return rows.map(function (row, ri) { return (react.createElement("div", { className: "phone-hand-row", key: "".concat(si, "-").concat(ri) }, row.map(function (c) { return (react.createElement("div", { className: "phone-hand-slot", key: handCardKey(c) },
            react.createElement(HandButton, { card: c.card, raised: raised.has(handCardKey(c)), onClick: clickable ? function () { return handleClick(c); } : undefined }))); }))); });
    })));
};
/// The hand in the phone layout: a row per suit.
var PhoneHand = function (props) {
    var hands = props.hands, playerId = props.playerId, trump = props.trump, rest = __rest(props, ["hands", "playerId", "trump"]);
    return (react.createElement(HandRows, PhoneHand_assign({ groups: useSortedHand(hands.hands[playerId], trump) }, rest)));
};
/* harmony default export */ const src_PhoneHand = (PhoneHand);

;// ./src/Cards.tsx
var Cards_assign = (undefined && undefined.__assign) || function () {
    Cards_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return Cards_assign.apply(this, arguments);
};
var Cards_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var Cards_generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var Cards_spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};








var DesktopCards = function (props) {
    var _a = react.useState(null), highlightedSuit = _a[0], setHighlightedSuit = _a[1];
    var _b = react.useState([]), selectedCardGroups = _b[0], setSelectedCardGroups = _b[1];
    var _c = react.useState([]), unselectedCardGroups = _c[0], setUnselectedCardGroups = _c[1];
    var _d = react.useState(true), isLoading = _d[0], setIsLoading = _d[1];
    var hands = props.hands, selectedCards = props.selectedCards, notifyEmpty = props.notifyEmpty;
    var engine = useEngine();
    var _e = react.useContext(SettingsContext), separateCardsBySuit = _e.separateCardsBySuit, disableSuitHighlights = _e.disableSuitHighlights, reverseCardOrder = _e.reverseCardOrder;
    var handleSelect = function (card) { return function () {
        if (props.onCardClick !== undefined) {
            props.onCardClick(card);
        }
        if (selectedCards !== undefined && props.onSelect !== undefined) {
            props.onSelect(Cards_spreadArray(Cards_spreadArray([], selectedCards, true), [card], false));
        }
    }; };
    var handleUnselect = function (card) { return function () {
        if (selectedCards !== undefined) {
            var index = selectedCards.indexOf(card);
            if (index >= 0 && props.onSelect) {
                props.onSelect(array.minus(selectedCards, [card]));
            }
        }
    }; };
    var cardsInHand = props.playerId in hands.hands
        ? Object.entries(hands.hands[props.playerId]).flatMap(function (_a) {
            var c = _a[0], ct = _a[1];
            return Array(ct).fill(c);
        })
        : [];
    var unselected = selectedCards === undefined
        ? cardsInHand
        : array.minus(cardsInHand, selectedCards);
    // Create stable string representation of the player's hand for dependency checking
    // This prevents re-running the effect when hands.hands object reference changes
    // but the actual cards remain the same
    var handKey = react.useMemo(function () {
        if (!(props.playerId in hands.hands)) {
            return "";
        }
        // Create a stable key from the hand object (card -> count mapping)
        return Object.entries(hands.hands[props.playerId])
            .sort(function (_a, _b) {
            var a = _a[0];
            var b = _b[0];
            return a.localeCompare(b);
        })
            .map(function (_a) {
            var card = _a[0], count = _a[1];
            return "".concat(card, ":").concat(count);
        })
            .join(",");
    }, [hands.hands, props.playerId]);
    // Load sorted cards when they change. The previous cards stay on screen
    // until the new order arrives: swapping in a "loading" line on every
    // change made the hand blink and everything below it jump (once per card
    // during the draw). `isLoading` is only true before the very first sort.
    react.useEffect(function () {
        var cancelled = false;
        var loadSortedCards = function () { return Cards_awaiter(void 0, void 0, void 0, function () {
            var selectedGroups, sorted, unselectedGroups, sorted, error_1, fallbackSelected, fallbackUnselected;
            return Cards_generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 5, , 6]);
                        selectedGroups = [];
                        if (!(props.selectedCards !== undefined &&
                            props.selectedCards.length > 0)) return [3 /*break*/, 2];
                        return [4 /*yield*/, engine.sortAndGroupCards({
                                cards: props.selectedCards,
                                trump: props.trump,
                            })];
                    case 1:
                        sorted = _a.sent();
                        selectedGroups = sorted.map(function (g) {
                            return g.cards.map(function (c) { return ({
                                card: c,
                                suit: g.suit,
                            }); });
                        });
                        _a.label = 2;
                    case 2:
                        unselectedGroups = [];
                        if (!(unselected.length > 0)) return [3 /*break*/, 4];
                        return [4 /*yield*/, engine.sortAndGroupCards({
                                cards: unselected,
                                trump: props.trump,
                            })];
                    case 3:
                        sorted = _a.sent();
                        unselectedGroups = sorted.map(function (g) {
                            return g.cards.map(function (c) { return ({
                                card: c,
                                suit: g.suit,
                            }); });
                        });
                        _a.label = 4;
                    case 4:
                        // Apply grouping settings
                        if (!separateCardsBySuit) {
                            selectedGroups =
                                selectedGroups.length > 0 ? [selectedGroups.flatMap(function (g) { return g; })] : [];
                            unselectedGroups =
                                unselectedGroups.length > 0
                                    ? [unselectedGroups.flatMap(function (g) { return g; })]
                                    : [];
                        }
                        if (reverseCardOrder) {
                            unselectedGroups.reverse();
                            unselectedGroups.forEach(function (g) { return g.reverse(); });
                        }
                        // A newer hand started sorting while this one was in flight.
                        if (cancelled) {
                            return [2 /*return*/];
                        }
                        setSelectedCardGroups(selectedGroups);
                        setUnselectedCardGroups(unselectedGroups);
                        setIsLoading(false);
                        return [3 /*break*/, 6];
                    case 5:
                        error_1 = _a.sent();
                        if (cancelled) {
                            return [2 /*return*/];
                        }
                        console.error("Error sorting cards:", error_1);
                        fallbackSelected = props.selectedCards
                            ? [props.selectedCards.map(function (c) { return ({ card: c, suit: null }); })]
                            : [];
                        fallbackUnselected = [
                            unselected.map(function (c) { return ({ card: c, suit: null }); }),
                        ];
                        setSelectedCardGroups(fallbackSelected);
                        setUnselectedCardGroups(fallbackUnselected);
                        setIsLoading(false);
                        return [3 /*break*/, 6];
                    case 6: return [2 /*return*/];
                }
            });
        }); };
        loadSortedCards();
        return function () {
            cancelled = true;
        };
    }, [
        props.selectedCards,
        props.trump,
        props.playerId,
        handKey, // Use the stable key instead of hands.hands
        separateCardsBySuit,
        reverseCardOrder,
        engine,
    ]);
    if (isLoading) {
        return (react.createElement("div", { className: "hand" },
            react.createElement("div", null, "Loading cards...")));
    }
    return (react.createElement("div", { className: "hand" },
        props.selectedCards !== undefined ? (react.createElement("div", { className: "selected-cards" },
            selectedCardGroups.map(function (g, gidx) { return (react.createElement("div", { style: { display: "inline-block" }, key: gidx }, g.map(function (c, idx) { return (react.createElement(src_Card, { key: "".concat(gidx, "-").concat(idx), onClick: handleUnselect(c.card), trump: props.trump, card: c.card, collapseRight: idx !== g.length - 1 })); }))); }),
            props.selectedCards.length === 0 && (react.createElement(src_Card, { card: "\uD83C\uDCA0", trump: props.trump, className: classnames_default()({ notify: notifyEmpty }) })))) : null,
        react.createElement("div", { className: classnames_default()("unselected-cards", {
                unclickable: props.onSelect === undefined && props.onCardClick === undefined,
            }) },
            unselectedCardGroups.map(function (g, gidx) { return (react.createElement("div", { style: { display: "inline-block" }, key: gidx }, g.map(function (c, idx) { return (react.createElement(src_Card, { key: "".concat(gidx, "-").concat(idx), className: classnames_default()(!disableSuitHighlights && highlightedSuit === c.suit
                    ? "highlighted"
                    : null), onClick: handleSelect(c.card), card: c.card, collapseRight: idx !== g.length - 1, trump: props.trump, onMouseEnter: function (_) { return setHighlightedSuit(c.suit); }, onMouseLeave: function (_) { return setHighlightedSuit(null); } })); }))); }),
            unselectedCardGroups.length === 0 && (react.createElement(src_Card, { trump: props.trump, card: "\uD83C\uDCA0" })))));
};
var Cards = function (props) {
    return usePhone() ? react.createElement(src_PhoneHand, Cards_assign({}, props)) : react.createElement(DesktopCards, Cards_assign({}, props));
};
/* harmony default export */ const src_Cards = (Cards);

;// ./src/ddz/ddzCards.ts
var ddzCards_spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};

/// Cards are drawn with the shared `Card` component, which wants a trump.
var DDZ_TRUMP = { NoTrump: {} };
var SMALL_JOKER = "🃟";
var BIG_JOKER = "🃏";
var UNKNOWN_CARD = "🂠";
var ORDER = [
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "J",
    "Q",
    "K",
    "A",
    "2",
];
/// 3 is lowest, then up to A, 2, small joker, big joker. Unknown cards: -1.
var ddzRank = function (card) {
    var _a;
    if (card === BIG_JOKER) {
        return 14;
    }
    if (card === SMALL_JOKER) {
        return 13;
    }
    var number = (_a = cardLookup[card]) === null || _a === void 0 ? void 0 : _a.number;
    return number === null || number === undefined ? -1 : ORDER.indexOf(number);
};
/// Lowest first (highest first with `reverse`), suits in a fixed order
/// within a rank.
var sortDdz = function (cards, reverse) {
    if (reverse === void 0) { reverse = false; }
    return ddzCards_spreadArray([], cards, true).sort(function (a, b) {
        return (reverse ? ddzRank(b) - ddzRank(a) : ddzRank(a) - ddzRank(b)) ||
            a.localeCompare(b);
    });
};

;// ./src/ddz/DdzHand.tsx
var DdzHand_spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};









/// A full hand is two rows on a phone.
var PHONE_ROW = 10;
/// A hand, lowest card first (the "reverse card order" setting flips it,
/// as in Tractor). With `selected` the chosen cards move to a row above.
var DdzHand = function (props) {
    var cards = props.cards, selected = props.selected, onSelect = props.onSelect;
    var reverseCardOrder = react.useContext(SettingsContext).reverseCardOrder;
    var phone = usePhone();
    var selectable = selected !== undefined && onSelect !== undefined;
    var chosen = selectable ? sortDdz(selected, reverseCardOrder) : [];
    var rest = sortDdz(selectable ? array.minus(cards, selected) : cards, reverseCardOrder);
    if (phone) {
        return (react.createElement(HandRows, { groups: numberCopies([sortDdz(cards, reverseCardOrder)]), maxRow: PHONE_ROW, minRows: selectable ? 2 : undefined, selectedCards: selected, onSelect: onSelect }));
    }
    var row = function (list, onClick) {
        return list.map(function (card, idx) { return (react.createElement(src_Card, { key: "".concat(card, "-").concat(idx), card: card, trump: DDZ_TRUMP, plain: true, smaller: props.smaller, collapseRight: idx !== list.length - 1, onClick: onClick === undefined ? undefined : function () { return onClick(card); } })); });
    };
    return (react.createElement("div", { className: "hand" },
        selectable ? (react.createElement("div", { className: "selected-cards" }, chosen.length > 0 ? (row(chosen, function (card) { return onSelect(array.minus(selected, [card])); })) : (react.createElement(src_Card, { card: "\uD83C\uDCA0", trump: DDZ_TRUMP, plain: true })))) : null,
        react.createElement("div", { className: classnames_default()("unselected-cards", { unclickable: !selectable }) }, row(rest, selectable ? function (card) { return onSelect(DdzHand_spreadArray(DdzHand_spreadArray([], selected, true), [card], false)); } : undefined))));
};
/* harmony default export */ const ddz_DdzHand = (DdzHand);

;// ./src/WatchHand.tsx
var WatchHand_assign = (undefined && undefined.__assign) || function () {
    WatchHand_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return WatchHand_assign.apply(this, arguments);
};








var LANDLORD = " (地主)";
/// The hands and trump of the current phase, or null in the lobby.
var handsOf = function (gameState) {
    if ("Draw" in gameState) {
        return { hands: gameState.Draw.hands, trump: { NoTrump: {} } };
    }
    if ("Exchange" in gameState) {
        return { hands: gameState.Exchange.hands, trump: gameState.Exchange.trump };
    }
    if ("Play" in gameState) {
        return { hands: gameState.Play.hands, trump: gameState.Play.trump };
    }
    return null;
};
/// Whether a connection holding `own` seat ids watches this game.
var isSpectator = function (gameState, own) {
    var propagated = propagatedOf(gameState);
    return (propagated !== null &&
        !own.some(function (id) { return propagated.players.some(function (p) { return p.id === id; }); }));
};
/// The 1v1 second seat "alice (2)" belongs to "alice".
var SEAT2 = " (2)";
var ownerOf = function (name) {
    return name.endsWith(SEAT2) ? name.slice(0, -SEAT2.length) : name;
};
/// The choice lives in `Game`, which stays mounted between rounds: the
/// picker itself unmounts in the lobby, but the server keeps watching.
var WatchContext = react.createContext({
    choice: { target: null, onlyOne: false, hideCounter: false },
    setChoice: function () { },
});
var WatchProvider = function (props) {
    var _a = react.useState({
        target: null,
        onlyOne: false,
        hideCounter: false,
    }), choice = _a[0], setChoice = _a[1];
    return (react.createElement(WatchContext.Provider, { value: { choice: choice, setChoice: setChoice } }, props.children));
};
/// For spectators: a picker for the player whose hand to watch. The choice
/// is sent to the server (`Shadow`), which then redacts the state for that
/// player instead of for us, so their cards arrive with the next state and
/// are shown here, under the cards on the table, in every room type. In a
/// Dou Di Zhu room watching shows every hand, and all of them are listed
/// under the picker. Players never see this.
var WatchHand = function (props) {
    var _a, _b;
    var state = react.useContext(AppStateContext).state;
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var _c = react.useContext(WatchContext), choice = _c.choice, setChoice = _c.setChoice;
    var target = choice.target, onlyOne = choice.onlyOne, hideCounter = choice.hideCounter;
    var propagated = propagatedOf(props.gameState);
    var phase = handsOf(props.gameState);
    var ddz = "Ddz" in props.gameState ? props.gameState.Ddz.game : null;
    if (propagated === null || (phase === null && ddz === null)) {
        return null;
    }
    var players = propagated.players;
    if (!isSpectator(props.gameState, (_b = (_a = state.seats) === null || _a === void 0 ? void 0 : _a.playerIds) !== null && _b !== void 0 ? _b : [])) {
        return null;
    }
    // 1v1: one choice per user, which shows both of their seats.
    var oneVsOne = propagated.player_mode === "OneVsOne";
    var choices = oneVsOne
        ? players.filter(function (p) { return ownerOf(p.name) === p.name; })
        : players;
    var ownerName = function (id) { var _a, _b; return ownerOf((_b = (_a = players.find(function (p) { return p.id === id; })) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : ""); };
    var watching = target !== null && players.some(function (p) { return p.id === target; }) ? target : null;
    // Once the round is over the table shows the remaining cards itself.
    var watchedDdz = ddz !== null && watching !== null && ddz.round.stage !== "Finished"
        ? ddz
        : null;
    return (react.createElement("div", { className: "watch-hand" },
        react.createElement("label", null,
            "Watch:",
            " ",
            react.createElement("select", { value: watching === null ? "" : !onlyOne ? "all" : String(watching), onChange: function (evt) {
                    var _a, _b;
                    var raw = evt.target.value;
                    var v = raw === ""
                        ? null
                        : raw === "all"
                            ? ((_b = watching !== null && watching !== void 0 ? watching : (_a = players[0]) === null || _a === void 0 ? void 0 : _a.id) !== null && _b !== void 0 ? _b : null)
                            : parseInt(raw, 10);
                    setChoice({
                        target: v,
                        onlyOne: raw !== "" && raw !== "all",
                        hideCounter: hideCounter,
                    });
                    send(raw === "all" ? "ShadowAll" : { Shadow: v });
                } },
                react.createElement("option", { value: "" }, "nobody"),
                react.createElement("option", { value: "all" }, "everyone"),
                choices.map(function (p) { return (react.createElement("option", { key: p.id, value: String(p.id) }, p.name)); }))),
        watching !== null ? (react.createElement("label", { className: "watch-counter" },
            react.createElement("input", { type: "checkbox", checked: !hideCounter, onChange: function (evt) {
                    return setChoice(WatchHand_assign(WatchHand_assign({}, choice), { hideCounter: !evt.target.checked }));
                } }),
            " ",
            "Autocounter")) : null,
        watching !== null && phase !== null
            ? (onlyOne
                ? players.filter(function (p) {
                    return oneVsOne
                        ? ownerOf(p.name) === ownerName(watching)
                        : p.id === watching;
                })
                : players).map(function (p) { return (react.createElement("div", { className: "watch-hand-cards", key: p.id },
                onlyOne && !oneVsOne ? null : react.createElement("div", null, p.name),
                react.createElement(src_Cards, { hands: phase.hands, playerId: p.id, trump: phase.trump }))); })
            : null,
        watchedDdz !== null ? (react.createElement("div", { className: "watch-hand-cards" }, watchedDdz.seats.map(function (id, seat) {
            var _a, _b, _c;
            if (onlyOne && id !== watching) {
                return null;
            }
            var hand = (_a = watchedDdz.round.hands[seat]) !== null && _a !== void 0 ? _a : [];
            // Only hands the server sent face up (it redacts them unless the
            // room's shadowing policy let us watch).
            if (!hand.some(function (card) { return card !== UNKNOWN_CARD; })) {
                return null;
            }
            return (react.createElement("div", { className: "ddz-watched", key: id },
                react.createElement("div", { className: classnames_default()({
                        next: watchedDdz.round.turn === seat,
                    }) }, (_c = (_b = players.find(function (p) { return p.id === id; })) === null || _b === void 0 ? void 0 : _b.name) !== null && _c !== void 0 ? _c : "",
                    watchedDdz.round.landlord === seat ? LANDLORD : ""),
                react.createElement(ddz_DdzHand, { cards: hand, smaller: true })));
        }))) : null));
};
/* harmony default export */ const src_WatchHand = (WatchHand);

;// ./src/TimeControl.tsx
var TimeControl_assign = (undefined && undefined.__assign) || function () {
    TimeControl_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return TimeControl_assign.apply(this, arguments);
};




var DEFAULT = {
    enabled: false,
    seconds_per_round: null,
    delay_seconds: 0,
};
/// A whole number in `[min, max]`, sent when the field loses focus or on
/// Enter; anything else snaps back to the room's value.
var IntegerField = function (props) {
    var _a = react.useState(String(props.value)), text = _a[0], setText = _a[1];
    react.useEffect(function () { return setText(String(props.value)); }, [props.value]);
    var commit = function () {
        var n = Number(text);
        if (Number.isInteger(n) && n >= props.min && n <= props.max) {
            if (n !== props.value) {
                props.onCommit(n);
            }
        }
        else {
            setText(String(props.value));
        }
    };
    return (react.createElement("input", { type: "number", min: props.min, max: props.max, step: 1, style: { width: "4em" }, value: text, disabled: props.disabled, onChange: function (evt) { return setText(evt.target.value); }, onBlur: commit, onKeyDown: function (evt) {
            if (evt.key === "Enter") {
                commit();
            }
        } }));
};
/// The room setting, in the Tractor / 1v1 and Fight the Landlord lobbies.
var TimeControlSelect = function (props) {
    var _a, _b, _c;
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var tc = (_a = props.propagated.time_control) !== null && _a !== void 0 ? _a : DEFAULT;
    var mode = props.propagated.player_mode;
    var set = function (patch) {
        return send({ Action: { SetTimeControl: TimeControl_assign(TimeControl_assign({}, tc), patch) } });
    };
    var fallback = mode === "DouDiZhu" ? 60 : 120;
    return (react.createElement("div", null,
        react.createElement("label", null,
            "Time controls:",
            " ",
            react.createElement("select", { value: tc.enabled ? "on" : "off", disabled: props.disabled, onChange: function (evt) { return set({ enabled: evt.target.value === "on" }); } },
                react.createElement("option", { value: "on" }, "On"),
                react.createElement("option", { value: "off" }, "Off"))),
        tc.enabled && (react.createElement(react.Fragment, null,
            " ",
            react.createElement("label", null,
                "Time per round (min",
                mode === "OneVsOne" ? ", doubled in 1v1" : "",
                "):",
                " ",
                react.createElement(IntegerField, { value: Math.round(((_b = tc.seconds_per_round) !== null && _b !== void 0 ? _b : fallback) / 60), min: 1, max: 60, disabled: props.disabled, onCommit: function (n) { return set({ seconds_per_round: n * 60 }); } })),
            " ",
            react.createElement("label", null,
                "Delay per play (s):",
                " ",
                react.createElement(IntegerField, { value: (_c = tc.delay_seconds) !== null && _c !== void 0 ? _c : 0, min: 0, max: 60, disabled: props.disabled, onCommit: function (n) { return set({ delay_seconds: n }); } }))))));
};
var TimeControl_propagatedOf = function (gameState) {
    return Object.values(gameState)[0].propagated;
};
var clockText = function (ms) {
    var s = Math.max(0, Math.ceil(ms / 1000));
    return "".concat(Math.floor(s / 60), ":").concat(String(s % 60).padStart(2, "0"));
};
var STEP_LABELS = {
    Pickup: "Bottom picked up",
    Exchange: "Exchanging",
    Overbid: "Overbids",
    DdzBid: "Bidding",
    DdzDouble: "Doubling",
    DdzRedouble: "Redoubling",
};
/// Everyone's time left, the step being waited on, and the pause button.
var ClockBar = function (props) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j;
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var state = react.useContext(AppStateContext).state;
    var propagated = TimeControl_propagatedOf(props.gameState);
    var clock = propagated.clock;
    var step = (_a = clock === null || clock === void 0 ? void 0 : clock.step) !== null && _a !== void 0 ? _a : null;
    var serverNow = (_b = clock === null || clock === void 0 ? void 0 : clock.now_ms) !== null && _b !== void 0 ? _b : 0;
    // Server time minus ours when this state arrived.
    var offset = react.useMemo(function () { return serverNow - Date.now(); }, [serverNow]);
    var _k = react.useState(0), setTick = _k[1];
    react.useEffect(function () {
        var t = setInterval(function () { return setTick(function (n) { return n + 1; }); }, 250);
        return function () { return clearInterval(t); };
    }, []);
    if (clock === undefined || step === null) {
        return null;
    }
    var paused = clock.paused_at_ms !== null && clock.paused_at_ms !== undefined;
    var now = paused ? clock.paused_at_ms : Date.now() + offset;
    var delayMs = ((_d = (_c = propagated.time_control) === null || _c === void 0 ? void 0 : _c.delay_seconds) !== null && _d !== void 0 ? _d : 0) * 1000;
    var name = function (id) { var _a, _b; return (_b = (_a = propagated.players.find(function (p) { return p.id === id; })) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : "?"; };
    var banks = (_e = clock.banks) !== null && _e !== void 0 ? _e : [];
    var label = STEP_LABELS[step.kind];
    var votes = (_g = (_f = clock.pause_votes) === null || _f === void 0 ? void 0 : _f.length) !== null && _g !== void 0 ? _g : 0;
    var spectator = isSpectator(props.gameState, (_j = (_h = state.seats) === null || _h === void 0 ? void 0 : _h.playerIds) !== null && _j !== void 0 ? _j : []);
    return (react.createElement("div", { className: paused ? "clock-bar paused" : "clock-bar" },
        "⏱ ",
        banks.map(function (b, i) {
            var active = step.owner === b.owner;
            var left = b.remaining_ms;
            if (active) {
                left =
                    b.remaining_ms > 0
                        ? b.remaining_ms - Math.max(0, now - step.started_ms - delayMs)
                        : step.deadline_ms - now;
            }
            return (react.createElement("span", { key: b.owner, className: active ? "clock active" : "clock" },
                i > 0 ? " · " : "",
                b.owner,
                " ",
                react.createElement("span", { className: b.remaining_ms <= 0 ? "clock-out" : undefined }, b.remaining_ms <= 0 && !active ? "out" : clockText(left))));
        }),
        label !== undefined && (react.createElement("span", { className: "clock-step" },
            banks.length > 0 ? " — " : "",
            label,
            step.actors.length > 0
                ? " (".concat(step.actors.map(name).join(", "), ")")
                : "",
            ": ",
            clockText(step.deadline_ms - now))),
        paused && react.createElement("strong", null, " Paused"),
        !spectator && (react.createElement(react.Fragment, null,
            " ",
            react.createElement("button", { className: "normal", onClick: function () { return send({ Action: "VotePause" }); } },
                paused ? "Resume" : "Pause",
                votes > 0 ? " (".concat(votes, "/2)") : "")))));
};

;// ./src/ScoringSettings.tsx
var ScoringSettings_assign = (undefined && undefined.__assign) || function () {
    ScoringSettings_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return ScoringSettings_assign.apply(this, arguments);
};
var ScoringSettings_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var ScoringSettings_generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var ScoringSettings_rest = (undefined && undefined.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};




var GameScoringSettings = function (props) {
    var _a, _b;
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var engine = useEngine();
    var _c = react.useState(null), highlighted = _c[0], setHighlighted = _c[1];
    var _d = react.useState([]), scoreTransitions = _d[0], setScoreTransitions = _d[1];
    var _e = react.useState([]), bonusScoreTransitions = _e[0], setBonusScoreTransitions = _e[1];
    var _f = react.useState(10), stepSize = _f[0], setStepSize = _f[1];
    var _g = react.useState(100), totalPoints = _g[0], setTotalPoints = _g[1];
    var _h = react.useState(true), isLoading = _h[0], setIsLoading = _h[1];
    var updateSettings = function (updates) {
        send({
            Action: {
                SetGameScoringParameters: ScoringSettings_assign(ScoringSettings_assign({}, props.params), updates),
            },
        });
    };
    var bonusEnabled = props.params.bonus_level_policy === "BonusLevelForSmallerLandlordTeam";
    react.useEffect(function () {
        setIsLoading(true);
        // Load regular scoring
        var loadScoring = function () { return ScoringSettings_awaiter(void 0, void 0, void 0, function () {
            var regularKey, regular, bonusKey, bonus, error_1;
            return ScoringSettings_generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 7, , 8]);
                        regularKey = (0,cachePrefill/* getExplainScoringKey */.O3)(props.params, false, props.decks);
                        regular = cachePrefill/* explainScoringCache */.L9[regularKey];
                        if (!!regular) return [3 /*break*/, 2];
                        return [4 /*yield*/, engine.explainScoring({
                                params: props.params,
                                smaller_landlord_team_size: false,
                                decks: props.decks,
                            })];
                    case 1:
                        regular = _a.sent();
                        cachePrefill/* explainScoringCache */.L9[regularKey] = regular;
                        _a.label = 2;
                    case 2:
                        setScoreTransitions(regular.results);
                        setStepSize(regular.step_size);
                        setTotalPoints(regular.total_points);
                        if (!bonusEnabled) return [3 /*break*/, 5];
                        bonusKey = (0,cachePrefill/* getExplainScoringKey */.O3)(props.params, true, props.decks);
                        bonus = cachePrefill/* explainScoringCache */.L9[bonusKey];
                        if (!!bonus) return [3 /*break*/, 4];
                        return [4 /*yield*/, engine.explainScoring({
                                params: props.params,
                                smaller_landlord_team_size: true,
                                decks: props.decks,
                            })];
                    case 3:
                        bonus = _a.sent();
                        cachePrefill/* explainScoringCache */.L9[bonusKey] = bonus;
                        _a.label = 4;
                    case 4:
                        setBonusScoreTransitions(bonus.results);
                        return [3 /*break*/, 6];
                    case 5:
                        setBonusScoreTransitions(regular.results);
                        _a.label = 6;
                    case 6:
                        setIsLoading(false);
                        return [3 /*break*/, 8];
                    case 7:
                        error_1 = _a.sent();
                        console.error("Error explaining scoring:", error_1);
                        // Set defaults
                        setScoreTransitions([]);
                        setBonusScoreTransitions([]);
                        setStepSize(10);
                        setTotalPoints(100);
                        setIsLoading(false);
                        return [3 /*break*/, 8];
                    case 8: return [2 /*return*/];
                }
            });
        }); };
        loadScoring();
    }, [props.params, props.decks, bonusEnabled, engine]);
    if (isLoading) {
        return (react.createElement(react.Fragment, null,
            react.createElement("div", null, "Loading scoring settings...")));
    }
    var scoreSegments = [];
    var maxPts = 0;
    var maxLandlordDelta = 0;
    var maxNonLandlordDelta = 0;
    if (scoreTransitions.length > 0) {
        for (var i = 1; i < scoreTransitions.length; i++) {
            var span = Math.max(scoreTransitions[i].point_threshold -
                scoreTransitions[i - 1].point_threshold, 10);
            var segment = scoreTransitions[i - 1];
            maxLandlordDelta = Math.max(segment.results.landlord_delta, maxLandlordDelta);
            maxNonLandlordDelta = Math.max(segment.results.non_landlord_delta, maxNonLandlordDelta);
            scoreSegments.push({
                span: span,
                segment: segment,
                bonusSegment: bonusScoreTransitions.length > i - 1 &&
                    bonusScoreTransitions[i - 1].results.landlord_bonus
                    ? bonusScoreTransitions[i - 1]
                    : null,
            });
            maxPts += span;
        }
        var last = scoreTransitions.length - 1;
        scoreSegments.push({
            span: 5 * props.decks.length,
            segment: scoreTransitions[last],
            bonusSegment: bonusScoreTransitions.length > last &&
                bonusScoreTransitions[last].results.landlord_bonus
                ? bonusScoreTransitions[last]
                : null,
        });
        maxPts += 5 * props.decks.length;
        maxNonLandlordDelta = Math.max(scoreTransitions[last].results.non_landlord_delta, maxNonLandlordDelta);
        maxLandlordDelta = Math.max(scoreTransitions[last].results.landlord_delta, maxLandlordDelta);
    }
    var text = function (idx) {
        var txt = "Attacking team wins, but doesn't level up.";
        var segment = scoreSegments[idx];
        if (segment.segment.results.landlord_won) {
            txt = "Defending team wins, and goes up ".concat(segment.segment.results.landlord_delta, " level").concat(segment.segment.results.landlord_delta === 1 ? "" : "s", ".");
            if (segment.bonusSegment !== null) {
                txt += " If the team is unexpectedly small, they go up ".concat(segment.bonusSegment.results.landlord_delta, " level").concat(segment.bonusSegment.results.landlord_delta === 1 ? "" : "s", ".");
            }
        }
        else if (segment.segment.results.non_landlord_delta > 0) {
            txt = "Attacking team wins, and goes up ".concat(segment.segment.results.non_landlord_delta, " level").concat(segment.segment.results.non_landlord_delta === 1 ? "" : "s", ".");
        }
        return react.createElement(react.Fragment, null, txt);
    };
    var validStepSizes = [];
    for (var curStepSize = 0; curStepSize <= totalPoints / 3; curStepSize += 5 * props.decks.length) {
        if (curStepSize === 0) {
            continue;
        }
        if (totalPoints % curStepSize === 0) {
            validStepSizes.push("".concat(curStepSize));
        }
    }
    var maxSteps = Math.floor(totalPoints / stepSize);
    return (react.createElement(react.Fragment, null,
        react.createElement("div", null,
            react.createElement("div", { style: { width: "95%", padding: "5px 0 5px 0" } },
                scoreSegments.map(function (segment, idx) {
                    var frac = segment.span / maxPts;
                    var bg = "rgb(255, 255, 0)";
                    if (segment.segment.results.landlord_won) {
                        var f = segment.segment.results.landlord_delta / maxLandlordDelta;
                        bg = "rgba(0, 255, 0, ".concat(f, ")");
                    }
                    else if (segment.segment.results.non_landlord_delta > 0) {
                        var f = segment.segment.results.non_landlord_delta /
                            maxNonLandlordDelta;
                        bg = "rgba(255, 0, 0, ".concat(f, ")");
                    }
                    return (react.createElement("div", { key: idx, onMouseEnter: function (_) {
                            setHighlighted(idx);
                        }, onMouseLeave: function (_) {
                            setHighlighted(null);
                        }, style: {
                            width: "".concat(100 * frac, "%"),
                            background: bg,
                            padding: "5px 0 5px 0",
                            display: "inline-block",
                            cursor: "pointer",
                        } }, segment.segment.point_threshold));
                }),
                highlighted !== null ? (react.createElement("p", null,
                    " ",
                    text(highlighted))) : (react.createElement("p", null, "Hover over the scores above for more details."))),
            react.createElement("div", null,
                react.createElement("label", null,
                    "Step size: ",
                    stepSize,
                    " points")),
            react.createElement("div", null,
                react.createElement("label", null, "Base step size: "),
                react.createElement("select", { value: "".concat(props.params.step_size_per_deck * props.decks.length), onChange: function (evt) {
                        evt.preventDefault();
                        var perDeck = parseInt(evt.target.value, 10) / props.decks.length;
                        updateSettings({
                            step_size_per_deck: perDeck,
                        });
                    } }, validStepSizes.map(function (ss, idx) { return (react.createElement("option", { key: idx }, ss)); })),
                " ",
                "(default: ",
                20 * props.decks.length,
                ")"),
            react.createElement("div", null,
                react.createElement("label", null,
                    "Adjustment to step size for ",
                    props.decks.length,
                    " decks:",
                    " "),
                react.createElement("select", { value: props.params.step_adjustments[props.decks.length] !== undefined
                        ? props.params.step_adjustments[props.decks.length]
                        : "none", onChange: function (evt) {
                        var _a;
                        evt.preventDefault();
                        if (evt.target.value === "none") {
                            var _b = props.params.step_adjustments, _c = props.decks.length, _1 = _b[_c], adjustments = ScoringSettings_rest(_b, [typeof _c === "symbol" ? _c : _c + ""]);
                            updateSettings({ step_adjustments: adjustments });
                        }
                        else {
                            var adjustments = ScoringSettings_assign(ScoringSettings_assign({}, props.params.step_adjustments), (_a = {}, _a[props.decks.length] = parseInt(evt.target.value, 10), _a));
                            updateSettings({ step_adjustments: adjustments });
                        }
                    } },
                    react.createElement("option", { key: "none" }, "none"),
                    Array((props.params.step_size_per_deck * props.decks.length) / 5)
                        .fill(undefined)
                        .map(function (_, idx) { return (react.createElement("option", { key: idx }, (idx + 1) * 5)); })),
                " ",
                "(default: none)"),
            react.createElement("div", null,
                react.createElement("label", null, "Number of steps where nobody gains a level: "),
                react.createElement("select", { value: "".concat(props.params.deadzone_size), onChange: function (evt) {
                        evt.preventDefault();
                        var deadzoneSize = parseInt(evt.target.value, 10);
                        updateSettings({
                            deadzone_size: deadzoneSize,
                        });
                    } }, Array(Math.max(maxSteps, props.params.deadzone_size))
                    .fill(undefined)
                    .map(function (_, idx) { return (react.createElement("option", { key: idx }, idx)); })),
                " ",
                "(default: 1)"),
            react.createElement("div", null,
                react.createElement("label", null, "Number of steps for the attacking team to win: "),
                react.createElement("select", { value: "".concat((_a = props.params.num_steps_to_non_landlord_turnover) !== null && _a !== void 0 ? _a : "auto"), onChange: function (evt) {
                        evt.preventDefault();
                        updateSettings({
                            num_steps_to_non_landlord_turnover: evt.target.value === "auto"
                                ? null
                                : parseInt(evt.target.value, 10),
                        });
                    } },
                    react.createElement("option", { key: "auto", value: "auto" }, "auto"),
                    Array(Math.max(maxSteps, (_b = props.params.num_steps_to_non_landlord_turnover) !== null && _b !== void 0 ? _b : 0))
                        .fill(undefined)
                        .map(function (_, idx) { return (react.createElement("option", { key: idx + 1 }, idx + 1)); })),
                " ",
                "(default: auto, 2/5 of the points)"),
            react.createElement("div", null,
                react.createElement("label", null, "Grant a bonus level for unexpectedly small team"),
                " ",
                react.createElement("input", { id: "small-team-bonus", type: "checkbox", onChange: function (evt) {
                        evt.preventDefault();
                        updateSettings({
                            bonus_level_policy: evt.target.checked
                                ? "BonusLevelForSmallerLandlordTeam"
                                : "NoBonusLevel",
                        });
                    }, checked: bonusEnabled })))));
};

;// ./src/BeepButton.tsx


var BeepButton = function () {
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    return (react.createElement("button", { className: "big", onClick: function () {
            return confirm("Do you really want to send a beep to the current player?") &&
                send("Beep");
        } }, "\uD83D\uDECE\uFE0F"));
};
/* harmony default export */ const src_BeepButton = (BeepButton);

;// ./src/icons/PaperPlane.tsx

var PaperPlane = function (_a) {
    var _b = _a.width, width = _b === void 0 ? "100%" : _b;
    return (react.createElement("svg", { focusable: "false", role: "img", xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 512 512", width: width },
        react.createElement("path", { fill: "currentcolor", d: "M476 3.2L12.5 270.6c-18.1 10.4-15.8 35.6 2.2 43.2L121 358.4l287.3-253.2c5.5-4.9 13.3 2.6 8.6 8.3L176 407v80.5c0 23.6 28.5 32.9 42.5 15.8L282 426l124.6 52.2c14.2 6 30.4-2.9 33-18.2l72-432C515 7.8 493.3-6.8 476 3.2z" })));
};
/* harmony default export */ const icons_PaperPlane = (PaperPlane);

;// ./src/ChatInput.tsx
var ChatInput_makeTemplateObject = (undefined && undefined.__makeTemplateObject) || function (cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};




var ChatBox = styled_components_browser_esm/* default */.Ay.div(ChatInput_templateObject_1 || (ChatInput_templateObject_1 = ChatInput_makeTemplateObject(["\n  border-radius: 25px;\n  border: 0px;\n  outline: none;\n  background-color: #eee;\n  display: flex;\n  flex-direction: row;\n  padding-left: 1em;\n  padding-right: 1em;\n  margin: 0.5em;\n"], ["\n  border-radius: 25px;\n  border: 0px;\n  outline: none;\n  background-color: #eee;\n  display: flex;\n  flex-direction: row;\n  padding-left: 1em;\n  padding-right: 1em;\n  margin: 0.5em;\n"])));
var Input = styled_components_browser_esm/* default */.Ay.input(ChatInput_templateObject_2 || (ChatInput_templateObject_2 = ChatInput_makeTemplateObject(["\n  outline: none;\n  background-color: #eee;\n  border: none;\n  margin-top: 0.6em;\n  margin-bottom: 0.6em;\n  font-size: 14px;\n  line-height: 14px;\n  height: 14px;\n  flex: 1;\n"], ["\n  outline: none;\n  background-color: #eee;\n  border: none;\n  margin-top: 0.6em;\n  margin-bottom: 0.6em;\n  font-size: 14px;\n  line-height: 14px;\n  height: 14px;\n  flex: 1;\n"])));
var ChatInput = function (props) {
    var _a = react.useState(""), draft = _a[0], setDraft = _a[1];
    var handleSubmit = function (event) {
        event.preventDefault();
        if (draft.length > 0) {
            props.onSubmit(draft);
            setDraft("");
        }
    };
    var disabled = draft === "";
    return (react.createElement("form", { onSubmit: handleSubmit, autoComplete: "off" },
        react.createElement(ChatBox, null,
            react.createElement(Input, { type: "text", placeholder: "type message here", value: draft, onChange: function (e) { return setDraft(e.target.value); } }),
            react.createElement(src_IconButton, { type: "submit", style: {
                    opacity: disabled ? 0 : 1,
                    transform: disabled ? "translate(1em, 0)" : "none",
                    margin: "auto",
                }, disabled: disabled },
                react.createElement(icons_PaperPlane, { width: "16px" })))));
};
/* harmony default export */ const src_ChatInput = (ChatInput);
var ChatInput_templateObject_1, ChatInput_templateObject_2;

;// ./src/ChatMessage.tsx





var renderMessage = function (message) {
    var _a, _b, _c, _d, _e, _f;
    if (message.replay !== undefined) {
        return (react.createElement("a", { href: "#replay/".concat(message.replay), target: "_blank", rel: "noreferrer" }, "Replay"));
    }
    var variant = (_a = message.data) === null || _a === void 0 ? void 0 : _a.variant;
    switch (variant === null || variant === void 0 ? void 0 : variant.type) {
        case "StartVote":
            return (react.createElement("span", null, (_b = message.data) === null || _b === void 0 ? void 0 :
                _b.actor_name,
                " is ready to start (",
                variant.votes,
                "/",
                variant.needed,
                ")"));
        case "MatchStarted":
            return react.createElement("span", null,
                "Match started: first to rank ",
                variant.first_to_rank);
        case "FirstToRankSet":
            return (react.createElement("span", null, (_c = message.data) === null || _c === void 0 ? void 0 :
                _c.actor_name,
                " set the match to first to rank",
                " ",
                variant.rank));
        case "MatchAbandoned":
            return react.createElement("span", null, "The match was ended; everyone is back at rank 2");
        case "GameEndedAutomatically":
            return (react.createElement("span", null, "The remaining cards can't change the result, so this round is over"));
        case "MadeBid":
            return (react.createElement("span", null, (_d = message.data) === null || _d === void 0 ? void 0 :
                _d.actor_name,
                " bid",
                " ",
                array.range(variant.count, function (i) { return (react.createElement(src_InlineCard, { card: variant.card, key: i })); })));
        case "PlayedCards":
            return (react.createElement("span", null, (_e = message.data) === null || _e === void 0 ? void 0 :
                _e.actor_name,
                " played",
                " ",
                variant.units !== undefined && variant.units.length > 1
                    ? variant.units.map(function (unit, ui) { return (react.createElement(react.Fragment, { key: ui },
                        ui > 0 ? " + " : null,
                        unit.map(function (card, i) { return (react.createElement(src_InlineCard, { card: card, key: i })); }))); })
                    : variant.cards.map(function (card, i) { return (react.createElement(src_InlineCard, { card: card, key: i })); })));
        case "DdzBottom":
            return (react.createElement("span", null,
                "Bottom:",
                " ",
                variant.cards.map(function (card, i) { return (react.createElement(src_InlineCard, { card: card, key: i })); })));
        case "DdzRoundFinished": {
            var signed_1 = function (n) { return (n > 0 ? "+".concat(n) : String(n)); };
            var landlord = variant.results.find(function (r) { return r.player === variant.landlord; });
            var left = variant.results.filter(function (r) { var _a; return ((_a = r.remaining) !== null && _a !== void 0 ? _a : []).length > 0; });
            return (react.createElement("span", null,
                "Round ",
                variant.round,
                ": ", (_f = landlord === null || landlord === void 0 ? void 0 : landlord.name) !== null && _f !== void 0 ? _f : "",
                " ",
                variant.landlord_won ? "won" : "lost",
                ".",
                " ",
                variant.results
                    .map(function (r) { return "".concat(r.name, " ").concat(signed_1(r.delta)); })
                    .join(", "),
                left.length > 0 ? ". Left: " : null,
                left.map(function (r, ri) {
                    var _a;
                    return (react.createElement(react.Fragment, { key: r.player },
                        ri > 0 ? ", " : null,
                        r.name,
                        " ",
                        ((_a = r.remaining) !== null && _a !== void 0 ? _a : []).map(function (card, i) { return (react.createElement(src_InlineCard, { card: card, key: i })); })));
                })));
        }
        case "EndOfGameKittyReveal":
            return (react.createElement("span", null,
                variant.cards.map(function (card, i) { return (react.createElement(src_InlineCard, { card: card, key: i })); }),
                " ",
                "in kitty"));
        case "GameScoringParametersChanged":
            return renderScoringMessage(message);
        default:
            return react.createElement("span", null, message.message);
    }
};
var renderScoringMessage = function (message) {
    var _a, _b, _c, _d, _e;
    var changes = [];
    var variant = (_a = message.data) === null || _a === void 0 ? void 0 : _a.variant;
    if ((variant === null || variant === void 0 ? void 0 : variant.type) === "GameScoringParametersChanged") {
        if (variant.old_parameters.step_size_per_deck !==
            variant.parameters.step_size_per_deck) {
            changes.push(react.createElement("span", { key: changes.length },
                "step size: ",
                variant.parameters.step_size_per_deck,
                "\u5206 per deck"));
        }
        if (variant.old_parameters.deadzone_size !== variant.parameters.deadzone_size) {
            changes.push(react.createElement("span", { key: changes.length },
                "non-leveling steps: ",
                variant.parameters.deadzone_size,
                " "));
        }
        if (((_b = variant.old_parameters.num_steps_to_non_landlord_turnover) !== null && _b !== void 0 ? _b : null) !==
            ((_c = variant.parameters.num_steps_to_non_landlord_turnover) !== null && _c !== void 0 ? _c : null)) {
            changes.push(react.createElement("span", { key: changes.length },
                "steps to turnover:",
                " ", (_d = variant.parameters.num_steps_to_non_landlord_turnover) !== null && _d !== void 0 ? _d : "auto",
                " "));
        }
        for (var k in variant.parameters.step_adjustments) {
            var adj = variant.parameters.step_adjustments[k];
            if (adj !== variant.old_parameters.step_adjustments[k]) {
                changes.push(react.createElement("span", { key: changes.length },
                    "step size adjustment for ",
                    k,
                    " decks set to ",
                    adj,
                    " "));
            }
        }
        for (var k in variant.old_parameters.step_adjustments) {
            var adj = variant.parameters.step_adjustments[k];
            if (adj === undefined || adj === null || adj === 0) {
                changes.push(react.createElement("span", { key: changes.length },
                    "adjustment for ",
                    k,
                    " decks removed "));
            }
        }
        if (variant.old_parameters.bonus_level_policy !==
            variant.parameters.bonus_level_policy) {
            if (variant.parameters.bonus_level_policy ===
                "BonusLevelForSmallerLandlordTeam") {
                changes.push(react.createElement("span", { key: changes.length }, "small-team bonus enabled"));
            }
            else {
                changes.push(react.createElement("span", { key: changes.length }, "small-team bonus disabled"));
            }
        }
        return (react.createElement("span", null, (_e = message.data) === null || _e === void 0 ? void 0 :
            _e.actor_name,
            " updated the scoring parameters: ",
            changes));
    }
    else {
        return react.createElement(react.Fragment, null);
    }
};
/// A `MatchRated` message: one line per user, "alice 1500 → 1680 (+180)".
/// Ratings only move at the end of a rated match.
var renderMatchRated = function (message, ratings) { return (react.createElement("div", { className: classnames_default()("message", "ratings-update", {
        "game-message": message.from_game,
    }) },
    react.createElement("span", null,
        message.from,
        ": "),
    react.createElement("span", null,
        "Match rated (",
        (0,api/* ladderName */.UC)(ratings.mode),
        ")"),
    react.createElement("ul", null, ratings.changes.map(function (c) { return (react.createElement("li", { key: c.username },
        react.createElement("span", { className: "ratings-update-user" }, c.username),
        " ",
        c.before,
        " \u2192",
        " ",
        c.after,
        " ",
        react.createElement("span", { className: classnames_default()("ratings-update-delta", {
                up: c.delta > 0,
                down: c.delta < 0,
            }) },
            "(",
            (0,api/* formatDelta */.CW)(c.delta),
            ")"))); })))); };
/// A `MatchFinished` broadcast: the final standings, winners marked. (It
/// gets a block of its own rather than going through `renderMessage`, which
/// renders into a `<p>`.)
var renderMatchFinished = function (message, variant) { return (react.createElement("div", { className: classnames_default()("message", "match-finished", {
        "game-message": message.from_game,
    }) },
    react.createElement("span", null,
        message.from,
        ": "),
    react.createElement("span", null,
        "Match over \u2014 first to rank ",
        variant.first_to_rank),
    react.createElement("ul", null, variant.standings.map(function (s) { return (react.createElement("li", { key: s.player, className: classnames_default()({ winner: s.winner }) },
        s.winner ? "🏆 " : "",
        s.name,
        " \u2014 rank ",
        s.rank,
        " (",
        s.levels,
        " ",
        s.levels === 1 ? "level" : "levels",
        ")")); })))); };
var ChatMessage = function (props) {
    var _a, _b;
    var message = props.message;
    if (message.ratings !== undefined && message.ratings !== null) {
        return renderMatchRated(message, message.ratings);
    }
    var variant = (_a = message.data) === null || _a === void 0 ? void 0 : _a.variant;
    if ((variant === null || variant === void 0 ? void 0 : variant.type) === "MatchFinished") {
        return renderMatchFinished(message, variant);
    }
    return (react.createElement(react.Fragment, null,
        ((_b = message.data) === null || _b === void 0 ? void 0 : _b.variant.type) === "StartingGame" ? (react.createElement("p", { className: classnames_default()("message", {
                "game-message": message.from_game,
            }) }, "\uD83D\uDE9C \uD83D\uDE9C \uD83D\uDE9C \uD83D\uDE9C \uD83D\uDE9C \uD83D\uDE9C \uD83D\uDE9C \uD83D\uDE9C \uD83D\uDE9C \uD83D\uDE9C \uD83D\uDE9C \uD83D\uDE9C")) : null,
        react.createElement("p", { className: classnames_default()("message", { "game-message": message.from_game }) },
            "from" in message && react.createElement("span", null,
                message.from,
                ": "),
            renderMessage(message))));
};
/* harmony default export */ const src_ChatMessage = (ChatMessage);

;// ./src/TrickTable.tsx



var PlayCards = function (props) {
    var play = props.play;
    if (play.units.length > 1) {
        // "AA +K"
        return (react.createElement("div", { className: "tt-units" }, play.units.map(function (unit, ui) { return (react.createElement("span", { className: "tt-unit", key: ui }, unit.map(function (card, i) { return (
        // The plus stays on the line of the card it precedes.
        react.createElement("span", { key: i },
            ui > 0 && i === 0 ? "+" : null,
            react.createElement(src_InlineCard, { card: card }))); }))); })));
    }
    return (react.createElement(react.Fragment, null, play.cards.map(function (card, i) { return (react.createElement(src_InlineCard, { card: card, key: i })); })));
};
/// The round so far as a table: a row per trick, a column per player. Long
/// throws wrap inside their cell, so rows get taller, never wider.
var TrickTable = function (props) {
    var _a;
    var scroller = react.useRef(null);
    var currentRef = react.useRef(null);
    var tricks = props.tricks, players = props.players, current = props.current;
    // Only when a play comes in, so it can be scrolled between rounds.
    var plays = tricks.reduce(function (n, t) { return n + t.plays.length; }, 0);
    react.useEffect(function () {
        var el = scroller.current;
        if (el !== null && props.follow === true) {
            el.scrollTop = el.scrollHeight;
        }
    }, [plays, props.follow]);
    react.useEffect(function () {
        var cell = currentRef.current;
        var el = scroller.current;
        if (cell === null || el === null) {
            return;
        }
        var top = cell.offsetTop;
        var bottom = top + cell.offsetHeight;
        if (top < el.scrollTop + 24 || bottom > el.scrollTop + el.clientHeight) {
            el.scrollTop = top - el.clientHeight / 2;
        }
    }, [current === null || current === void 0 ? void 0 : current.trick, current === null || current === void 0 ? void 0 : current.player]);
    if (players.length === 0) {
        return null;
    }
    var team = (_a = props.team) !== null && _a !== void 0 ? _a : [];
    var showPoints = props.showPoints !== false;
    var joinedAt = {};
    tricks.forEach(function (t, ti) {
        return t.joined.forEach(function (id) {
            var _a;
            (_a = joinedAt[id]) !== null && _a !== void 0 ? _a : (joinedAt[id] = ti);
        });
    });
    var onTeam = function (id, ti) { var _a; return team.includes(id) && ((_a = joinedAt[id]) !== null && _a !== void 0 ? _a : -1) <= ti; };
    return (react.createElement("div", { className: "trick-table-scroll", ref: scroller },
        react.createElement("table", { className: "trick-table" },
            react.createElement("colgroup", null,
                react.createElement("col", { className: "tt-num-col" }),
                players.map(function (p) { return (react.createElement("col", { key: p.id })); }),
                showPoints ? react.createElement("col", { className: "tt-pts-col" }) : null),
            react.createElement("thead", null,
                react.createElement("tr", null,
                    react.createElement("th", null),
                    players.map(function (p) { return (react.createElement("th", { key: p.id, title: p.name, className: classnames_default()({ "tt-team": team.includes(p.id) }) }, p.name)); }),
                    showPoints ? react.createElement("th", { className: "tt-pts" }, "\u5206") : null)),
            react.createElement("tbody", null, tricks.map(function (t, ti) {
                var _a;
                return (react.createElement("tr", { key: ti, className: classnames_default()({
                        "tt-trick-start": t.startsTrick === true && ti > 0,
                    }) },
                    react.createElement("td", { className: "tt-num" }, t.num !== undefined ? ((_a = t.num) !== null && _a !== void 0 ? _a : "") : ti + 1),
                    players.map(function (p) {
                        var _a, _b;
                        var play = t.plays.find(function (x) { return x.id === p.id; });
                        var isCurrent = current !== undefined &&
                            current !== null &&
                            current.trick === ti &&
                            current.player === p.id;
                        return (react.createElement("td", { key: p.id, ref: isCurrent ? currentRef : undefined, className: classnames_default()({
                                "tt-team": onTeam(p.id, ti),
                                "tt-lead": ((_a = t.plays[0]) === null || _a === void 0 ? void 0 : _a.id) === p.id && t.startsTrick !== false,
                                "tt-won": t.winner === p.id &&
                                    ((_b = t.done) !== null && _b !== void 0 ? _b : t.plays.length === players.length),
                                "tt-current": isCurrent,
                                "tt-clickable": play !== undefined && props.onSelect !== undefined,
                            }), onClick: play !== undefined && props.onSelect !== undefined
                                ? function () { return props.onSelect({ trick: ti, player: p.id }); }
                                : undefined }, play === undefined ? null : play.pass === true ? (react.createElement("span", { className: "tt-pass" }, "pass")) : (react.createElement(PlayCards, { play: play }))));
                    }),
                    showPoints ? (react.createElement("td", { className: "tt-pts" }, t.points !== null && t.points > 0 ? t.points : null)) : null));
            })))));
};
/* harmony default export */ const src_TrickTable = (TrickTable);

;// ./src/trickBrowse.ts

/// While someone steps back through the live trick table with the arrow
/// keys: what to show on the board instead of the live one (null when
/// live). Tractor: the trick; Fight the Landlord: each seat's latest action
/// in the trick, by seat (cards, empty for a pass, null for none yet).
var TrickBrowseContext = react.createContext({
    trick: null,
    ddzTable: null,
});

;// ./src/trickTableData.ts

var ROUND_START = "StartingGame";
/// The tricks of the latest round, read from the chat (`PlayedCards`,
/// `TookBackPlay` and `TrickWon` lines since the last `StartingGame`). A
/// trick ends once every player has played.
var tricksFromChat = function (messages, numPlayers) {
    var _a, _b;
    var start = -1;
    messages.forEach(function (m, i) {
        var _a;
        if (((_a = m.data) === null || _a === void 0 ? void 0 : _a.variant.type) === ROUND_START) {
            start = i;
        }
    });
    if (start < 0 || numPlayers === 0) {
        return null;
    }
    var tricks = [];
    // A join reported before its play opens the next trick waits for it.
    var pendingJoins = [];
    for (var _i = 0, _c = messages.slice(start + 1); _i < _c.length; _i++) {
        var m = _c[_i];
        var variant = (_a = m.data) === null || _a === void 0 ? void 0 : _a.variant;
        if (variant === undefined || m.data === undefined) {
            continue;
        }
        if (variant.type === "PlayedCards") {
            var last = tricks[tricks.length - 1];
            if (last === undefined || last.plays.length >= numPlayers) {
                if (last !== undefined && last.winner === null) {
                    last.winner = m.data.actor;
                }
                last = { plays: [], winner: null, points: null, joined: pendingJoins };
                pendingJoins = [];
                tricks.push(last);
            }
            last.plays.push({
                id: m.data.actor,
                cards: variant.cards,
                units: (_b = variant.units) !== null && _b !== void 0 ? _b : [],
            });
        }
        else if (variant.type === "JoinedTeam" && !variant.already_joined) {
            var last = tricks[tricks.length - 1];
            if (last === undefined || last.plays.length >= numPlayers) {
                pendingJoins.push(variant.player);
            }
            else {
                last.joined.push(variant.player);
            }
        }
        else if (variant.type === "TrickWon") {
            var last = tricks[tricks.length - 1];
            if (last !== undefined) {
                last.winner = variant.winner;
                last.points = variant.points;
            }
        }
        else if (variant.type === "TookBackPlay") {
            var last = tricks[tricks.length - 1];
            if (last !== undefined) {
                last.plays.pop();
                if (last.plays.length === 0) {
                    tricks.pop();
                }
            }
        }
    }
    return tricks;
};
/// For a replay: the tricks so far at each step, and which cell each step
/// played. `steps` are Play-phase states, one per play (see `replay.rs`).
var tricksFromSteps = function (steps) {
    var _a;
    var _b, _c, _d;
    var tricks = [];
    var cellOf = [];
    var prevPlayed = 0;
    var team = null;
    for (var _i = 0, steps_1 = steps; _i < steps_1.length; _i++) {
        var step = steps_1[_i];
        if (!("Play" in step)) {
            cellOf.push(null);
            continue;
        }
        if (team === null) {
            team = step.Play.landlords_team;
        }
        var trick = step.Play.trick;
        var played = trick.played_cards;
        if (played.length === 0 || played.length === prevPlayed) {
            prevPlayed = played.length;
            cellOf.push(null);
            continue;
        }
        if (played.length === 1) {
            tricks.push({ plays: [], winner: null, points: null, joined: [] });
        }
        var current = tricks[tricks.length - 1];
        var p = played[played.length - 1];
        var units = played.length === 1 && trick.trick_format !== undefined
            ? ((_c = (_b = trick.trick_format) === null || _b === void 0 ? void 0 : _b.units) !== null && _c !== void 0 ? _c : [])
            : [];
        current.plays.push({
            id: p.id,
            cards: p.cards,
            units: units.length > 1
                ? units.map(function (u) {
                    return "Repeated" in u
                        ? Array(u.Repeated.count).fill(u.Repeated.card.card)
                        : u.Tractor.members.flatMap(function (mm) {
                            return Array(u.Tractor.count).fill(mm.card);
                        });
                })
                : [],
        });
        current.winner = (_d = trick.current_winner) !== null && _d !== void 0 ? _d : null;
        if (played.length === step.Play.propagated.players.length) {
            current.points = played
                .flatMap(function (x) { return x.cards; })
                .reduce(function (sum, c) { var _a, _b; return sum + ((_b = (_a = cardLookup[c]) === null || _a === void 0 ? void 0 : _a.points) !== null && _b !== void 0 ? _b : 0); }, 0);
        }
        var nowTeam = step.Play.landlords_team;
        if (team !== null) {
            (_a = current.joined).push.apply(_a, nowTeam.filter(function (id) { return !team.includes(id); }));
        }
        team = nowTeam;
        cellOf.push({ trick: tricks.length - 1, player: p.id });
        prevPlayed = played.length;
    }
    return { tricks: tricks, cellOf: cellOf };
};
/// Everyone who played in the latest round, in the order they first played
/// (seat order, starting from the first leader).
var roundPlayers = function (messages) {
    var start = -1;
    messages.forEach(function (m, i) {
        var _a;
        if (((_a = m.data) === null || _a === void 0 ? void 0 : _a.variant.type) === ROUND_START) {
            start = i;
        }
    });
    var seen = [];
    if (start < 0) {
        return seen;
    }
    var _loop_1 = function (m) {
        if (m.data !== undefined &&
            m.data.variant.type === "PlayedCards" &&
            !seen.some(function (p) { return p.id === m.data.actor; })) {
            seen.push({ id: m.data.actor, name: m.data.actor_name });
        }
    };
    for (var _i = 0, _a = messages.slice(start + 1); _i < _a.length; _i++) {
        var m = _a[_i];
        _loop_1(m);
    }
    return seen;
};
/// Fight the Landlord actions as table rows, read left to right and top to
/// bottom in the columns' (seat) order `order`: a trick starts a new row
/// (blank before its leader), and a row wraps when play comes back round
/// to the first column. A trick ends after two passes in a row (or when
/// the round does) and its winner is whoever played last. Also the cell of
/// each action.
var ddzRows = function (actions, finished, order) {
    var _a;
    var col = function (id) { return order.indexOf(id); };
    var rows = [];
    var cells = [];
    var trickNo = 0;
    var trickStart = 0;
    var passes = 0;
    var lastPlayer = null;
    var newTrick = true;
    var endTrick = function () {
        for (var ri = rows.length - 1; ri >= trickStart; ri--) {
            if (rows[ri].plays.some(function (p) { return p.id === lastPlayer && p.pass !== true; })) {
                rows[ri].winner = lastPlayer;
                rows[ri].done = true;
                break;
            }
        }
        newTrick = true;
        passes = 0;
    };
    var _loop_2 = function (a) {
        var row = rows[rows.length - 1];
        if (newTrick ||
            row === undefined ||
            row.plays.some(function (p) { return col(p.id) >= col(a.id); })) {
            row = {
                plays: [],
                winner: null,
                points: null,
                joined: [],
                num: newTrick ? ++trickNo : null,
                startsTrick: newTrick,
                done: false,
            };
            if (newTrick) {
                trickStart = rows.length;
            }
            rows.push(row);
            newTrick = false;
        }
        row.plays.push({
            id: a.id,
            cards: (_a = a.cards) !== null && _a !== void 0 ? _a : [],
            units: [],
            pass: a.cards === null,
        });
        cells.push({ trick: rows.length - 1, player: a.id });
        if (a.cards === null) {
            passes += 1;
            if (passes === 2) {
                endTrick();
            }
        }
        else {
            passes = 0;
            lastPlayer = a.id;
        }
    };
    for (var _i = 0, actions_1 = actions; _i < actions_1.length; _i++) {
        var a = actions_1[_i];
        _loop_2(a);
    }
    if (finished && !newTrick && lastPlayer !== null) {
        endTrick();
    }
    return { rows: rows, cells: cells };
};
var DDZ_ROUND_STARTS = ["DdzMatchStarted", "DdzNextRound"];
/// The latest Fight the Landlord round in the chat as table rows, or null
/// before any round.
var ddzRowsFromChat = function (messages, order) {
    var _a;
    var start = -1;
    messages.forEach(function (m, i) {
        var _a;
        var type = (_a = m.data) === null || _a === void 0 ? void 0 : _a.variant.type;
        if (type !== undefined && DDZ_ROUND_STARTS.includes(type)) {
            start = i;
        }
    });
    if (start < 0) {
        return null;
    }
    var actions = [];
    var finished = false;
    for (var _i = 0, _b = messages.slice(start + 1); _i < _b.length; _i++) {
        var m = _b[_i];
        var variant = (_a = m.data) === null || _a === void 0 ? void 0 : _a.variant;
        if (variant === undefined || m.data === undefined) {
            continue;
        }
        if (variant.type === "PlayedCards") {
            actions.push({ id: m.data.actor, cards: variant.cards });
        }
        else if (variant.type === "DdzPassed") {
            actions.push({ id: m.data.actor, cards: null });
        }
        else if (variant.type === "DdzRoundFinished") {
            finished = true;
        }
    }
    return ddzRows(actions, finished, order).rows;
};
/// Everyone who played in the latest Fight the Landlord round, in the
/// order they first acted.
var ddzRoundPlayers = function (messages) {
    var _a;
    var start = -1;
    messages.forEach(function (m, i) {
        var _a;
        var type = (_a = m.data) === null || _a === void 0 ? void 0 : _a.variant.type;
        if (type !== undefined && DDZ_ROUND_STARTS.includes(type)) {
            start = i;
        }
    });
    var seen = [];
    var _loop_3 = function (m) {
        var type = (_a = m.data) === null || _a === void 0 ? void 0 : _a.variant.type;
        if (m.data !== undefined &&
            (type === "PlayedCards" || type === "DdzPassed") &&
            !seen.some(function (p) { return p.id === m.data.actor; })) {
            seen.push({ id: m.data.actor, name: m.data.actor_name });
        }
    };
    for (var _i = 0, _b = start < 0 ? [] : messages.slice(start + 1); _i < _b.length; _i++) {
        var m = _b[_i];
        _loop_3(m);
    }
    return seen;
};
/// For a Fight the Landlord replay: the rows, and the cell each step
/// played (steps are `Ddz` states, the first at the start of play, then
/// one per play or pass; see `replay.rs`).
var ddzRowsFromSteps = function (steps) {
    var actions = [];
    var stepOf = [];
    var finished = false;
    steps.forEach(function (step, i) {
        var prev = steps[i - 1];
        if (i === 0 || !("Ddz" in step) || prev === undefined || !("Ddz" in prev)) {
            return;
        }
        var seat = prev.Ddz.game.round.turn;
        if (seat === null || seat === undefined) {
            return;
        }
        var shown = step.Ddz.game.round.table[seat];
        actions.push({
            id: step.Ddz.game.seats[seat],
            cards: shown === null || shown === undefined || shown.length === 0
                ? null
                : shown,
        });
        stepOf.push(i);
        if (step.Ddz.game.round.stage === "Finished") {
            finished = true;
        }
    });
    var first = steps[0];
    var order = first !== undefined && "Ddz" in first ? first.Ddz.game.seats : [];
    var _a = ddzRows(actions, finished, order), rows = _a.rows, cells = _a.cells;
    var cellOf = steps.map(function () { return null; });
    stepOf.forEach(function (s, k) {
        cellOf[s] = cells[k];
    });
    return { tricks: rows, cellOf: cellOf };
};

;// ./src/LiveTrickTable.tsx







/// The current (or just finished) round of a room as a trick table, and
/// whether the room shows one at all.
var useLiveTable = function () {
    var state = react.useContext(AppStateContext).state;
    var gameState = state.gameState;
    var messages = state.messages;
    // Rooms show the plays as a table instead of chat lines, unless the
    // autocounter hides played cards.
    var propagated = propagatedOf(gameState);
    var inRound = gameState !== null &&
        ("Draw" in gameState || "Exchange" in gameState || "Play" in gameState);
    var ddz = gameState !== null &&
        ("Ddz" in gameState || (propagated === null || propagated === void 0 ? void 0 : propagated.player_mode) === "DouDiZhu");
    var showTable = propagated !== null &&
        gameState !== null &&
        propagated.autocounter !== "Off" &&
        propagated.hide_played_cards !== true;
    var table = react.useMemo(function () {
        var _a;
        if (!showTable) {
            return null;
        }
        if (ddz) {
            // In a match its seats; after it, whoever played the last round.
            var players_1 = gameState !== null && "Ddz" in gameState
                ? gameState.Ddz.game.seats.map(function (id) {
                    var _a, _b;
                    return ({
                        id: id,
                        name: (_b = (_a = gameState.Ddz.propagated.players.find(function (p) { return p.id === id; })) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : "",
                    });
                })
                : ddzRoundPlayers(messages);
            var rows = ddzRowsFromChat(messages, players_1.map(function (p) { return p.id; }));
            return rows === null ? null : { players: players_1, tricks: rows };
        }
        // During a round its players are the room's; afterwards (the lobby may
        // have changed) whoever played in it, in the order they first played.
        var players = inRound
            ? ((_a = propagated === null || propagated === void 0 ? void 0 : propagated.players) !== null && _a !== void 0 ? _a : [])
            : roundPlayers(messages);
        var t = tricksFromChat(messages, players.length);
        return t === null ? null : { players: players, tricks: t };
    }, [messages, showTable, inRound, propagated, gameState, ddz]);
    var lastTeam = react.useRef([]);
    if (gameState !== null && "Play" in gameState) {
        lastTeam.current = gameState.Play.landlords_team;
    }
    else if (inRound) {
        lastTeam.current = [];
    }
    else if (gameState !== null && "Ddz" in gameState) {
        var seat = gameState.Ddz.game.round.landlord;
        lastTeam.current =
            seat === null || seat === undefined
                ? []
                : [gameState.Ddz.game.seats[seat]];
    }
    return { showTable: showTable, table: table, ddz: ddz, team: lastTeam.current };
};
/// Whether a round is being played (the arrow keys browse only then).
var isPlaying = function (gameState) {
    return gameState !== null &&
        ("Play" in gameState ||
            ("Ddz" in gameState && gameState.Ddz.game.round.stage === "Playing"));
};
/// Where the live table is browsed to: an index into its plays in order,
/// or null to follow the game.
var CursorContext = react.createContext({ cursor: null, setCursor: function () { } });
var flatten = function (tricks) {
    return tricks.flatMap(function (t, ti) { return t.plays.map(function (p) { return ({ trick: ti, player: p.id }); }); });
};
/// Left / right step through the plays of the live round, as in a replay;
/// right past the newest play goes back to the game (so do a new round
/// and a takeback). The board shows the trick as it stood; hands stay live.
/// Only while the round is being played: not between rounds.
var TrickBrowseProvider = function (props) {
    var state = react.useContext(AppStateContext).state;
    var _a = useLiveTable(), table = _a.table, ddz = _a.ddz;
    var _b = react.useState(null), cursor = _b[0], setCursor = _b[1];
    var cells = react.useMemo(function () { return (table === null ? [] : flatten(table.tricks)); }, [table]);
    var n = cells.length;
    var gameState = state.gameState;
    var playing = isPlaying(gameState);
    react.useEffect(function () {
        if (!playing) {
            setCursor(null);
        }
    }, [playing]);
    // A new round, or a play taken back: back to the game.
    var prevN = react.useRef(n);
    react.useEffect(function () {
        if (n < prevN.current) {
            setCursor(null);
        }
        prevN.current = n;
    }, [n]);
    var lastTrick = table === null || table === void 0 ? void 0 : table.tricks[table.tricks.length - 1];
    // The live board shows the newest play unless its trick is complete
    // (Fight the Landlord: always, until the next play).
    var liveShowsLast = table !== null &&
        lastTrick !== undefined &&
        (ddz || lastTrick.plays.length < table.players.length);
    react.useEffect(function () {
        var onKey = function (evt) {
            var target = evt.target;
            if (n === 0 ||
                !playing ||
                evt.altKey ||
                evt.ctrlKey ||
                evt.metaKey ||
                (target !== null &&
                    (target.tagName === "INPUT" ||
                        target.tagName === "TEXTAREA" ||
                        target.tagName === "SELECT" ||
                        target.isContentEditable))) {
                return;
            }
            if (evt.key === "ArrowLeft") {
                evt.preventDefault();
                setCursor(function (c) {
                    return c === null
                        ? Math.max(0, liveShowsLast ? n - 2 : n - 1)
                        : Math.max(0, c - 1);
                });
            }
            else if (evt.key === "ArrowRight") {
                evt.preventDefault();
                setCursor(function (c) { return (c === null || c >= n - 1 ? null : c + 1); });
            }
        };
        window.addEventListener("keydown", onKey);
        return function () { return window.removeEventListener("keydown", onKey); };
    }, [n, liveShowsLast, playing]);
    var trick = react.useMemo(function () {
        if (cursor === null ||
            table === null ||
            cells[cursor] === undefined ||
            gameState === null ||
            !("Play" in gameState)) {
            return null;
        }
        var cell = cells[cursor];
        var t = table.tricks[cell.trick];
        var shown = t.plays.slice(0, t.plays.findIndex(function (p) { return p.id === cell.player; }) + 1);
        var complete = shown.length === table.players.length;
        return {
            played_cards: shown.map(function (p) { return ({
                id: p.id,
                cards: p.cards,
                bad_throw_cards: [],
            }); }),
            player_queue: [],
            current_winner: complete ? t.winner : null,
            trump: gameState.Play.trump,
        };
    }, [cursor, cells, table, gameState]);
    var ddzTable = react.useMemo(function () {
        if (cursor === null ||
            table === null ||
            cells[cursor] === undefined ||
            gameState === null ||
            !("Ddz" in gameState)) {
            return null;
        }
        var cell = cells[cursor];
        var seats = gameState.Ddz.game.seats;
        var start = cell.trick;
        while (start > 0 && table.tricks[start].startsTrick !== true) {
            start -= 1;
        }
        var out = seats.map(function () { return null; });
        for (var ri = start; ri <= cell.trick; ri++) {
            for (var _i = 0, _a = table.tricks[ri].plays; _i < _a.length; _i++) {
                var p = _a[_i];
                out[seats.indexOf(p.id)] = p.pass === true ? [] : p.cards;
                if (ri === cell.trick && p.id === cell.player) {
                    return out;
                }
            }
        }
        return out;
    }, [cursor, cells, table, gameState]);
    return (react.createElement(CursorContext.Provider, { value: { cursor: cursor, setCursor: setCursor } },
        react.createElement(TrickBrowseContext.Provider, { value: { trick: trick, ddzTable: ddzTable } }, props.children)));
};
/// The table of the live room. It sits in the chat column, or under the
/// game on touch screens (`tt-side` / `tt-inline`, see style.css), or in the
/// phone layout's log tab, where tapping a play does not browse to it (the
/// board is on another tab).
var LiveTrickTable = function (props) {
    var phone = usePhone();
    var _a = useLiveTable(), table = _a.table, team = _a.team, ddz = _a.ddz;
    var _b = react.useContext(CursorContext), cursor = _b.cursor, setCursor = _b.setCursor;
    var state = react.useContext(AppStateContext).state;
    var playing = isPlaying(state.gameState);
    var cells = react.useMemo(function () { return (table === null ? [] : flatten(table.tricks)); }, [table]);
    if (table === null || table.tricks.length === 0) {
        return null;
    }
    return (react.createElement("div", { className: props.className },
        react.createElement(src_TrickTable, { players: table.players, tricks: table.tricks, follow: cursor === null, team: team, showPoints: !ddz, current: cursor === null ? null : cells[cursor], onSelect: playing && !phone
                ? function (c) {
                    var i = cells.findIndex(function (x) { return x.trick === c.trick && x.player === c.player; });
                    setCursor(i < 0 || i === cells.length - 1 ? null : i);
                }
                : undefined })));
};
/* harmony default export */ const src_LiveTrickTable = (LiveTrickTable);

;// ./src/Chat.tsx







var ROUND_STARTS = ["StartingGame", "DdzMatchStarted", "DdzNextRound"];
/// The chat of the round that just ended: from its first line to the end,
/// or null when no round has ended yet.
var lastRound = function (messages) {
    var start = -1;
    messages.forEach(function (m, i) {
        var _a;
        var type = (_a = m.data) === null || _a === void 0 ? void 0 : _a.variant.type;
        if (type !== undefined && ROUND_STARTS.includes(type)) {
            start = i;
        }
    });
    return start < 0 ? null : messages.slice(start);
};
/// Copy the rendered chat of a round (cards and suit colours as shown in
/// the game) to the clipboard and download it as text.
var exportRound = function (el) {
    if (el === null) {
        return;
    }
    var selection = window.getSelection();
    if (selection !== null) {
        var range = document.createRange();
        range.selectNodeContents(el);
        selection.removeAllRanges();
        selection.addRange(range);
        document.execCommand("copy");
        selection.removeAllRanges();
    }
    var url = URL.createObjectURL(new Blob([el.innerText.trim() + "\n"], { type: "text/plain" }));
    var a = document.createElement("a");
    a.href = url;
    a.download = "round-chat.txt";
    a.click();
    URL.revokeObjectURL(url);
};
var Chat = function (props) {
    var anchor = react.useRef(null);
    var exportRef = react.useRef(null);
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var settings = react.useContext(SettingsContext);
    var state = react.useContext(AppStateContext).state;
    var filter = react.useMemo(function () {
        return settings.chatFilterEnabled ? chatFilterRegex(settings.chatFilter) : null;
    }, [settings.chatFilter, settings.chatFilterEnabled]);
    var gameState = state.gameState;
    // Between rounds: the lobby, or a Fight the Landlord round that is over.
    var roundOver = gameState !== null &&
        ("Initialize" in gameState ||
            ("Ddz" in gameState && gameState.Ddz.game.round.stage === "Finished"));
    var finished = roundOver ? lastRound(props.messages) : null;
    var showTable = useLiveTable().showTable;
    var chatMessages = showTable
        ? props.messages.filter(function (m) {
            var _a;
            var type = (_a = m.data) === null || _a === void 0 ? void 0 : _a.variant.type;
            return (type !== "PlayedCards" &&
                type !== "TookBackPlay" &&
                type !== "TrickWon" &&
                type !== "DdzPassed");
        })
        : props.messages;
    react.useEffect(function () {
        var _a;
        if (anchor.current !== null) {
            var rect = anchor.current.getBoundingClientRect();
            var html = document.documentElement;
            var isVisible = rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || html.clientHeight) &&
                rect.right <= (window.innerWidth || html.clientWidth);
            if (isVisible) {
                (_a = anchor.current) === null || _a === void 0 ? void 0 : _a.scrollIntoView({ block: "nearest", inline: "start" });
            }
        }
    }, [props.messages]);
    var messagesRef = react.useRef(null);
    react.useEffect(function () {
        if (props.phone === true && messagesRef.current !== null) {
            messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
        }
    }, [props.messages, props.phone]);
    var handleSubmit = function (message) { return send({ Message: message }); };
    return (react.createElement(react.Fragment, null, !settings.hideChatBox && (react.createElement("div", { className: props.phone === true ? "chat-phone" : "chat" },
        react.createElement("div", { className: "messages", ref: messagesRef },
            visibleChat(chatMessages, filter, settings.showBlockedNotice).map(function (item) {
                return "blocked" in item ? (react.createElement("p", { className: "message game-message", key: item.index },
                    react.createElement("span", null, "GAME: "),
                    item.blocked,
                    " blocked message",
                    item.blocked === 1 ? "" : "s")) : (react.createElement(src_ChatMessage, { message: item.message, key: item.index }));
            }),
            react.createElement("div", { className: "chat-anchor", ref: anchor })),
        finished !== null ? (react.createElement("div", { ref: exportRef, "aria-hidden": "true", style: { position: "fixed", left: "-10000px", width: "40em" } }, finished.map(function (m, i) { return (react.createElement(src_ChatMessage, { message: m, key: i })); }))) : null,
        finished !== null ? (react.createElement("button", { type: "button", className: "normal", onClick: function () { return exportRound(exportRef.current); } }, "Export round")) : null,
        react.createElement(src_ChatInput, { onSubmit: handleSubmit }),
        props.phone === true ? null : react.createElement(src_LiveTrickTable, { className: "tt-side" })))));
};
/* harmony default export */ const src_Chat = (Chat);

;// ./src/ProgressBar.tsx

var CheckpointCircle = function (props) {
    return (react.createElement("div", { style: {
            position: "relative",
            left: props.position,
            transform: "translate(-50%, 0%)",
            backgroundColor: props.color,
            marginTop: props.marginTop,
            height: "30px",
            width: "30px",
            borderWidth: "5px",
            borderStyle: "solid",
            borderColor: props.borderColor !== undefined ? props.borderColor : props.color,
            borderRadius: "25px",
        } },
        react.createElement("div", { style: {
                width: "100%",
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            } }, props.text)));
};
var convertToPercentage = function (proportion) {
    proportion = Math.max(0, Math.min(1, proportion));
    return (100 * proportion).toFixed(2) + "%";
};
var ProgressBar = function (props) {
    var landlordColor = "#d9534f";
    var challengerColor = "#5bc0de";
    var neutralColor = "lightgray";
    var totalPoints = props.totalPoints, challengerPoints = props.challengerPoints, landlordPoints = props.landlordPoints;
    var checkpointColors = props.checkpoints.map(function (checkpoint) {
        if (challengerPoints >= checkpoint) {
            return challengerColor;
        }
        else if (landlordPoints >= totalPoints - checkpoint) {
            return landlordColor;
        }
        else {
            return neutralColor;
        }
    });
    var landlordPosition = convertToPercentage((totalPoints - landlordPoints) / totalPoints);
    var landlordWidth = convertToPercentage(landlordPoints / totalPoints);
    var challengerPosition = convertToPercentage(challengerPoints / totalPoints);
    return (react.createElement("div", { style: { color: "#000", padding: "0px 5px" } },
        react.createElement("div", { style: {
                width: "100%",
                borderRadius: "5px",
                backgroundColor: "lightgray",
            } },
            react.createElement("div", { style: {
                    width: challengerPosition,
                    height: "20px",
                    borderRadius: "5px",
                    backgroundColor: challengerColor,
                } }),
            !props.hideLandlordPoints && (react.createElement("div", { className: "progress-bar-landlord", style: {
                    marginTop: "-20px",
                    position: "relative",
                    left: landlordPosition,
                    width: landlordWidth,
                    height: "20px",
                    borderRadius: "5px",
                    backgroundColor: landlordColor,
                } }))),
        props.checkpoints.map(function (checkpoint, i) {
            return (react.createElement(CheckpointCircle, { key: i, text: checkpoint, color: checkpointColors[i], position: convertToPercentage(checkpoint / totalPoints), marginTop: i === 0 ? "-30px" : "-40px" }));
        }),
        react.createElement(CheckpointCircle, { text: challengerPoints, color: "#fff", borderColor: challengerColor, position: challengerPosition, marginTop: "-40px" }),
        !props.hideLandlordPoints && (react.createElement(CheckpointCircle, { text: totalPoints - landlordPoints, color: "#fff", borderColor: landlordColor, position: landlordPosition, marginTop: "-40px" }))));
};
/* harmony default export */ const src_ProgressBar = (ProgressBar);

;// ./src/LabeledPlay.tsx



var LabeledPlay = function (props) {
    var className = classnames_default()("label", {
        next: props.next !== undefined &&
            props.next !== null &&
            props.id === props.next,
    });
    var cards = (props.cards || []).map(function (card, idx) { return (react.createElement(src_Card, { card: card, key: idx, trump: props.trump, collapseRight: idx !== (props.cards || []).length - 1 })); });
    var groupedCards = props.groupedCards !== undefined
        ? props.groupedCards.map(function (c, gidx) { return (react.createElement("div", { className: "card-group", key: gidx }, c.map(function (card, idx) { return (react.createElement(src_Card, { trump: props.trump, card: card, key: "".concat(gidx, "-").concat(idx), collapseRight: idx !== c.length - 1 })); }))); })
        : cards;
    return (react.createElement("div", { className: classnames_default()("labeled-play", props.className, {
            clickable: props.onClick !== undefined,
        }), onClick: props.onClick !== undefined
            ? function (evt) {
                evt.preventDefault();
                if (props.onClick) {
                    props.onClick();
                }
            }
            : undefined },
        react.createElement("div", { className: "play" }, groupedCards),
        props.moreCards !== undefined && props.moreCards.length > 0 ? (react.createElement("div", { className: "play more" }, props.moreCards.map(function (card, idx) { return (react.createElement(src_Card, { trump: props.trump, card: card, key: idx, smaller: true, collapseRight: props.moreCards && idx !== props.moreCards.length - 1 })); }))) : null,
        react.createElement("div", { className: className }, props.label)));
};
/* harmony default export */ const src_LabeledPlay = (LabeledPlay);

;// ./src/Points.tsx
var Points_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var Points_generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};










var calculatePoints = function (players, landlordTeam, points, penalties) {
    var pointsPerPlayer = util_object.mapValues(points, function (cards) {
        return array.sum(cards.map(function (card) { return cardLookup[card].points; }));
    });
    var totalPointsPlayed = array.sum(Object.values(pointsPerPlayer));
    var nonLandlordPoints = array.sum(players
        .filter(function (p) { return !landlordTeam.includes(p.id); })
        .map(function (p) { return pointsPerPlayer[p.id]; }));
    var nonLandlordPointsWithPenalties = nonLandlordPoints;
    players.forEach(function (p) {
        var penalty = penalties[p.id];
        if (penalty > 0) {
            if (landlordTeam.includes(p.id)) {
                nonLandlordPointsWithPenalties += penalty;
            }
            else {
                nonLandlordPointsWithPenalties -= penalty;
            }
        }
    });
    return {
        nonLandlordPoints: nonLandlordPoints,
        nonLandlordPointsWithPenalties: nonLandlordPointsWithPenalties,
        totalPointsPlayed: totalPointsPlayed,
    };
};
var Points = function (props) {
    var pointsPerPlayer = util_object.mapValues(props.points, function (cards) {
        return array.sum(cards.map(function (card) { return cardLookup[card].points; }));
    });
    var settings = react.useContext(SettingsContext);
    var engine = useEngine();
    var _a = react.useState(null), scoreData = _a[0], setScoreData = _a[1];
    var _b = react.useState([]), scoreTransitions = _b[0], setScoreTransitions = _b[1];
    var _c = react.useState(100), totalPoints = _c[0], setTotalPoints = _c[1];
    var _d = react.useState(true), isLoading = _d[0], setIsLoading = _d[1];
    var _e = calculatePoints(props.players, props.landlordTeam, props.points, props.penalties), totalPointsPlayed = _e.totalPointsPlayed, nonLandlordPointsWithPenalties = _e.nonLandlordPointsWithPenalties, nonLandlordPoints = _e.nonLandlordPoints;
    var penaltyDelta = nonLandlordPointsWithPenalties - nonLandlordPoints;
    react.useEffect(function () {
        setIsLoading(true);
        // Load both computeScore and explainScoring in parallel
        var loadData = function () { return Points_awaiter(void 0, void 0, void 0, function () {
            var scoringKey, scoringResult, promises, results, scoreResult, error_1;
            return Points_generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 2, , 3]);
                        scoringKey = (0,cachePrefill/* getExplainScoringKey */.O3)(props.gameScoringParameters, props.smallerTeamSize, props.decks);
                        scoringResult = cachePrefill/* explainScoringCache */.L9[scoringKey];
                        promises = [
                            engine.computeScore({
                                params: props.gameScoringParameters,
                                decks: props.decks,
                                smaller_landlord_team_size: props.smallerTeamSize,
                                non_landlord_points: nonLandlordPointsWithPenalties,
                            }),
                        ];
                        if (!scoringResult) {
                            promises.push(engine.explainScoring({
                                params: props.gameScoringParameters,
                                smaller_landlord_team_size: props.smallerTeamSize,
                                decks: props.decks,
                            }));
                        }
                        return [4 /*yield*/, Promise.all(promises)];
                    case 1:
                        results = _a.sent();
                        scoreResult = results[0];
                        if (!scoringResult && results.length > 1) {
                            scoringResult = results[1];
                            cachePrefill/* explainScoringCache */.L9[scoringKey] = scoringResult;
                        }
                        setScoreData(scoreResult);
                        setScoreTransitions(scoringResult.results);
                        setTotalPoints(scoringResult.total_points);
                        setIsLoading(false);
                        return [3 /*break*/, 3];
                    case 2:
                        error_1 = _a.sent();
                        console.error("Error computing score:", error_1);
                        // Fallback to defaults
                        setScoreData({
                            score: {
                                landlord_won: false,
                                landlord_bonus: false,
                                landlord_delta: 0,
                                non_landlord_delta: 0,
                            },
                            next_threshold: 0,
                        });
                        setScoreTransitions([]);
                        setTotalPoints(100);
                        setIsLoading(false);
                        return [3 /*break*/, 3];
                    case 3: return [2 /*return*/];
                }
            });
        }); };
        loadData();
    }, [
        props.gameScoringParameters,
        props.decks,
        props.smallerTeamSize,
        nonLandlordPointsWithPenalties,
        engine,
    ]);
    if (isLoading || !scoreData) {
        return react.createElement("div", null, "Loading scores...");
    }
    var score = scoreData.score, nextThreshold = scoreData.next_threshold;
    var playerPointElements = props.players.map(function (player) {
        var onLandlordTeam = props.landlordTeam.includes(player.id);
        var cards = props.points[player.id].length > 0 ? props.points[player.id] : ["🂠"];
        var penalty = player.id in props.penalties ? props.penalties[player.id] : 0;
        if (props.hideLandlordPoints && onLandlordTeam) {
            return null;
        }
        else {
            return (react.createElement(src_LabeledPlay, { key: player.id, trump: props.trump, className: classnames_default()({ landlord: onLandlordTeam }), label: "".concat(player.name, ": ").concat(pointsPerPlayer[player.id] - penalty, "\u5206"), cards: cards }));
        }
    });
    // TODO: Pass the landlord as a Player object instead of numeric ID
    var landlord = props.players.find(function (p) { return p.id === props.landlord; });
    var thresholdStr = "";
    if (score.landlord_won) {
        thresholdStr = "".concat(landlord === null || landlord === void 0 ? void 0 : landlord.name, "'s team will go up ").concat(score.landlord_delta, " level").concat(score.landlord_delta === 1 ? "" : "s");
        if (score.landlord_bonus) {
            thresholdStr += ", including a small-team bonus";
        }
    }
    else if (score.non_landlord_delta === 0) {
        thresholdStr = "Neither team will go up a level";
    }
    else {
        thresholdStr = "The attacking team will go up ".concat(score.non_landlord_delta, " level").concat(score.non_landlord_delta === 1 ? "" : "s");
    }
    thresholdStr += " (next threshold: ".concat(nextThreshold, "\u5206)");
    return (react.createElement("div", { className: "points" },
        react.createElement("h2", null, "Points"),
        !settings.showPointsAboveGame && (react.createElement(src_ProgressBar, { checkpoints: scoreTransitions
                .map(function (transition) { return transition.point_threshold; })
                .filter(function (threshold) { return threshold >= 10 && threshold < totalPoints; }), totalPoints: totalPoints, landlordPoints: totalPointsPlayed - nonLandlordPoints, challengerPoints: nonLandlordPointsWithPenalties, hideLandlordPoints: props.hideLandlordPoints })),
        react.createElement("p", null,
            penaltyDelta === 0
                ? nonLandlordPoints
                : "".concat(nonLandlordPoints, " + ").concat(penaltyDelta),
            "\u5206",
            props.hideLandlordPoints ? null : " / ".concat(totalPointsPlayed, "\u5206"),
            " stolen from ", landlord === null || landlord === void 0 ? void 0 :
            landlord.name,
            "'s team. ",
            thresholdStr),
        playerPointElements));
};
var ProgressBarDisplay = function (props) {
    var engine = useEngine();
    var _a = react.useState([]), scoreTransitions = _a[0], setScoreTransitions = _a[1];
    var _b = react.useState(0), totalPoints = _b[0], setTotalPoints = _b[1];
    var _c = react.useState(true), isLoading = _c[0], setIsLoading = _c[1];
    var _d = calculatePoints(props.players, props.landlordTeam, props.points, props.penalties), totalPointsPlayed = _d.totalPointsPlayed, nonLandlordPointsWithPenalties = _d.nonLandlordPointsWithPenalties, nonLandlordPoints = _d.nonLandlordPoints;
    react.useEffect(function () {
        setIsLoading(true);
        var loadScoring = function () { return Points_awaiter(void 0, void 0, void 0, function () {
            var scoringKey, result, error_2;
            return Points_generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        _a.trys.push([0, 3, , 4]);
                        scoringKey = (0,cachePrefill/* getExplainScoringKey */.O3)(props.gameScoringParameters, props.smallerTeamSize, props.decks);
                        result = cachePrefill/* explainScoringCache */.L9[scoringKey];
                        if (!!result) return [3 /*break*/, 2];
                        return [4 /*yield*/, engine.explainScoring({
                                params: props.gameScoringParameters,
                                smaller_landlord_team_size: props.smallerTeamSize,
                                decks: props.decks,
                            })];
                    case 1:
                        result = _a.sent();
                        cachePrefill/* explainScoringCache */.L9[scoringKey] = result;
                        _a.label = 2;
                    case 2:
                        setScoreTransitions(result.results);
                        setTotalPoints(result.total_points);
                        setIsLoading(false);
                        return [3 /*break*/, 4];
                    case 3:
                        error_2 = _a.sent();
                        console.error("Error explaining scoring:", error_2);
                        setScoreTransitions([]);
                        setTotalPoints(100); // Default total
                        setIsLoading(false);
                        return [3 /*break*/, 4];
                    case 4: return [2 /*return*/];
                }
            });
        }); };
        loadScoring();
    }, [props.gameScoringParameters, props.smallerTeamSize, props.decks, engine]);
    if (isLoading) {
        return react.createElement("div", null, "Loading progress bar...");
    }
    return (react.createElement(src_ProgressBar, { checkpoints: scoreTransitions
            .map(function (transition) { return transition.point_threshold; })
            .filter(function (threshold) { return threshold >= 10 && threshold < totalPoints; }), totalPoints: totalPoints, landlordPoints: totalPointsPlayed - nonLandlordPoints, challengerPoints: nonLandlordPointsWithPenalties, hideLandlordPoints: props.hideLandlordPoints }));
};
/* harmony default export */ const src_Points = (Points);

;// ./src/ResetButton.tsx


/// The name of the player (or observer) who requested a reset, if any.
var findRequester = function (state) {
    var _a, _b, _c;
    var players = [];
    var observers = [];
    var requested;
    if ("Draw" in state) {
        players = state.Draw.propagated.players;
        observers = state.Draw.propagated.observers;
        requested = state.Draw.player_requested_reset;
    }
    else if ("Exchange" in state) {
        players = state.Exchange.propagated.players;
        observers = state.Exchange.propagated.observers;
        requested = state.Exchange.player_requested_reset;
    }
    else if ("Play" in state) {
        players = state.Play.propagated.players;
        observers = state.Play.propagated.observers;
        requested = state.Play.player_requested_reset;
    }
    else if ("Ddz" in state) {
        players = state.Ddz.propagated.players;
        observers = state.Ddz.propagated.observers;
        requested = state.Ddz.player_requested_reset;
    }
    if (requested === null || requested === undefined) {
        return undefined;
    }
    // The requester may have become an observer since asking (or, in older
    // rooms, may have asked as one), so look in both lists.
    return ((_b = (_a = players.find(function (p) { return p.id === requested; })) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : (_c = observers.find(function (p) { return p.id === requested; })) === null || _c === void 0 ? void 0 : _c.name);
};
var ResetButton = function (props) {
    var _a;
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var requester = findRequester(props.state);
    var ownNames = (_a = props.names) !== null && _a !== void 0 ? _a : [props.name];
    if (requester == null) {
        return (react.createElement("div", { className: "reset-block" },
            react.createElement("a", { href: window.location.href, onClick: function (evt) {
                    evt.preventDefault();
                    send({ Action: "ResetGame" });
                }, title: "Request to return to the game settings screen and re-deal all cards" }, "Reset game")));
    }
    else if (ownNames.includes(requester)) {
        return (react.createElement("div", { className: "reset-block" },
            react.createElement("p", null, "Waiting for confirmation..."),
            react.createElement("a", { href: window.location.href, onClick: function (evt) {
                    evt.preventDefault();
                    send({ Action: "CancelResetGame" });
                }, title: "Continue playing the game" }, "Cancel")));
    }
    else {
        return (react.createElement("div", { className: "reset-block" },
            react.createElement("p", null,
                requester,
                " wants to reset the game"),
            react.createElement("a", { href: window.location.href, onClick: function (evt) {
                    evt.preventDefault();
                    send({ Action: "ResetGame" });
                }, title: "Return to the game settings screen and re-deal all cards", style: {
                    marginRight: "8px",
                } }, "Accept"),
            react.createElement("a", { href: window.location.href, onClick: function (evt) {
                    evt.preventDefault();
                    send({ Action: "CancelResetGame" });
                }, title: "Continue playing the game" }, "Cancel")));
    }
};
/* harmony default export */ const src_ResetButton = (ResetButton);

;// ./src/SeatProvider.tsx


/// Rewrites a client message so that a plain `{Action: X}` is performed as
/// the given seat: `{ActionAs: [playerId, X]}`. Every other message shape
/// (`{Message: ...}`, `"Beep"`, `{Kick: ...}`, an existing `ActionAs`, ...)
/// is passed through untouched.
var bindActionToSeat = function (playerId, msg) {
    if (msg !== null &&
        typeof msg === "object" &&
        !Array.isArray(msg) &&
        "Action" in msg &&
        !("ActionAs" in msg)) {
        return { ActionAs: [playerId, msg.Action] };
    }
    return msg;
};
/// Provides a `WebsocketContext` whose `send` binds actions to one seat of a
/// 1v1 connection. Everything rendered underneath (Draw / Exchange / Play,
/// BidArea, Cards, BeepButton, ...) keeps using `WebsocketContext.send` and
/// automatically acts as that seat.
var SeatProvider = function (props) {
    var parent = react.useContext(WebsocketProvider_WebsocketContext);
    var playerId = props.playerId;
    var value = react.useMemo(function () { return ({
        send: function (msg) { return parent.send(bindActionToSeat(playerId, msg)); },
    }); }, [parent, playerId]);
    return (react.createElement(WebsocketProvider_WebsocketContext.Provider, { value: value }, props.children));
};
/// The (possibly seat-bound) send function of the nearest provider.
var useSeatSend = function () {
    return React.useContext(WebsocketContext).send;
};
/* harmony default export */ const src_SeatProvider = (SeatProvider);

;// ./src/PhoneSeats.tsx






/// Set for each of the two frames of a 1v1 player: which seat it is, and
/// which one is on screen.
var PhoneSeatContext = react.createContext(null);
/// 1v1 in the phone layout: one seat's screen at a time, moving to the seat
/// whose turn it is. Both stay mounted, so the other keeps drawing, its
/// selection and its autoplay.
var PhoneSeats = function (props) {
    var seats = props.seats, next = props.next;
    var _a = react.useState(seats[0].id), shown = _a[0], show = _a[1];
    react.useEffect(function () {
        if (next !== null && seats.some(function (s) { return s.id === next; })) {
            show(next);
        }
    }, [next]);
    var current = seats.some(function (s) { return s.id === shown; }) ? shown : seats[0].id;
    return (react.createElement(react.Fragment, null, seats.map(function (seat) { return (react.createElement(PhoneSeatContext.Provider, { key: seat.id, value: { self: seat.id, shown: current, seats: seats, next: next, show: show } },
        react.createElement(src_SeatProvider, { playerId: seat.id }, props.children(seat)))); })));
};
/// Before there is a trump, the cards of the rank being played sort as one.
var trumpFor = function (gameState, seat, trump) {
    var _a;
    if (!("Draw" in gameState)) {
        return trump;
    }
    var _b = gameState.Draw.propagated, landlord = _b.landlord, players = _b.players;
    var level = (_a = players.find(function (p) { return p.id === (landlord !== null && landlord !== void 0 ? landlord : seat); })) === null || _a === void 0 ? void 0 : _a.level;
    return level === undefined || level === "NT"
        ? trump
        : { NoTrump: { number: level } };
};
var CompactHand = function (props) {
    var _a;
    var phase = handsOf(props.gameState);
    var groups = useSortedHand(phase === null || phase === void 0 ? void 0 : phase.hands.hands[props.seat], trumpFor(props.gameState, props.seat, (_a = phase === null || phase === void 0 ? void 0 : phase.trump) !== null && _a !== void 0 ? _a : { NoTrump: {} }));
    return (react.createElement(react.Fragment, null, groups.map(function (group, idx) { return (react.createElement("span", { className: "phone-seat-suit", key: idx }, group.map(function (c) { return (react.createElement(src_InlineCard, { card: c.card, key: "".concat(c.card, "#").concat(c.n) })); }))); })));
};
/// The switch between the two seats, with the hand that is not on screen.
var SeatSwitch = function (props) {
    var ctx = react.useContext(PhoneSeatContext);
    if (ctx === null) {
        return null;
    }
    var other = ctx.seats.find(function (s) { return s.id !== ctx.self; });
    return (react.createElement("div", { className: "phone-seats" },
        react.createElement("div", { className: "phone-tabs" }, ctx.seats.map(function (s) { return (react.createElement("button", { key: s.id, type: "button", className: classnames_default()({
                open: s.id === ctx.self,
                next: s.id === ctx.next,
            }), onClick: function () { return ctx.show(s.id); } }, s.name)); })),
        other !== undefined ? (react.createElement("button", { type: "button", className: "phone-seat-hand", "aria-label": other.name, onClick: function () { return ctx.show(other.id); } },
            react.createElement(CompactHand, { gameState: props.gameState, seat: other.id }))) : null));
};
/* harmony default export */ const src_PhoneSeats = (PhoneSeats);

;// ./src/ddz/ddzInfo.ts
/// The stake and what raised it, once there is a landlord.
var ddzInfo = function (round) {
    var _a, _b;
    var landlord = (_a = round.landlord) !== null && _a !== void 0 ? _a : null;
    if (landlord === null) {
        return [];
    }
    var info = ["Stake ".concat(round.stake)];
    var doubled = round.doubles.some(function (d, seat) { return seat !== landlord && d === true; });
    if (doubled) {
        info.push(round.doubles[landlord] === true ? "redoubled" : "doubled");
    }
    if (round.bombs > 0) {
        info.push("bombs ".concat(round.bombs));
    }
    if (((_b = round.result) === null || _b === void 0 ? void 0 : _b.spring) === true) {
        info.push("spring");
    }
    return info;
};

;// ./src/PhoneFrame.tsx
















/// The open tab outlives the phase components, so it is kept in `Game`.
var PhoneTabContext = react.createContext({ tab: "main", setTab: function () { }, unread: 0 });
/// Also counts the chat messages from other people that arrived while the
/// chat was closed (not game lines, nor the history sent on joining).
var PhoneTabProvider = function (props) {
    var state = react.useContext(AppStateContext).state;
    var _a = react.useState("main"), tab = _a[0], setTab = _a[1];
    var _b = react.useState(0), unread = _b[0], setUnread = _b[1];
    var messages = state.messages, name = state.name;
    var previous = react.useRef(messages);
    react.useEffect(function () {
        var last = previous.current[previous.current.length - 1];
        previous.current = messages;
        if (tab === "chat") {
            setUnread(0);
            return;
        }
        if (last === undefined) {
            return;
        }
        var seen = messages.lastIndexOf(last);
        if (seen < 0) {
            // A reconnect replaces the lines with equal ones.
            var key = JSON.stringify(last);
            seen = messages.map(function (m) { return JSON.stringify(m); }).lastIndexOf(key);
        }
        if (seen < 0) {
            return;
        }
        var fresh = messages
            .slice(seen + 1)
            .filter(function (m) { return m.from_game !== true && m.from !== name; }).length;
        if (fresh > 0) {
            setUnread(function (n) { return n + fresh; });
        }
    }, [messages, tab, name]);
    return (react.createElement(PhoneTabContext.Provider, { value: { tab: tab, setTab: setTab, unread: unread } }, props.children));
};
var TrumpLabel = function (props) {
    var trump = props.trump;
    if ("Standard" in trump) {
        var _a = trump.Standard, suit_1 = _a.suit, rank_1 = _a.number;
        var card = preloadedCards/* default */.A.find(function (c) { return c.typ === suit_1 && c.number === rank_1; });
        return (react.createElement("span", null,
            "Trump: ",
            card === undefined ? rank_1 : react.createElement(src_InlineCard, { card: card.value })));
    }
    var rank = trump.NoTrump.number;
    return (react.createElement("span", null,
        "No trump",
        rank === undefined || rank === null ? "" : ", rank ".concat(rank)));
};
/// Trump, and the attacking team's points once the round is being played; the
/// stake in Fight the Landlord.
var Status = function (props) {
    var gameState = props.gameState;
    if ("Exchange" in gameState) {
        return react.createElement(TrumpLabel, { trump: gameState.Exchange.trump });
    }
    if ("Play" in gameState) {
        var p = gameState.Play;
        var nonLandlordPointsWithPenalties = calculatePoints(p.propagated.players, p.landlords_team, p.points, p.penalties).nonLandlordPointsWithPenalties;
        return (react.createElement(react.Fragment, null,
            react.createElement(TrumpLabel, { trump: p.trump }),
            react.createElement("span", null,
                nonLandlordPointsWithPenalties,
                "\u5206")));
    }
    if ("Ddz" in gameState) {
        return react.createElement("span", null, ddzInfo(gameState.Ddz.game.round).join(" · "));
    }
    return null;
};
/// The in-room screen of the phone layout: status and tabs at the top, the
/// open tab scrolling in the middle, buttons and the hand fixed below. Each
/// phase renders its own.
var PhoneFrame = function (props) {
    var _a, _b, _c, _d;
    var state = react.useContext(AppStateContext).state;
    var _e = react.useContext(PhoneTabContext), tab = _e.tab, setTab = _e.setTab, unread = _e.unread;
    var showTable = useLiveTable().showTable;
    // The 1v1 seat that is not on screen: kept mounted for its buttons' state.
    var seat = react.useContext(PhoneSeatContext);
    var hidden = seat !== null && seat.self !== seat.shown;
    var gameState = state.gameState;
    var inRound = !("Initialize" in gameState);
    var names = (_b = (_a = state.seats) === null || _a === void 0 ? void 0 : _a.names) !== null && _b !== void 0 ? _b : [state.name];
    var resetRequested = findRequester(gameState) !== undefined;
    var reset = inRound ? (react.createElement(src_ResetButton, { state: gameState, name: state.name, names: names })) : null;
    var tabs = [["main", props.title]];
    if (showTable) {
        tabs.push(["log", "Log"]);
    }
    if (!state.settings.hideChatBox) {
        tabs.push(["chat", unread > 0 ? "Chat (".concat(unread, ")") : "Chat"]);
    }
    // A tab can go away (a setting changed) while it is open.
    var open = tabs.some(function (_a) {
        var t = _a[0];
        return t === tab;
    }) ? tab : "main";
    return (react.createElement("div", { className: "phone-frame", style: hidden ? { display: "none" } : undefined },
        react.createElement("div", { className: "phone-top" },
            react.createElement(Status, { gameState: gameState }),
            react.createElement("a", { className: "phone-leave", href: window.location.pathname, onClick: function (evt) {
                    evt.preventDefault();
                    leaveRoom();
                } }, "Leave room"),
            react.createElement(src_SettingsButton, null)),
        react.createElement(ClockBar, { gameState: gameState }),
        react.createElement("div", { className: "phone-tabs" }, tabs.map(function (_a) {
            var t = _a[0], label = _a[1];
            return (react.createElement("button", { key: t, type: "button", className: classnames_default()({ open: t === open }), onClick: function () { return setTab(t); } }, label));
        })),
        resetRequested ? reset : null,
        react.createElement("div", { className: "phone-middle", key: open }, hidden ? null : open === "main" ? (react.createElement(react.Fragment, null,
            props.children,
            isSpectator(gameState, (_d = (_c = state.seats) === null || _c === void 0 ? void 0 : _c.playerIds) !== null && _d !== void 0 ? _d : []) ? (react.createElement(src_WatchHand, { gameState: gameState })) : null,
            props.more,
            inRound ? (react.createElement("div", { className: "phone-more" },
                react.createElement(src_RatedBanner, null),
                resetRequested ? null : reset,
                react.createElement(src_BeepButton, null))) : null)) : open === "log" ? (react.createElement(src_LiveTrickTable, { className: "tt-phone" })) : (react.createElement(src_Chat, { messages: state.messages, phone: true }))),
        react.createElement(SeatSwitch, { gameState: gameState }),
        props.actions !== undefined ? (react.createElement("div", { className: "phone-actions" }, props.actions)) : null,
        props.hand));
};
/* harmony default export */ const src_PhoneFrame = (PhoneFrame);

;// ./src/MoreSettings.tsx

/// The rarely changed room settings, behind a link in the phone layout.
var MoreSettings = function (props) {
    var _a = react.useState(false), open = _a[0], setOpen = _a[1];
    return (react.createElement(react.Fragment, null,
        react.createElement("p", null,
            react.createElement("a", { href: window.location.href, onClick: function (evt) {
                    evt.preventDefault();
                    setOpen(!open);
                } }, open ? "Fewer settings" : "More settings")),
        open ? props.children : null));
};
/* harmony default export */ const src_MoreSettings = (MoreSettings);

;// ./src/CopyLinkButton.tsx

/// Copies the room's link (phone layout, where the address is a chore to
/// select).
var CopyLinkButton = function () {
    var _a = react.useState(false), copied = _a[0], setCopied = _a[1];
    react.useEffect(function () {
        if (!copied) {
            return;
        }
        var timer = setTimeout(function () { return setCopied(false); }, 2000);
        return function () { return clearTimeout(timer); };
    }, [copied]);
    return (react.createElement("button", { type: "button", className: "normal", onClick: function () {
            navigator.clipboard.writeText(window.location.href).then(function () { return setCopied(true); }, function (error) { return console.error("Could not copy the link:", error); });
        } }, copied ? "Copied" : "Copy link"));
};
/* harmony default export */ const src_CopyLinkButton = (CopyLinkButton);

;// ./src/Initialize.tsx
var Initialize_assign = (undefined && undefined.__assign) || function () {
    Initialize_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return Initialize_assign.apply(this, arguments);
};
var Initialize_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var Initialize_generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var Initialize_spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};

























var Initialize_Picker = react.lazy(function () { return Initialize_awaiter(void 0, void 0, void 0, function () { return Initialize_generator(this, function (_a) {
    switch (_a.label) {
        case 0: return [4 /*yield*/, Promise.resolve(/* import() */).then(__webpack_require__.bind(__webpack_require__, 4063))];
        case 1: return [2 /*return*/, _a.sent()];
    }
}); }); });
/// The ranks a match can be played to. The server rejects anything below 3.
// prettier-ignore
var firstToRankOptions = [
    '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A', 'NT'
];
var Initialize_contentStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "80%",
    transform: "translate(-50%, -50%)",
};
var DifficultySettings = function (props) {
    var _a = react.useState(false), modalOpen = _a[0], setModalOpen = _a[1];
    var s = (react.createElement(react.Fragment, null,
        react.createElement("div", null,
            react.createElement("label", null,
                "Friend selection restriction:",
                " ",
                react.createElement("select", { value: props.state.propagated.friend_selection_policy, onChange: props.setFriendSelectionPolicy },
                    react.createElement("option", { value: "Unrestricted" }, "Non-trump cards"),
                    react.createElement("option", { value: "TrumpsIncluded" }, "All cards, including trumps"),
                    react.createElement("option", { value: "HighestCardNotAllowed" }, "Non-trump cards, except the highest"),
                    react.createElement("option", { value: "PointCardNotAllowed" }, "Non-trump, non-point cards (except K when playing A)")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Multiple joining policy:",
                " ",
                react.createElement("select", { value: props.state.propagated.multiple_join_policy, onChange: props.setMultipleJoinPolicy },
                    react.createElement("option", { value: "Unrestricted" }, "Players can join the defending team multiple times."),
                    react.createElement("option", { value: "NoDoubleJoin" }, "Each player can only join the defending team once.")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Rank advancement policy:",
                " ",
                react.createElement("select", { value: props.state.propagated.advancement_policy, onChange: props.setAdvancementPolicy },
                    react.createElement("option", { value: "Unrestricted" }, "A must be defended"),
                    react.createElement("option", { value: "FullyUnrestricted" }, "Unrestricted"),
                    react.createElement("option", { value: "DefendPoints" }, "Points (5, 10, K) and A must be defended")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Point visibility:",
                " ",
                react.createElement("select", { value: props.state.propagated.hide_landlord_points ? "hide" : "show", onChange: props.setHideLandlordsPoints },
                    react.createElement("option", { value: "show" }, "Show all players' points"),
                    react.createElement("option", { value: "hide" }, "Hide defending team's points")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Penalty for points left in the bottom:",
                " ",
                react.createElement("select", { value: props.state.propagated.kitty_penalty, onChange: props.setKittyPenalty },
                    react.createElement("option", { value: "Times" }, "Twice the size of the last trick"),
                    react.createElement("option", { value: "Power" }, "Two to the power of the size of the last trick")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Penalty for incorrect throws:",
                " ",
                react.createElement("select", { value: props.state.propagated.throw_penalty, onChange: props.setThrowPenalty },
                    react.createElement("option", { value: "None" }, "No penalty"),
                    react.createElement("option", { value: "TenPointsPerAttempt" }, "Ten points per bad throw")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Play takeback:",
                " ",
                react.createElement("select", { value: props.state.propagated.play_takeback_policy, onChange: props.setPlayTakebackPolicy },
                    react.createElement("option", { value: "AllowPlayTakeback" }, "Allow taking back plays"),
                    react.createElement("option", { value: "NoPlayTakeback" }, "Disallow taking back plays")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Bid takeback:",
                " ",
                react.createElement("select", { value: props.state.propagated.bid_takeback_policy, onChange: props.setBidTakebackPolicy },
                    react.createElement("option", { value: "AllowBidTakeback" }, "Allow bid takeback"),
                    react.createElement("option", { value: "NoBidTakeback" }, "No bid takeback"))))));
    return (react.createElement("div", null,
        react.createElement("label", null,
            "Difficulty settings:",
            " ",
            react.createElement("button", { className: "normal", onClick: function (evt) {
                    evt.preventDefault();
                    setModalOpen(true);
                } }, "Open"),
            react.createElement((lib_default()), { isOpen: modalOpen, onRequestClose: function () { return setModalOpen(false); }, shouldCloseOnOverlayClick: true, shouldCloseOnEsc: true, style: { content: Initialize_contentStyle } }, s))));
};
var DeckSettings = function (props) {
    var _a = react.useState(false), modalOpen = _a[0], setModalOpen = _a[1];
    var isNotDefault = function (d) {
        return !(d.min === "2" && !d.exclude_big_joker && !d.exclude_small_joker);
    };
    var onChange = function (decks) {
        // exclude the decks that are the same as default
        var filtered = decks.filter(function (d) { return isNotDefault(d); });
        props.setSpecialDecks(filtered);
    };
    var setDeckAtIndex = function (deck, index) {
        var newDecks = Initialize_spreadArray([], props.decks, true);
        newDecks[index] = deck;
        onChange(newDecks);
    };
    var numbers = [
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "10",
        "J",
        "Q",
        "K",
        "A",
    ];
    var s = (react.createElement(react.Fragment, null, props.decks.map(function (d, i) { return (react.createElement("div", { key: i, style: {
            display: "inline-block",
            border: "1px solid #000",
            padding: "5px",
            margin: "5px",
        } },
        "Deck ",
        i + 1,
        isNotDefault(d) ? " (modified)" : " (standard)",
        react.createElement("form", null,
            react.createElement("label", { style: { display: "block" } },
                "Include HJ (\u5927\u738B)",
                " ",
                react.createElement("input", { type: "checkbox", checked: !d.exclude_big_joker, onChange: function (evt) {
                        return setDeckAtIndex(Initialize_assign(Initialize_assign({}, d), { exclude_big_joker: !evt.target.checked }), i);
                    } })),
            react.createElement("label", { style: { display: "block" } },
                "Include LJ (\u5C0F\u738B)",
                " ",
                react.createElement("input", { type: "checkbox", checked: !d.exclude_small_joker, onChange: function (evt) {
                        return setDeckAtIndex(Initialize_assign(Initialize_assign({}, d), { exclude_small_joker: !evt.target.checked }), i);
                    } })),
            react.createElement("label", null,
                "Minimum card:",
                " ",
                react.createElement("select", { value: d.min, onChange: function (evt) {
                        return setDeckAtIndex(Initialize_assign(Initialize_assign({}, d), { min: evt.target.value }), i);
                    } }, numbers.map(function (n) { return (react.createElement("option", { key: n, value: n }, n)); })))))); })));
    return (react.createElement("div", null,
        react.createElement("label", null,
            "More deck customization:",
            " ",
            react.createElement("button", { className: "normal", onClick: function (evt) {
                    evt.preventDefault();
                    setModalOpen(true);
                } }, "Open"),
            react.createElement((lib_default()), { isOpen: modalOpen, onRequestClose: function () { return setModalOpen(false); }, shouldCloseOnOverlayClick: true, shouldCloseOnEsc: true, style: { content: Initialize_contentStyle } }, s))));
};
var TractorRequirementsE = function (props) {
    return (react.createElement("div", null,
        react.createElement("label", null, "Tractor requirements: "),
        react.createElement("input", { type: "number", style: { width: "3em" }, onChange: function (v) {
                return props.onChange(Initialize_assign(Initialize_assign({}, props.tractorRequirements), { min_count: v.target.valueAsNumber }));
            }, value: props.tractorRequirements.min_count, min: "2", max: props.numDecks }),
        react.createElement("label", null, " cards wide by "),
        react.createElement("input", { type: "number", style: { width: "3em" }, onChange: function (v) {
                return props.onChange(Initialize_assign(Initialize_assign({}, props.tractorRequirements), { min_length: v.target.valueAsNumber }));
            }, value: props.tractorRequirements.min_length, min: "2", max: "12" }),
        react.createElement("label", null, " tuples long")));
};
var ScoringSettings = function (props) {
    var _a = react.useState(false), modalOpen = _a[0], setModalOpen = _a[1];
    return (react.createElement("div", null,
        react.createElement("label", null,
            "Scoring settings:",
            " ",
            react.createElement("button", { className: "normal", onClick: function (evt) {
                    evt.preventDefault();
                    setModalOpen(true);
                } }, "Open"),
            react.createElement((lib_default()), { isOpen: modalOpen, onRequestClose: function () { return setModalOpen(false); }, shouldCloseOnOverlayClick: true, shouldCloseOnEsc: true, style: { content: Initialize_contentStyle } },
                react.createElement(GameScoringSettings, { params: props.state.propagated.game_scoring_parameters, decks: props.decks })))));
};
var UncommonSettings = function (props) {
    var _a, _b, _c;
    var _d = react.useState(false), modalOpen = _d[0], setModalOpen = _d[1];
    var s = (react.createElement(react.Fragment, null,
        react.createElement("div", null,
            react.createElement("label", null,
                "Game shadowing policy:",
                " ",
                react.createElement("select", { value: props.state.propagated.game_shadowing_policy, onChange: props.setGameShadowingPolicy },
                    react.createElement("option", { value: "AllowMultipleSessions" }, "Allow spectators to watch a player's hand"),
                    react.createElement("option", { value: "SingleSessionOnly" }, "Do not allow spectators to watch hands")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Landlord selection from bid:",
                " ",
                react.createElement("select", { value: props.state.propagated.first_landlord_selection_policy, onChange: props.setFirstLandlordSelectionPolicy },
                    react.createElement("option", { value: "ByWinningBid" }, "Winning bid decides both landlord and trump"),
                    react.createElement("option", { value: "ByFirstBid" }, "First bid decides landlord, winning bid decides trump")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Trump policy for cards revealed from the bottom:",
                " ",
                react.createElement("select", { value: props.state.propagated.kitty_bid_policy, onChange: props.setKittyBidPolicy },
                    react.createElement("option", { value: "FirstCard" }, "First card revealed"),
                    react.createElement("option", { value: "FirstCardOfLevelOrHighest" }, "First card revealed of the appropriate rank")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Bid policy:",
                " ",
                react.createElement("select", { value: props.state.propagated.bid_policy, onChange: props.setBidPolicy },
                    react.createElement("option", { value: "JokerOrHigherSuit" }, "Joker or higher suit bids to outbid non-joker bids with the same number of cards"),
                    react.createElement("option", { value: "JokerOrGreaterLength" }, "Joker bids to outbid non-joker bids with the same number of cards"),
                    react.createElement("option", { value: "GreaterLength" }, "All bids must have more cards than the previous bids")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Bid reinforcement policy:",
                " ",
                react.createElement("select", { value: props.state.propagated.bid_reinforcement_policy, onChange: props.setBidReinforcementPolicy },
                    react.createElement("option", { value: "ReinforceWhileWinning" }, "The current winning bid can be reinforced"),
                    react.createElement("option", { value: "ReinforceWhileEquivalent" }, "A bid can be reinforced after it is overturned"),
                    react.createElement("option", { value: "OverturnOrReinforceWhileWinning" }, "The current winning bid can be overturned by the same bidder")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Joker bid policy:",
                " ",
                react.createElement("select", { value: props.state.propagated.joker_bid_policy, onChange: props.setJokerBidPolicy },
                    react.createElement("option", { value: "BothTwoOrMore" }, "At least two jokers (or number of decks) to bid no trump"),
                    react.createElement("option", { value: "BothNumDecks" }, "All the low or high jokers to bid no trump"),
                    react.createElement("option", { value: "LJNumDecksHJNumDecksLessOne" }, "All the low jokers or all but one high joker to bid no trump"),
                    react.createElement("option", { value: "Disabled" }, "No trump / joker bids disabled")))),
        react.createElement(TractorRequirementsE, { tractorRequirements: props.state.propagated.tractor_requirements, numDecks: props.numDecksEffective, onChange: function (req) { return props.setTractorRequirements(req); } }),
        props.numDecksEffective >= 4 && (react.createElement("div", null,
            react.createElement("label", null,
                "Bomb cards (4+ identical cards beat any play of the same size):",
                " ",
                react.createElement("select", { value: (_a = props.state.propagated.bomb_policy) !== null && _a !== void 0 ? _a : "NoBombs", onChange: props.setBombPolicy },
                    react.createElement("option", { value: "NoBombs" }, "Disabled"),
                    react.createElement("option", { value: "AllowBombs" }, "Enabled (any suit, no suit-following required)"),
                    react.createElement("option", { value: "AllowBombsSuitFollowing" }, "Enabled (must follow suit)"))))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Rainbow tricks (same rank across \u22654 suits):",
                " ",
                react.createElement("select", { value: ((_b = props.state.propagated.compound_formats) === null || _b === void 0 ? void 0 : _b.rainbows) != null
                        ? "enabled"
                        : "disabled", onChange: function (evt) {
                        var _a, _b, _c;
                        if (evt.target.value === "enabled") {
                            props.setCompoundFormats({
                                rainbows: (_b = (_a = props.state.propagated.compound_formats) === null || _a === void 0 ? void 0 : _a.rainbows) !== null && _b !== void 0 ? _b : ((_c = props.state.propagated.num_decks) !== null && _c !== void 0 ? _c : 2) * 2 + 1,
                            });
                        }
                        else {
                            props.setCompoundFormats({ rainbows: null });
                        }
                    } },
                    react.createElement("option", { value: "disabled" }, "Disabled"),
                    react.createElement("option", { value: "enabled" }, "Enabled"))),
            ((_c = props.state.propagated.compound_formats) === null || _c === void 0 ? void 0 : _c.rainbows) != null && (react.createElement("label", null,
                " ",
                "Minimum cards:",
                " ",
                react.createElement("input", { type: "number", min: 4, value: props.state.propagated.compound_formats.rainbows, onChange: function (evt) {
                        var n = parseInt(evt.target.value, 10);
                        if (!isNaN(n) && n >= 4) {
                            props.setCompoundFormats({ rainbows: n });
                        }
                    } })))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Should reveal kitty at end of game:",
                " ",
                react.createElement("select", { value: props.state.propagated.should_reveal_kitty_at_end_of_game
                        ? "show"
                        : "hide", onChange: props.setShouldRevealKittyAtEndOfGame },
                    react.createElement("option", { value: "hide" }, "Do not reveal contents of the kitty at the end of the game in chat"),
                    react.createElement("option", { value: "show" }, "Reveal contents of the kitty at the end of the game in chat")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Show player which defeats throw:",
                " ",
                react.createElement("select", { value: props.state.propagated.hide_throw_halting_player ? "hide" : "show", onChange: props.setHideThrowHaltingPlayer },
                    react.createElement("option", { value: "hide" }, "Hide the player who defeats a potential throw"),
                    react.createElement("option", { value: "show" }, "Show the player who defeats a potential throw")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Jacks variation:",
                " ",
                react.createElement("select", { value: props.state.propagated.jack_variation, onChange: props.setJackVariation },
                    react.createElement("option", { value: "SingleJack" }, "Winning the last trick with a single J will set the leader's team to rank 2"),
                    react.createElement("option", { value: "Disabled" }, "Disable the J variation"))))));
    return (react.createElement("div", null,
        react.createElement("label", null,
            "More game settings:",
            " ",
            react.createElement("button", { className: "normal", onClick: function (evt) {
                    evt.preventDefault();
                    setModalOpen(true);
                } }, "Open"),
            react.createElement((lib_default()), { isOpen: modalOpen, onRequestClose: function () { return setModalOpen(false); }, shouldCloseOnOverlayClick: true, shouldCloseOnEsc: true, style: { content: Initialize_contentStyle } }, s))));
};
var Initialize = function (props) {
    var _a;
    var phone = usePhone();
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var _b = react.useState(false), showPicker = _b[0], setShowPicker = _b[1];
    var setGameMode = function (evt) {
        evt.preventDefault();
        if (evt.target.value === "Tractor") {
            send({ Action: { SetGameMode: "Tractor" } });
        }
        else {
            send({
                Action: {
                    SetGameMode: {
                        FindingFriends: {
                            num_friends: null,
                        },
                    },
                },
            });
        }
    };
    var setNumFriends = function (evt) {
        evt.preventDefault();
        if (evt.target.value === "") {
            send({
                Action: {
                    SetGameMode: {
                        FindingFriends: {
                            num_friends: null,
                        },
                    },
                },
            });
        }
        else {
            var num = parseInt(evt.target.value, 10);
            send({
                Action: {
                    SetGameMode: {
                        FindingFriends: {
                            num_friends: num,
                        },
                    },
                },
            });
        }
    };
    var onSelectString = function (action) {
        return function (evt) {
            var _a;
            evt.preventDefault();
            if (evt.target.value !== "") {
                send({ Action: (_a = {}, _a[action] = evt.target.value, _a) });
            }
        };
    };
    var onSelectStringDefault = function (action, defaultValue) {
        return function (evt) {
            var _a, _b;
            evt.preventDefault();
            if (evt.target.value !== "") {
                send({ Action: (_a = {}, _a[action] = evt.target.value, _a) });
            }
            else {
                send({ Action: (_b = {}, _b[action] = defaultValue, _b) });
            }
        };
    };
    var setFriendSelectionPolicy = onSelectString("SetFriendSelectionPolicy");
    var setMultipleJoinPolicy = onSelectString("SetMultipleJoinPolicy");
    var setFirstLandlordSelectionPolicy = onSelectString("SetFirstLandlordSelectionPolicy");
    var setBidPolicy = onSelectString("SetBidPolicy");
    var setBidReinforcementPolicy = onSelectString("SetBidReinforcementPolicy");
    var setJokerBidPolicy = onSelectString("SetJokerBidPolicy");
    var setKittyTheftPolicy = onSelectString("SetKittyTheftPolicy");
    var setKittyBidPolicy = onSelectString("SetKittyBidPolicy");
    var setTrickDrawPolicy = onSelectString("SetTrickDrawPolicy");
    var setThrowEvaluationPolicy = onSelectString("SetThrowEvaluationPolicy");
    var setPlayTakebackPolicy = onSelectString("SetPlayTakebackPolicy");
    var setGameShadowingPolicy = onSelectString("SetGameShadowingPolicy");
    var setBidTakebackPolicy = onSelectString("SetBidTakebackPolicy");
    var setGameVisibility = onSelectString("SetGameVisibility");
    var setShouldRevealKittyAtEndOfGame = function (evt) {
        evt.preventDefault();
        if (evt.target.value !== "") {
            send({
                Action: {
                    SetShouldRevealKittyAtEndOfGame: evt.target.value === "show",
                },
            });
        }
    };
    var setHideThrowHaltingPlayer = function (evt) {
        evt.preventDefault();
        if (evt.target.value !== "") {
            send({
                Action: {
                    SetHideThrowHaltingPlayer: evt.target.value === "hide",
                },
            });
        }
    };
    var setJackVariation = function (evt) {
        evt.preventDefault();
        if (evt.target.value !== "") {
            send({
                Action: {
                    SetJackVariation: evt.target.value,
                },
            });
        }
    };
    var setBombPolicy = onSelectString("SetBombPolicy");
    var setKittyPenalty = onSelectStringDefault("SetKittyPenalty", null);
    var setAdvancementPolicy = onSelectStringDefault("SetAdvancementPolicy", "Unrestricted");
    var setThrowPenalty = onSelectStringDefault("SetThrowPenalty", null);
    var setHideLandlordsPoints = function (evt) {
        evt.preventDefault();
        send({ Action: { SetHideLandlordsPoints: evt.target.value === "hide" } });
    };
    var setRated = function (evt) {
        evt.preventDefault();
        send({ Action: { SetRated: evt.target.value === "yes" } });
    };
    var setFirstToRank = function (evt) {
        evt.preventDefault();
        if (evt.target.value !== "") {
            send({ Action: { SetFirstToRank: evt.target.value } });
        }
    };
    // 1v1 rooms: two users, each controlling both seats of one team. Tractor
    // only, no reordering / observer juggling. The type can be switched from
    // the lobby between matches (`SetPlayerMode`, a server-level message).
    var oneVsOne = props.state.propagated.player_mode === "OneVsOne";
    var setPlayerMode = function (evt) {
        evt.preventDefault();
        send({ SetPlayerMode: evt.target.value });
    };
    // `rated` defaults to true on the server (serde default).
    var rated = isRated(props.state.propagated);
    var firstToRank = firstToRankOf(props.state.propagated);
    var roundsFinished = roundsFinishedOf(props.state.propagated);
    // A match is in progress once one of its rounds has finished. Everything
    // that defines the match is frozen until it ends (the server rejects it).
    var matchInProgress = roundsFinished > 0;
    var startVotes = (_a = props.state.propagated.start_votes) !== null && _a !== void 0 ? _a : [];
    var startGame = function (evt) {
        evt.preventDefault();
        // Clicking "ready" again takes the click back (the first round of a
        // match waits for everyone; later rounds start at once).
        send({
            Action: alreadyVotedToStart && !matchInProgress ? "UnreadyGame" : "StartGame",
        });
    };
    var setEmoji = function (emoji) {
        send({
            Action: {
                SetLandlordEmoji: emoji,
            },
        });
    };
    var modeAsString = props.state.propagated.game_mode === "Tractor"
        ? "Tractor"
        : "FindingFriends";
    var numFriends = props.state.propagated.game_mode === "Tractor" ||
        props.state.propagated.game_mode.FindingFriends.num_friends === null
        ? ""
        : props.state.propagated.game_mode.FindingFriends.num_friends;
    var decksEffective = props.state.propagated.num_decks !== undefined &&
        props.state.propagated.num_decks !== null &&
        props.state.propagated.num_decks > 0
        ? props.state.propagated.num_decks
        : Math.max(Math.ceil(props.state.propagated.players.length / 2), 1);
    var decks = Initialize_spreadArray([], (props.state.propagated.special_decks || []), true);
    while (decks.length < decksEffective) {
        decks.push({
            exclude_big_joker: false,
            exclude_small_joker: false,
            min: "2",
        });
    }
    decks.length = decksEffective;
    var currentPlayer = props.state.propagated.players.find(function (p) { return p.name === props.name; });
    if (currentPlayer === undefined) {
        currentPlayer = props.state.propagated.observers.find(function (p) { return p.name === props.name; });
    }
    if (currentPlayer === undefined) {
        currentPlayer = {
            id: -1,
            name: props.name,
            level: "",
            metalevel: 0,
        };
    }
    // Mirrors the server: a rated match starts with everyone at one rank.
    var ranksDiffer = rated &&
        !matchInProgress &&
        new Set(props.state.propagated.players.map(function (p) { return "".concat(p.level, "/").concat(p.metalevel); })).size > 1;
    // The first round of a match needs every player to click start; later
    // rounds just need one click. Clicking again once you have voted is
    // harmless, so the button stays enabled either way.
    var alreadyVotedToStart = currentPlayer.id >= 0 && startVotes.includes(currentPlayer.id);
    var startProgress = "".concat(startVotes.length, "/").concat(props.state.propagated.players.length);
    var startLabel = matchInProgress
        ? "Start next round"
        : alreadyVotedToStart
            ? "You're ready (".concat(startProgress, ") \u2014 click to cancel")
            : "Start match (".concat(startProgress, " ready)");
    var saveGameSettings = function (evt) {
        evt.preventDefault();
        localStorage.setItem("gameSettingsInLocalStorage", JSON.stringify(props.state.propagated));
    };
    var setGameSettings = function (gameSettings) {
        if (gameSettings !== null) {
            var kittySizeSet = false;
            var kittySize = null;
            for (var _i = 0, _a = Object.entries(gameSettings); _i < _a.length; _i++) {
                var _b = _a[_i], key = _b[0], value = _b[1];
                switch (key) {
                    case "game_mode":
                        // 1v1 rooms are always Tractor; the server rejects anything else.
                        if (!oneVsOne) {
                            send({
                                Action: {
                                    SetGameMode: value,
                                },
                            });
                        }
                        break;
                    case "rated":
                        send({
                            Action: {
                                SetRated: value === undefined || value === null || value,
                            },
                        });
                        break;
                    case "first_to_rank":
                        if (value !== undefined && value !== null && value !== "") {
                            send({
                                Action: {
                                    SetFirstToRank: value,
                                },
                            });
                        }
                        break;
                    case "player_mode":
                        // Fixed when the room is created; there is no client action.
                        break;
                    case "num_decks":
                        send({
                            Action: {
                                SetNumDecks: value,
                            },
                        });
                        if (kittySizeSet) {
                            // reset the size again, as setting deck num resets kitty_size to default
                            send({
                                Action: {
                                    SetKittySize: kittySize,
                                },
                            });
                        }
                        break;
                    case "special_decks":
                        send({
                            Action: {
                                SetSpecialDecks: value,
                            },
                        });
                        break;
                    case "kitty_size":
                        send({
                            Action: {
                                SetKittySize: value,
                            },
                        });
                        kittySizeSet = true;
                        kittySize = value;
                        break;
                    case "friend_selection_policy":
                        send({
                            Action: {
                                SetFriendSelectionPolicy: value,
                            },
                        });
                        break;
                    case "multiple_join_policy":
                        send({
                            Action: {
                                SetMultipleJoinPolicy: value,
                            },
                        });
                        break;
                    case "first_landlord_selection_policy":
                        send({
                            Action: {
                                SetFirstLandlordSelectionPolicy: value,
                            },
                        });
                        break;
                    case "hide_landlord_points":
                        send({
                            Action: {
                                SetHideLandlordsPoints: value,
                            },
                        });
                        break;
                    case "hide_played_cards":
                        if (value === true) {
                            send({ Action: { SetHidePlayedCards: value } });
                        }
                        break;
                    case "autocounter":
                        if (gameSettings.hide_played_cards !== true) {
                            send({ Action: { SetAutocounter: value } });
                        }
                        break;
                    case "advancement_policy":
                        send({
                            Action: {
                                SetAdvancementPolicy: value,
                            },
                        });
                        break;
                    case "kitty_bid_policy":
                        send({
                            Action: {
                                SetKittyBidPolicy: value,
                            },
                        });
                        break;
                    case "kitty_penalty":
                        send({
                            Action: {
                                SetKittyPenalty: value,
                            },
                        });
                        break;
                    case "kitty_theft_policy":
                        send({
                            Action: {
                                SetKittyTheftPolicy: value,
                            },
                        });
                        break;
                    case "throw_penalty":
                        send({
                            Action: {
                                SetThrowPenalty: value,
                            },
                        });
                        break;
                    case "trick_draw_policy":
                        send({
                            Action: {
                                SetTrickDrawPolicy: value,
                            },
                        });
                        break;
                    case "throw_evaluation_policy":
                        send({
                            Action: {
                                SetThrowEvaluationPolicy: value,
                            },
                        });
                        break;
                    case "landlord_emoji":
                        send({
                            Action: {
                                SetLandlordEmoji: value,
                            },
                        });
                        break;
                    case "bid_policy":
                        send({
                            Action: {
                                SetBidPolicy: value,
                            },
                        });
                        break;
                    case "bid_reinforcement_policy":
                        send({
                            Action: {
                                SetBidReinforcementPolicy: value,
                            },
                        });
                        break;
                    case "joker_bid_policy":
                        send({
                            Action: {
                                SetJokerBidPolicy: value,
                            },
                        });
                        break;
                    case "should_reveal_kitty_at_end_of_game":
                        send({
                            Action: {
                                SetShouldRevealKittyAtEndOfGame: value,
                            },
                        });
                        break;
                    case "hide_throw_halting_player":
                        send({ Action: { SetHideThrowHaltingPlayer: value } });
                        break;
                    case "jack_variation":
                        send({ Action: { SetJackVariation: value } });
                        break;
                    case "game_scoring_parameters":
                        send({
                            Action: {
                                SetGameScoringParameters: value,
                            },
                        });
                        break;
                    case "play_takeback_policy":
                        send({
                            Action: {
                                SetPlayTakebackPolicy: value,
                            },
                        });
                        break;
                    case "bid_takeback_policy":
                        send({
                            Action: {
                                SetBidTakebackPolicy: value,
                            },
                        });
                        break;
                    case "game_shadowing_policy":
                        send({
                            Action: {
                                SetGameShadowingPolicy: value,
                            },
                        });
                        break;
                    case "tractor_requirements":
                        send({
                            Action: {
                                SetTractorRequirements: value,
                            },
                        });
                        break;
                    case "time_control":
                        send({ Action: { SetTimeControl: value } });
                        break;
                    case "game_visibility":
                        send({
                            Action: {
                                SetGameVisibility: value,
                            },
                        });
                        break;
                    case "compound_formats":
                        send({
                            Action: {
                                SetCompoundFormats: value,
                            },
                        });
                        break;
                }
            }
        }
    };
    var loadGameSettings = function (evt) {
        evt.preventDefault();
        var settings = localStorage.getItem("gameSettingsInLocalStorage");
        if (settings !== null) {
            var gameSettings_1;
            try {
                gameSettings_1 = JSON.parse(settings);
                var fetchAsync = function () { return Initialize_awaiter(void 0, void 0, void 0, function () {
                    var fetchResult, fetchJSON, combined;
                    return Initialize_generator(this, function (_a) {
                        switch (_a.label) {
                            case 0: return [4 /*yield*/, fetch((0,api/* apiUrl */.y0)("default_settings.json"))];
                            case 1:
                                fetchResult = _a.sent();
                                return [4 /*yield*/, fetchResult.json()];
                            case 2:
                                fetchJSON = _a.sent();
                                combined = Initialize_assign(Initialize_assign({}, fetchJSON), gameSettings_1);
                                if (combined.bonus_level_policy !== undefined &&
                                    combined.game_scoring_parameters !== undefined &&
                                    combined.bonus_level_policy !==
                                        combined.game_scoring_parameters.bonus_level_policy) {
                                    combined.game_scoring_parameters.bonus_level_policy =
                                        combined.bonus_level_policy;
                                }
                                setGameSettings(combined);
                                return [2 /*return*/];
                        }
                    });
                }); };
                fetchAsync().catch(function (e) {
                    console.error(e);
                    localStorage.setItem("gameSettingsInLocalStorage", JSON.stringify(props.state.propagated));
                });
            }
            catch (_a) {
                localStorage.setItem("gameSettingsInLocalStorage", JSON.stringify(props.state.propagated));
            }
        }
    };
    var resetGameSettings = function (evt) {
        evt.preventDefault();
        var fetchAsync = function () { return Initialize_awaiter(void 0, void 0, void 0, function () {
            var fetchResult, fetchJSON;
            return Initialize_generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, fetch((0,api/* apiUrl */.y0)("default_settings.json"))];
                    case 1:
                        fetchResult = _a.sent();
                        return [4 /*yield*/, fetchResult.json()];
                    case 2:
                        fetchJSON = _a.sent();
                        setGameSettings(fetchJSON);
                        return [2 /*return*/];
                }
            });
        }); };
        fetchAsync().catch(function (e) { return console.error(e); });
    };
    var playersUI = (react.createElement(react.Fragment, null,
        react.createElement(src_Players, { players: props.state.propagated.players, observers: props.state.propagated.observers, landlord: props.state.propagated.landlord, next: null, movable: !oneVsOne, movableDisabled: matchInProgress, name: props.name })));
    var progressUI = (react.createElement(react.Fragment, null, matchInProgress && (react.createElement("p", { className: "match-in-progress" },
        "Match in progress \u2014 first to rank ",
        firstToRank,
        ", round",
        " ",
        roundsFinished + 1,
        " ",
        react.createElement("button", { type: "button", className: "normal", onClick: function () { return send({ Action: "EndMatch" }); } }, "End match")))));
    var startButton = (react.createElement(react.Fragment, null,
        react.createElement("button", { className: "big", disabled: ranksDiffer, onClick: startGame, title: matchInProgress
                ? "Deal the next round of this match"
                : "The first round of a match starts once every player has clicked start" }, startLabel)));
    var ranksDifferUI = (react.createElement(react.Fragment, null, ranksDiffer && (react.createElement("p", { className: "auth-hint" }, "Rated matches start with everyone at the same rank."))));
    var randomizeUI = (react.createElement(react.Fragment, null, oneVsOne ? null : (react.createElement(RandomizePlayersButton, { players: props.state.propagated.players, disabled: matchInProgress }, "Randomize player order"))));
    var kickerUI = (react.createElement(react.Fragment, null,
        react.createElement(src_Kicker, { players: props.state.propagated.players, onKick: function (playerId) { return send({ Kick: playerId }); } })));
    var lockedUI = (react.createElement(react.Fragment, null, matchInProgress && (react.createElement("p", { className: "auth-hint" }, "Some settings locked while match in progress."))));
    var ratedUI = (react.createElement(react.Fragment, null,
        react.createElement("div", null,
            react.createElement("label", null,
                "Rated:",
                " ",
                react.createElement("select", { value: rated ? "yes" : "no", onChange: setRated, disabled: matchInProgress },
                    react.createElement("option", { value: "yes" }, "Yes"),
                    react.createElement("option", { value: "no" }, "No"))))));
    var timeControlUI = (react.createElement(react.Fragment, null,
        react.createElement(TimeControlSelect, { propagated: props.state.propagated, disabled: matchInProgress })));
    var mainSettingsUI = (react.createElement(react.Fragment, null,
        react.createElement("div", null,
            react.createElement("label", null,
                "First to rank:",
                " ",
                react.createElement("select", { value: firstToRank, onChange: setFirstToRank, disabled: matchInProgress }, firstToRankOptions.map(function (rank) { return (react.createElement("option", { value: rank, key: rank }, rank)); })))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Room type:",
                " ",
                react.createElement("select", { value: oneVsOne ? "OneVsOne" : "Standard", onChange: setPlayerMode, disabled: matchInProgress },
                    react.createElement("option", { value: "Standard" }, "Standard (4+ players)"),
                    react.createElement("option", { value: "OneVsOne" }, "1v1 (each player controls two hands)"),
                    react.createElement("option", { value: "DouDiZhu" }, "\u6597\u5730\u4E3B / Fight the Landlord (3 players)")))),
        react.createElement("div", null, oneVsOne ? (react.createElement("label", null, "Game mode: \u5347\u7EA7 / Tractor (1v1 rooms are always Tractor)")) : (react.createElement("label", null,
            "Game mode:",
            " ",
            react.createElement("select", { value: modeAsString, onChange: setGameMode, disabled: matchInProgress },
                react.createElement("option", { value: "Tractor" }, "\u5347\u7EA7 / Tractor"),
                react.createElement("option", { value: "FindingFriends" }, "\u627E\u670B\u53CB / Finding Friends"))))),
        react.createElement("div", null, !oneVsOne && props.state.propagated.game_mode !== "Tractor" ? (react.createElement("label", null,
            "Number of friends:",
            " ",
            react.createElement("select", { value: numFriends, onChange: setNumFriends, disabled: matchInProgress },
                react.createElement("option", { value: "" }, "default"),
                array.range(Math.max(Math.floor(props.state.propagated.players.length / 2) - 1, 0), function (idx) { return (react.createElement("option", { value: idx + 1, key: idx }, idx + 1)); })))) : null)));
    var autocounterUI = (react.createElement(react.Fragment, null,
        react.createElement("div", null,
            react.createElement(AutocounterSelect, { propagated: props.state.propagated }))));
    var numDecksUI = (react.createElement(react.Fragment, null,
        react.createElement(src_NumDecksSelector, { numPlayers: props.state.propagated.players.length, numDecks: props.state.propagated.num_decks, onChange: function (newNumDecks) {
                return send({ Action: { SetNumDecks: newNumDecks } });
            } })));
    var moreSettingsUI = (react.createElement(react.Fragment, null,
        react.createElement(DeckSettings, { decks: decks, setSpecialDecks: function (d) { return send({ Action: { SetSpecialDecks: d } }); } }),
        react.createElement(src_KittySizeSelector, { numPlayers: props.state.propagated.players.length, decks: decks, kittySize: props.state.propagated.kitty_size, onChange: function (newKittySize) {
                return send({ Action: { SetKittySize: newKittySize } });
            } }),
        react.createElement("div", null,
            react.createElement("label", null,
                "Bids after cards are exchanged from the bottom:",
                " ",
                react.createElement("select", { value: props.state.propagated.kitty_theft_policy, onChange: setKittyTheftPolicy },
                    react.createElement("option", { value: "AllowKittyTheft" }, "Allowed (\u7092\u5730\u76AE)"),
                    react.createElement("option", { value: "NoKittyTheft" }, "Not allowed")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Card protection policy:",
                " ",
                react.createElement("select", { value: props.state.propagated.trick_draw_policy, onChange: setTrickDrawPolicy },
                    react.createElement("option", { value: "NoProtections" }, "No protections"),
                    react.createElement("option", { value: "LongerTuplesProtected" }, "Longer tuple (triple) is protected from shorter (pair)"),
                    react.createElement("option", { value: "OnlyDrawTractorOnTractor" }, "Only tractors can draw tractors"),
                    react.createElement("option", { value: "LongerTuplesProtectedAndOnlyDrawTractorOnTractor" }, "Longer tuples are protected from shorter, and only tractors can draw tractors"),
                    react.createElement("option", { value: "NoFormatBasedDraw" }, "No format-based requirements (pairs do not draw pairs)")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Multi-throw evaluation policy:",
                " ",
                react.createElement("select", { value: props.state.propagated.throw_evaluation_policy, onChange: setThrowEvaluationPolicy },
                    react.createElement("option", { value: "All" }, "Subsequent throw must beat all cards to win"),
                    react.createElement("option", { value: "Highest" }, "Subsequent throw must beat highest card to win"),
                    react.createElement("option", { value: "TrickUnitLength" }, "Subsequent throw must beat largest component to win")))),
        react.createElement(ScoringSettings, { state: props.state, decks: decks }),
        react.createElement(UncommonSettings, { state: props.state, numDecksEffective: decksEffective, setBidPolicy: setBidPolicy, setBidReinforcementPolicy: setBidReinforcementPolicy, setJokerBidPolicy: setJokerBidPolicy, setShouldRevealKittyAtEndOfGame: setShouldRevealKittyAtEndOfGame, setHideThrowHaltingPlayer: setHideThrowHaltingPlayer, setFirstLandlordSelectionPolicy: setFirstLandlordSelectionPolicy, setGameShadowingPolicy: setGameShadowingPolicy, setKittyBidPolicy: setKittyBidPolicy, setJackVariation: setJackVariation, setTractorRequirements: function (requirements) {
                return send({ Action: { SetTractorRequirements: requirements } });
            }, setBombPolicy: setBombPolicy, setCompoundFormats: function (formats) {
                return send({ Action: { SetCompoundFormats: formats } });
            } }),
        react.createElement(DifficultySettings, { state: props.state, matchInProgress: matchInProgress, setFriendSelectionPolicy: setFriendSelectionPolicy, setMultipleJoinPolicy: setMultipleJoinPolicy, setAdvancementPolicy: setAdvancementPolicy, setHideLandlordsPoints: setHideLandlordsPoints, setKittyPenalty: setKittyPenalty, setThrowPenalty: setThrowPenalty, setPlayTakebackPolicy: setPlayTakebackPolicy, setBidTakebackPolicy: setBidTakebackPolicy }),
        react.createElement("div", null,
            react.createElement("label", null,
                "Game Visibility",
                " ",
                react.createElement("select", { value: props.state.propagated.game_visibility, onChange: setGameVisibility },
                    react.createElement("option", { value: "Unlisted" }, "Unlisted"),
                    react.createElement("option", { value: "Public" }, "Public")))),
        react.createElement("h3", null, "Continuation settings"),
        react.createElement(src_LandlordSelector, { players: props.state.propagated.players, landlordId: props.state.propagated.landlord, onChange: function (newLandlord) {
                return send({ Action: { SetLandlord: newLandlord } });
            }, disabled: matchInProgress }),
        react.createElement(src_RankSelector, { rank: currentPlayer.level, metaRank: currentPlayer.metalevel, onChangeRank: function (newRank) {
                return send({ Action: { SetRank: newRank } });
            }, onChangeMetaRank: function (newMetaRank) {
                return send({ Action: { SetMetaRank: newMetaRank } });
            }, disabled: matchInProgress }),
        react.createElement("h3", null, "Misc settings"),
        react.createElement("div", null,
            react.createElement("label", null,
                "Landlord label:",
                " ",
                props.state.propagated.landlord_emoji !== null &&
                    props.state.propagated.landlord_emoji !== undefined &&
                    props.state.propagated.landlord_emoji !== ""
                    ? props.state.propagated.landlord_emoji
                    : "当庄",
                " ",
                react.createElement("button", { className: "normal", onClick: function () {
                        setShowPicker(!showPicker);
                    } }, showPicker ? "Hide" : "Pick"),
                react.createElement("button", { className: "normal", disabled: props.state.propagated.landlord_emoji == null, onClick: function () {
                        send({ Action: { SetLandlordEmoji: null } });
                    } }, "Default"),
                showPicker ? (react.createElement(react.Suspense, { fallback: "..." },
                    react.createElement(Initialize_Picker, { onEmojiClick: function (ecd) { return setEmoji(ecd.emoji); }, emojiStyle: emoji_picker_react_esm.EmojiStyle.NATIVE }))) : null)),
        react.createElement("div", null,
            react.createElement("label", null,
                "Setting Management:",
                react.createElement("button", { className: "normal", "data-tooltip-id": "saveTip", "data-tooltip-content": "Save game settings", onClick: saveGameSettings }, "Save"),
                react.createElement(react_tooltip_min/* Tooltip */.m_, { id: "saveTip", place: "top" }),
                react.createElement("button", { className: "normal", "data-tooltip-id": "loadTip", "data-tooltip-content": "Load saved game settings", onClick: loadGameSettings }, "Load"),
                react.createElement(react_tooltip_min/* Tooltip */.m_, { id: "loadTip", place: "top" }),
                react.createElement("button", { className: "normal", "data-tooltip-id": "resetTip", "data-tooltip-content": "Reset game settings to defaults", "data-ti": "resetTip", onClick: resetGameSettings }, "Reset"),
                react.createElement(react_tooltip_min/* Tooltip */.m_, { id: "resetTip", place: "top" })))));
    if (phone) {
        var enough = props.state.propagated.players.length >= 3;
        return (react.createElement(src_PhoneFrame, { title: "Room", actions: enough ? startButton : undefined },
            react.createElement(src_RatedBanner, null),
            progressUI,
            ranksDifferUI,
            react.createElement("div", { className: "phone-heading" },
                react.createElement("h3", null, enough ? "Players" : "Waiting for players..."),
                react.createElement(src_CopyLinkButton, null)),
            playersUI,
            randomizeUI,
            react.createElement("div", { className: "game-settings" },
                react.createElement("h3", null, "Game settings"),
                lockedUI,
                ratedUI,
                mainSettingsUI,
                numDecksUI,
                react.createElement(src_MoreSettings, null,
                    timeControlUI,
                    autocounterUI,
                    moreSettingsUI,
                    kickerUI,
                    enough ? react.createElement(src_ReadyCheck, null) : null))));
    }
    return (react.createElement("div", null,
        react.createElement(src_Header, { gameMode: props.state.propagated.game_mode, chatLink: props.state.propagated.chat_link }),
        playersUI,
        react.createElement("p", null,
            "Send link to other players to allow them to join the game:",
            " ",
            react.createElement("a", { href: window.location.href, target: "_blank", rel: "noreferrer" },
                react.createElement("code", null, window.location.href))),
        progressUI,
        props.state.propagated.players.length >= 3 ? (react.createElement(react.Fragment, null,
            startButton,
            react.createElement(src_ReadyCheck, null),
            ranksDifferUI)) : (react.createElement("h2", null, "Waiting for players...")),
        randomizeUI,
        kickerUI,
        react.createElement("div", { className: "game-settings" },
            react.createElement("h3", null, "Game settings"),
            lockedUI,
            ratedUI,
            timeControlUI,
            mainSettingsUI,
            autocounterUI,
            numDecksUI,
            moreSettingsUI)));
};
/* harmony default export */ const src_Initialize = (Initialize);

;// ./src/bidOrder.ts
var bidOrder_spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var bidKey = function (bid) { return "".concat(bid.card, "|").concat(bid.count); };
var compareBids = function (a, b) {
    if (a.card < b.card) {
        return -1;
    }
    else if (a.card > b.card) {
        return 1;
    }
    else {
        return a.count - b.count;
    }
};
/// Orders the bid options by when they became available. Options that were
/// already shown keep their places relative to each other and new ones go at
/// the end, so drawing a card never slides a new option under the cursor of
/// someone about to click an old one. Options that arrive together (the first
/// load, or several at once after a bid is taken back) are sorted by card and
/// count among themselves.
var orderBidsByArrival = function (shown, valid) {
    var validByKey = new Map();
    valid.forEach(function (bid) {
        if (!validByKey.has(bidKey(bid))) {
            validByKey.set(bidKey(bid), bid);
        }
    });
    var kept = [];
    shown.forEach(function (bid) {
        var current = validByKey.get(bidKey(bid));
        if (current !== undefined) {
            kept.push(current);
            validByKey.delete(bidKey(bid));
        }
    });
    var added = Array.from(validByKey.values()).sort(compareBids);
    return bidOrder_spreadArray(bidOrder_spreadArray([], kept, true), added, true);
};

;// ./src/BidArea.tsx








var BidArea = function (props) {
    var _a, _b;
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var phone = usePhone();
    var engine = useEngine();
    var _c = react.useState([]), validBids = _c[0], setValidBids = _c[1];
    var _d = react.useState(false), isLoadingBids = _d[0], setIsLoadingBids = _d[1];
    var trump = props.trump == null ? { NoTrump: {} } : props.trump;
    var takeBackBid = function (evt) {
        evt.preventDefault();
        send({ Action: "TakeBackBid" });
    };
    var players = {};
    var playerId = -1;
    props.players.forEach(function (p) {
        players[p.id] = p;
        if (p.name === props.name) {
            playerId = p.id;
        }
    });
    // Load valid bids when player is not a spectator
    react.useEffect(function () {
        if (playerId >= 0) {
            setIsLoadingBids(true);
            engine
                .findValidBids({
                id: playerId,
                bids: props.bids,
                hands: props.hands,
                players: props.players,
                landlord: props.landlord,
                epoch: props.epoch,
                bid_policy: props.bidPolicy,
                bid_reinforcement_policy: props.bidReinforcementPolicy,
                joker_bid_policy: props.jokerBidPolicy,
                num_decks: props.numDecks,
            })
                .then(function (bids) {
                setValidBids(function (shown) { return orderBidsByArrival(shown, bids); });
                setIsLoadingBids(false);
            })
                .catch(function (error) {
                console.error("Error finding valid bids:", error);
                setValidBids([]);
                setIsLoadingBids(false);
            });
        }
    }, [
        playerId,
        props.bids,
        props.hands,
        props.players,
        props.landlord,
        props.epoch,
        props.bidPolicy,
        props.bidReinforcementPolicy,
        props.jokerBidPolicy,
        props.numDecks,
        engine,
    ]);
    if (playerId === null || playerId < 0) {
        // Spectator mode
        var bidsUI = (react.createElement(react.Fragment, null,
            props.header,
            props.autobid !== null ? (react.createElement(src_LabeledPlay, { label: "".concat(players[props.autobid.id].name, " (from bottom)"), trump: trump, cards: [props.autobid.card] })) : null,
            props.bids.map(function (bid, idx) {
                var name = players[bid.id].name;
                return (react.createElement(src_LabeledPlay, { label: name, key: idx, trump: trump, cards: Array(bid.count).fill(bid.card) }));
            }),
            props.bids.length === 0 && props.autobid === null ? (react.createElement(src_LabeledPlay, { trump: trump, label: "No bids yet...", cards: ["🂠"] })) : null));
        return phone ? (react.createElement(src_PhoneFrame, { title: "Bids" },
            props.board,
            bidsUI,
            props.footer)) : (react.createElement("div", null, bidsUI));
    }
    else {
        var levelId = props.landlord !== null && props.landlord !== undefined
            ? props.landlord
            : playerId;
        var trump_1 = props.trump !== null && props.trump !== undefined
            ? props.trump
            : {
                NoTrump: {
                    number: players[levelId].level !== "NT" ? players[levelId].level : null,
                },
            };
        var bidsUI = (react.createElement(react.Fragment, null,
            props.header,
            props.autobid !== null ? (react.createElement(src_LabeledPlay, { label: "".concat(players[props.autobid.id].name, " (from bottom)"), cards: [props.autobid.card], trump: trump_1 })) : null,
            props.bids.map(function (bid, idx) {
                var name = players[bid.id].name;
                return (react.createElement(src_LabeledPlay, { label: name, key: idx, trump: trump_1, cards: Array(bid.count).fill(bid.card) }));
            }),
            props.trump !== undefined &&
                "NoTrump" in props.trump &&
                ((_b = (_a = props.trump) === null || _a === void 0 ? void 0 : _a.NoTrump) === null || _b === void 0 ? void 0 : _b.number) === null ? (react.createElement(react.Fragment, null, "No bidding in no trump!")) : props.bids.length === 0 && props.autobid === null ? (react.createElement(src_LabeledPlay, { trump: trump_1, label: "No bids yet...", cards: ["🂠"] })) : null));
        var takeBackUI = (react.createElement(react.Fragment, null, props.bidTakeBacksEnabled ? (react.createElement("button", { onClick: takeBackBid, disabled: props.bids.length === 0 ||
                props.bids[props.bids.length - 1].id !== playerId ||
                props.bids[props.bids.length - 1].epoch !== props.epoch, className: "big" }, "Take back bid")) : null));
        var hintUI = (react.createElement(react.Fragment, null, validBids.length > 0 ? (react.createElement("p", null, "Click a bid option to bid")) : isLoadingBids ? (react.createElement("p", null, "Loading bid options...")) : (react.createElement("p", null, "No available bids!"))));
        // The options stay up while the next list loads, so they do not blink
        // out (and everything below them jump) on every draw.
        var optionsUI = (react.createElement(react.Fragment, null, validBids.map(function (bid, idx) {
            return (react.createElement(src_LabeledPlay, { trump: trump_1, cards: Array(bid.count).fill(bid.card), key: "".concat(bid.card, "|").concat(bid.count), label: "Bid option ".concat(idx + 1), onClick: function () {
                    send({ Action: { Bid: [bid.card, bid.count] } });
                } }));
        })));
        if (phone) {
            return (react.createElement(src_PhoneFrame, { title: "Bids", actions: react.createElement(react.Fragment, null,
                    react.createElement("div", { className: "phone-bid-options" }, validBids.length > 0 ? optionsUI : hintUI),
                    takeBackUI,
                    props.suffixButtons), hand: react.createElement(src_Cards, { hands: props.hands, playerId: playerId, trump: trump_1, minRows: 5 }) },
                props.board,
                bidsUI,
                react.createElement("div", null, props.prefixButtons),
                props.footer));
        }
        return (react.createElement("div", null,
            react.createElement("div", null, bidsUI),
            props.prefixButtons,
            takeBackUI,
            props.suffixButtons,
            hintUI,
            optionsUI,
            react.createElement(src_Cards, { hands: props.hands, playerId: playerId, trump: trump_1 })));
    }
};
/* harmony default export */ const src_BidArea = (BidArea);

;// ./src/phasePart.ts
var showsBoard = function (part) {
    return part === undefined || part === "all" || part === "board";
};
var showsSeat = function (part) {
    return part === undefined || part === "all" || part === "seat";
};
var showsFooter = function (part) {
    return part === undefined || part === "all" || part === "footer";
};

;// ./src/Draw.tsx
var __extends = (undefined && undefined.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Draw_assign = (undefined && undefined.__assign) || function () {
    Draw_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return Draw_assign.apply(this, arguments);
};
/* tslint:disable:max-classes-per-file variable-name forin */











var PICKUP_DELAY_MS = 5000;
/// Who should act next in the Draw phase: the player at `position` while
/// cards remain, otherwise the last bidder (who picks up the kitty).
var drawNextPlayer = function (state) {
    if (state.deck.length === 0 && state.bids.length > 0) {
        return state.bids[state.bids.length - 1].id;
    }
    return state.propagated.players[state.position].id;
};
/// Who may pick up the bottom, or null while cards are left to draw or nobody
/// has bid.
var pickupPlayer = function (state) {
    var bids = state.bids, propagated = state.propagated;
    if (state.deck.length > 0) {
        return null;
    }
    if (propagated.landlord !== null && propagated.landlord !== undefined) {
        return propagated.landlord;
    }
    if (bids.length === 0) {
        return null;
    }
    return propagated.first_landlord_selection_policy === "ByFirstBid"
        ? bids[0].id
        : bids[bids.length - 1].id;
};
/// Delay before re-sending a draw for a state we already drew from (the
/// previous draw is either still in flight or was rejected).
var AUTODRAW_RETRY_MS = 1000;
var DrawInner = /** @class */ (function (_super) {
    __extends(DrawInner, _super);
    function DrawInner(props) {
        var _this = _super.call(this, props) || this;
        _this.timeout = null;
        /// The draw-state key the pending timer was armed for.
        _this.timerKey = null;
        /// The draw-state key at the time of the last `DrawCard` we sent.
        _this.lastSentKey = null;
        _this.drawCardAudio = null;
        /// When the bottom may be picked up again (server rule: 5 s after the last
        /// draw or beatable bid). Mirrors the server so the button shows a
        /// countdown instead of an error. An instance field, not state: it changes
        /// on every drawn card and the draw itself already re-renders.
        _this.pickupReadyAt = null;
        /// The once-a-second re-render while the countdown is showing.
        _this.countdownTimer = null;
        _this.state = {
            autodraw: true,
        };
        _this.drawCard = _this.drawCard.bind(_this);
        _this.pickUpKitty = _this.pickUpKitty.bind(_this);
        _this.revealCard = _this.revealCard.bind(_this);
        _this.onAutodrawClicked = _this.onAutodrawClicked.bind(_this);
        return _this;
    }
    DrawInner.prototype.componentDidMount = function () {
        this.armAutodraw();
    };
    DrawInner.prototype.componentDidUpdate = function (prevProps) {
        this.armAutodraw();
        var prev = prevProps.state;
        var cur = this.props.state;
        var drew = prev.deck.length !== cur.deck.length;
        var last = cur.bids[cur.bids.length - 1];
        var beatableBid = prev.bids.length !== cur.bids.length &&
            last !== undefined &&
            !(last.card === "🃏" && last.count === cur.num_decks);
        if (drew || beatableBid) {
            this.pickupReadyAt = Date.now() + PICKUP_DELAY_MS;
            this.tickCountdown();
        }
    };
    /// Seconds until the bottom may be picked up (0 when it may).
    DrawInner.prototype.pickupWaitSecs = function () {
        if (this.pickupReadyAt === null) {
            return 0;
        }
        return Math.max(0, Math.ceil((this.pickupReadyAt - Date.now()) / 1000));
    };
    DrawInner.prototype.componentWillUnmount = function () {
        this.cancelTimer();
        if (this.countdownTimer !== null) {
            this.props.clearTimeout(this.countdownTimer);
            this.countdownTimer = null;
        }
    };
    /// Keep one timer ticking once a second until the pickup wait is over, so
    /// the countdown on the button updates without a render per drawn card.
    DrawInner.prototype.tickCountdown = function () {
        var _this = this;
        if (this.countdownTimer !== null) {
            return;
        }
        this.countdownTimer = this.props.setTimeout(function () {
            _this.countdownTimer = null;
            _this.forceUpdate();
            if (_this.pickupWaitSecs() > 0) {
                _this.tickCountdown();
            }
        }, 1000);
    };
    DrawInner.prototype.cancelTimer = function () {
        if (this.timeout !== null) {
            this.props.clearTimeout(this.timeout);
            this.timeout = null;
        }
        this.timerKey = null;
    };
    DrawInner.prototype.canDraw = function () {
        return (this.props.state.propagated.players[this.props.state.position].name ===
            this.props.name && this.props.state.deck.length > 0);
    };
    /// Identifies "the draw we are about to make": changes after every
    /// successful draw by anyone.
    DrawInner.prototype.drawKey = function () {
        return "".concat(this.props.state.position, ":").concat(this.props.state.deck.length);
    };
    /// (Re-)arm the autodraw timer whenever drawing is possible and no timer is
    /// pending for the current state. This is deliberately not gated on a
    /// false -> true transition of `canDraw`: if a draw is rejected by the
    /// server (the state does not change but an error arrives), the next
    /// update re-arms it and the draw self-recovers. A re-arm for a state we
    /// already sent a draw for uses a longer delay, so a re-render while the
    /// draw is in flight does not fire a duplicate.
    /// Timed rooms always autodraw, unless the clock is paused.
    DrawInner.prototype.timed = function () {
        var _a, _b, _c;
        var p = this.props.state.propagated;
        return (((_a = p.time_control) === null || _a === void 0 ? void 0 : _a.enabled) !== false &&
            (((_b = p.clock) === null || _b === void 0 ? void 0 : _b.paused_at_ms) === null || ((_c = p.clock) === null || _c === void 0 ? void 0 : _c.paused_at_ms) === undefined));
    };
    DrawInner.prototype.armAutodraw = function () {
        var _this = this;
        var _a;
        if (!showsSeat(this.props.part) ||
            !this.canDraw() ||
            !(this.state.autodraw || this.timed())) {
            // Nothing to draw (any more): drop a pending retry timer, otherwise it
            // could fire once it is our turn again with the deck already empty.
            this.cancelTimer();
            return;
        }
        var key = this.drawKey();
        if (this.timeout !== null) {
            if (this.timerKey === key) {
                return;
            }
            // The state advanced while a (retry) timer was pending: replace it
            // with a timer at the normal speed.
            this.cancelTimer();
        }
        var chosen = (_a = this.props.autodrawSpeedMs) !== null && _a !== void 0 ? _a : DEFAULT_AUTODRAW_SPEED_MS;
        // Timed rooms: no slower than the slow setting.
        var speed = this.timed() ? Math.min(chosen, 500) : chosen;
        var delay = key === this.lastSentKey ? Math.max(speed, AUTODRAW_RETRY_MS) : speed;
        this.timerKey = key;
        this.timeout = this.props.setTimeout(function () {
            _this.timeout = null;
            _this.timerKey = null;
            _this.drawCard();
        }, delay);
    };
    DrawInner.prototype.drawCard = function () {
        var canDraw = this.canDraw();
        this.cancelTimer();
        if (canDraw) {
            this.lastSentKey = this.drawKey();
            if (this.props.playDrawCardSound) {
                if (this.drawCardAudio === null) {
                    this.drawCardAudio = new Audio("434472_dersuperanton_taking-card.mp3");
                }
                this.drawCardAudio.play();
            }
            this.props.send({ Action: "DrawCard" });
        }
    };
    DrawInner.prototype.pickUpKitty = function (evt) {
        evt.preventDefault();
        this.props.send({ Action: "PickUpKitty" });
    };
    DrawInner.prototype.revealCard = function (evt) {
        evt.preventDefault();
        this.props.send({ Action: "RevealCard" });
    };
    DrawInner.prototype.onAutodrawClicked = function (evt) {
        this.setState({
            autodraw: evt.target.checked,
        });
        if (evt.target.checked) {
            this.drawCard();
        }
        else {
            this.cancelTimer();
        }
    };
    DrawInner.prototype.render = function () {
        var _this = this;
        var canDraw = this.canDraw();
        var next = drawNextPlayer(this.props.state);
        var pickupWait = this.pickupWaitSecs();
        var players = {};
        var playerId = -1;
        this.props.state.propagated.players.forEach(function (p) {
            players[p.id] = p;
            if (p.name === _this.props.name) {
                playerId = p.id;
            }
        });
        var landlord = this.props.state.propagated.landlord;
        var trump;
        if (landlord !== null &&
            landlord !== undefined &&
            players[landlord] !== undefined) {
            trump = {
                NoTrump: {
                    number: players[landlord].level !== "NT" &&
                        players[landlord].level !== undefined &&
                        players[landlord].level !== null
                        ? players[landlord].level
                        : null,
                },
            };
        }
        var playersUI = (react.createElement(src_Players, { players: this.props.state.propagated.players, observers: this.props.state.propagated.observers, landlord: landlord, next: next, name: this.props.name }));
        var kittyUI = (react.createElement(src_LabeledPlay, { className: "kitty", cards: this.props.state.kitty, trump: { NoTrump: {} }, label: "\u5E95\u724C" }));
        var bidUI = (react.createElement(src_BidArea, { board: playersUI, footer: kittyUI, bids: this.props.state.bids, autobid: this.props.state.autobid, hands: this.props.state.hands, epoch: 0, name: this.props.name, trump: trump, landlord: landlord, players: this.props.state.propagated.players, bidPolicy: this.props.state.propagated.bid_policy, bidReinforcementPolicy: this.props.state.propagated.bid_reinforcement_policy, jokerBidPolicy: this.props.state.propagated.joker_bid_policy, numDecks: this.props.state.num_decks, header: react.createElement(react.Fragment, null,
                react.createElement("h2", null,
                    "Bids (",
                    this.props.state.deck.length,
                    " cards remaining in the deck)"),
                showsBoard(this.props.part) &&
                    this.props.state.removed_cards.length > 0 ? (react.createElement("p", null,
                    "Note:",
                    " ",
                    this.props.state.removed_cards.map(function (c) { return (react.createElement(src_InlineCard, { key: c, card: c })); }),
                    " ",
                    "have been removed from the deck")) : null), prefixButtons: react.createElement(react.Fragment, null,
                react.createElement("button", { onClick: function (evt) {
                        evt.preventDefault();
                        _this.drawCard();
                    }, disabled: !canDraw, className: "big" }, "Draw card"),
                react.createElement("label", null,
                    "auto-draw",
                    react.createElement("input", { type: "checkbox", name: "autodraw", checked: this.state.autodraw || this.timed(), disabled: this.timed(), onChange: this.onAutodrawClicked }))), suffixButtons: react.createElement(react.Fragment, null,
                react.createElement("button", { onClick: this.pickUpKitty, disabled: pickupWait > 0 ||
                        this.props.state.deck.length > 0 ||
                        (this.props.state.bids.length === 0 &&
                            this.props.state.autobid === null &&
                            !(landlord !== null &&
                                landlord !== undefined &&
                                players[landlord].level === "NT")) ||
                        (landlord !== null && landlord !== playerId) ||
                        (landlord === null &&
                            ((this.props.state.propagated
                                .first_landlord_selection_policy === "ByWinningBid" &&
                                this.props.state.bids[this.props.state.bids.length - 1]
                                    .id !== playerId) ||
                                (this.props.state.propagated
                                    .first_landlord_selection_policy === "ByFirstBid" &&
                                    this.props.state.bids[0].id !== playerId))), className: "big pickup-button" },
                    "Pick up cards from the bottom",
                    pickupWait > 0 ? (react.createElement("span", { className: "pickup-wait" },
                        pickupWait,
                        "s")) : null),
                react.createElement("button", { onClick: this.revealCard, disabled: landlord === null ||
                        landlord === undefined ||
                        this.props.state.deck.length > 0 ||
                        this.props.state.bids.length > 0 ||
                        this.props.state.autobid !== null ||
                        (this.props.state.revealed_cards || 0) >=
                            this.props.state.kitty.length ||
                        (landlord !== null &&
                            landlord !== undefined &&
                            players[landlord].level === "NT"), className: "big" }, "Reveal card from the bottom"),
                react.createElement(src_BeepButton, null)), bidTakeBacksEnabled: this.props.state.propagated.bid_takeback_policy === "AllowBidTakeback" }));
        if (this.props.phone) {
            return bidUI;
        }
        return (react.createElement("div", null,
            showsBoard(this.props.part) && (react.createElement(react.Fragment, null,
                react.createElement(src_Header, { gameMode: this.props.state.game_mode, chatLink: this.props.state.propagated.chat_link }),
                playersUI)),
            showsSeat(this.props.part) && bidUI,
            showsFooter(this.props.part) && kittyUI));
    };
    return DrawInner;
}(react.Component));
/// Reads the (possibly seat-bound) `send` from context and hands it to the
/// class component above.
var Draw = function (props) {
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var phone = usePhone();
    return react.createElement(DrawInner, Draw_assign({}, props, { send: send, phone: phone }));
};
/* harmony default export */ const src_Draw = (Draw);

;// ./src/Trump.tsx



var TrumpE = function (props) {
    var trump = props.trump;
    if ("Standard" in trump) {
        var _a = trump.Standard, suit_1 = _a.suit, rank_1 = _a.number;
        var card = preloadedCards/* default */.A.filter(function (v) { return v.typ === suit_1 && v.number === rank_1; })[0].value;
        return (react.createElement("div", { className: "trump" },
            "The trump suit is ",
            react.createElement(src_InlineCard, { card: card }),
            " (rank ",
            rank_1,
            ")"));
    }
    else if (trump.NoTrump.number !== undefined &&
        trump.NoTrump.number !== null) {
        return react.createElement("div", { className: "trump" },
            "No trump, rank ",
            trump.NoTrump.number);
    }
    else {
        return react.createElement("div", { className: "trump" }, "No trump");
    }
};
/* harmony default export */ const Trump = (TrumpE);

// EXTERNAL MODULE: ./node_modules/react-select/dist/react-select.esm.js + 49 modules
var react_select_esm = __webpack_require__(1023);
;// ./src/FriendSelect.tsx
var FriendSelect_assign = (undefined && undefined.__assign) || function () {
    FriendSelect_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return FriendSelect_assign.apply(this, arguments);
};






var FriendSelect = function (props) {
    var handleChange = function (transform) { return function (value) {
        props.onChange(FriendSelect_assign({ card: props.friend.card, initial_skip: props.friend.initial_skip }, transform(value)));
    }; };
    var handleCardChange = handleChange(function (select) { return ({
        card: select.value,
    }); });
    var handleOrdinalChange = handleChange(function (select) { return ({
        initial_skip: parseInt(select.value, 10),
    }); });
    var rank = "Standard" in props.trump
        ? props.trump.Standard.number
        : props.trump.NoTrump.number;
    var cardOptions = [];
    var currentValue = {};
    if (props.friend.card !== "") {
        var c = cardLookup[props.friend.card];
        currentValue.label = "".concat(c.number).concat(c.typ);
        currentValue.value = c.value;
    }
    var notTrumpFilter = function (c) {
        var _a;
        return (c.number !== null &&
            c.number !== rank &&
            (!("Standard" in props.trump) || c.typ !== ((_a = props.trump.Standard) === null || _a === void 0 ? void 0 : _a.suit)));
    };
    var policyFilters = {
        PointCardNotAllowed: function (c) {
            return (notTrumpFilter(c) &&
                (c.points === 0 || (rank === "A" && c.number === "K")));
        },
        HighestCardNotAllowed: function (c) {
            return (notTrumpFilter(c) &&
                ((rank !== "A" && c.number !== "A") ||
                    (rank === "A" && c.number !== "K")));
        },
        Unrestricted: function (c) { return notTrumpFilter(c); },
        TrumpsIncluded: function (_) { return true; },
    };
    var policyFilter = policyFilters[props.friend_selection_policy];
    preloadedCards/* default */.A
        .filter(function (c) { return policyFilter(c); })
        .forEach(function (c) {
        return cardOptions.push({
            label: "".concat(c.number).concat(c.typ),
            value: c.value,
        });
    });
    return (react.createElement("div", { className: "friend-select" },
        react.createElement("div", { style: { width: "100px", display: "inline-block" } },
            react.createElement(react_select_esm/* default */.Ay, { value: currentValue, onChange: handleCardChange, options: cardOptions, formatOptionLabel: function (_a) {
                    var value = _a.value;
                    return value !== undefined && value !== null && value !== "" ? (react.createElement(src_InlineCard, { card: value })) : (value);
                } })),
        react.createElement("div", { style: { width: "100px", display: "inline-block", marginLeft: "10px" } },
            react.createElement(react_select_esm/* default */.Ay, { value: props.friend.initial_skip !== null
                    ? {
                        value: "".concat(props.friend.initial_skip),
                        label: "#".concat(props.friend.initial_skip + 1),
                    }
                    : undefined, onChange: handleOrdinalChange, options: array.range(props.num_decks, function (idx) {
                    return { value: "".concat(idx), label: "#".concat(idx + 1) };
                }) }))));
};
/* harmony default export */ const src_FriendSelect = (FriendSelect);

;// ./src/Friends.tsx


var Friends = function (props) {
    var gameMode = props.gameMode;
    if (gameMode !== "Tractor") {
        return (react.createElement("div", { className: "pending-friends" }, gameMode.FindingFriends.friends.map(function (friend, idx) {
            if (friend.player_id !== null) {
                return null;
            }
            if (friend.card === null ||
                friend.card === undefined ||
                friend.card.length === 0) {
                return null;
            }
            return (react.createElement("p", { key: idx },
                "The person to play the ",
                nth(friend.initial_skip + 1),
                " ",
                react.createElement(src_InlineCard, { card: friend.card }),
                " is a friend.",
                " ",
                props.showPlayed
                    ? "".concat(friend.initial_skip - friend.skip, " played in previous tricks.")
                    : ""));
        })));
    }
    else {
        return react.createElement(react.Fragment, null);
    }
};
function nth(n) {
    var suffix = ["st", "nd", "rd"][(((((n < 0 ? -n : n) + 90) % 100) - 10) % 10) - 1];
    return "".concat(n).concat(suffix !== undefined ? suffix : "th");
}
/* harmony default export */ const src_Friends = (Friends);

;// ./src/Exchange.tsx
var Exchange_extends = (undefined && undefined.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Exchange_assign = (undefined && undefined.__assign) || function () {
    Exchange_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return Exchange_assign.apply(this, arguments);
};
var Exchange_spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
/* tslint:disable:max-classes-per-file variable-name forin */


















/// Who should act next in the Exchange phase: the exchanger while kitty
/// theft bidding is open, otherwise the landlord.
var exchangeNextPlayer = function (state) {
    var kittyTheftEnabled = state.propagated.kitty_theft_policy === "AllowKittyTheft";
    return kittyTheftEnabled &&
        !state.finalized &&
        state.exchanger !== null &&
        state.exchanger !== undefined
        ? state.exchanger
        : state.landlord;
};
// Wrapper component to handle cache prefilling with hooks, and to read the
// (possibly seat-bound) send function from context.
function ExchangeWrapper(props) {
    var engine = useEngine();
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    react.useEffect(function () {
        if (props.state.trump && engine) {
            // Prefill cache for trump in Exchange component
            (0,cachePrefill/* prefillCardInfoCache */.j9)(engine, props.state.trump);
        }
    }, [props.state.trump, engine]);
    var phone = usePhone();
    return react.createElement(Exchange, Exchange_assign({}, props, { send: send, phone: phone }));
}
var Exchange = /** @class */ (function (_super) {
    Exchange_extends(Exchange, _super);
    function Exchange(props) {
        var _this = _super.call(this, props) || this;
        _this.moveCardToKitty = _this.moveCardToKitty.bind(_this);
        _this.moveCardToHand = _this.moveCardToHand.bind(_this);
        _this.startGame = _this.startGame.bind(_this);
        _this.pickUpKitty = _this.pickUpKitty.bind(_this);
        _this.putDownKitty = _this.putDownKitty.bind(_this);
        _this.pickFriends = _this.pickFriends.bind(_this);
        _this.state = {
            friends: [],
        };
        _this.fixFriends = _this.fixFriends.bind(_this);
        return _this;
    }
    Exchange.prototype.fixFriends = function () {
        if (this.props.state.game_mode !== "Tractor") {
            var gameMode = this.props.state.game_mode.FindingFriends;
            var numFriends = gameMode.num_friends;
            var propFriends = gameMode.friends;
            if (numFriends !== this.state.friends.length) {
                if (propFriends.length !== numFriends) {
                    var friends = Exchange_spreadArray([], this.state.friends, true);
                    while (friends.length < numFriends) {
                        friends.push({
                            card: "",
                            skip: 0,
                            initial_skip: 0,
                            player_id: null,
                        });
                    }
                    while (friends.length > numFriends) {
                        friends.pop();
                    }
                    this.setState({ friends: friends });
                }
                else {
                    this.setState({ friends: propFriends });
                }
            }
        }
        else {
            if (this.state.friends.length !== 0) {
                this.setState({ friends: [] });
            }
        }
    };
    Exchange.prototype.componentDidMount = function () {
        this.fixFriends();
    };
    Exchange.prototype.componentDidUpdate = function () {
        this.fixFriends();
    };
    Exchange.prototype.moveCardToKitty = function (card) {
        this.props.send({ Action: { MoveCardToKitty: card } });
    };
    Exchange.prototype.moveCardToHand = function (card) {
        this.props.send({ Action: { MoveCardToHand: card } });
    };
    Exchange.prototype.startGame = function (evt) {
        evt.preventDefault();
        this.props.send({ Action: "BeginPlay" });
    };
    Exchange.prototype.pickUpKitty = function (evt) {
        evt.preventDefault();
        this.props.send({ Action: "PickUpKitty" });
    };
    Exchange.prototype.putDownKitty = function (evt) {
        evt.preventDefault();
        this.props.send({ Action: "PutDownKitty" });
    };
    Exchange.prototype.pickFriends = function (evt) {
        evt.preventDefault();
        if (this.props.state.game_mode !== "Tractor" &&
            this.props.state.game_mode.FindingFriends.num_friends ===
                this.state.friends.length) {
            this.props.send({
                Action: {
                    SetFriends: this.state.friends,
                },
            });
        }
        else {
            this.fixFriends();
        }
    };
    Exchange.prototype.render = function () {
        var _this = this;
        var exchanger = this.props.state.exchanger === null
            ? this.props.state.landlord
            : this.props.state.exchanger;
        var landlordIdx = -1;
        var exchangerIdx = -1;
        var playerId = -1;
        this.props.state.propagated.players.forEach(function (player, idx) {
            if (player.id === _this.props.state.landlord) {
                landlordIdx = idx;
            }
            if (player.id === exchanger) {
                exchangerIdx = idx;
            }
            if (player.name === _this.props.name) {
                playerId = player.id;
            }
        });
        var isLandlord = this.props.state.propagated.players[landlordIdx].name === this.props.name;
        var isExchanger = this.props.state.propagated.players[exchangerIdx].name ===
            this.props.name;
        var kittyTheftEnabled = this.props.state.propagated.kitty_theft_policy === "AllowKittyTheft";
        var nextPlayer = exchangeNextPlayer(this.props.state);
        var discardedUI = (react.createElement(react.Fragment, null,
            react.createElement("h2", null,
                "Discarded cards ",
                this.props.state.kitty.length,
                " /",
                " ",
                this.props.state.kitty_size),
            react.createElement("div", { className: "kitty" }, this.props.state.kitty.map(function (c, idx) { return (react.createElement(src_Card, { trump: _this.props.state.trump, key: idx, onClick: function () { return _this.moveCardToHand(c); }, collapseRight: idx !== _this.props.state.kitty.length - 1, card: c })); }))));
        var finalizeUI = (react.createElement(react.Fragment, null, kittyTheftEnabled ? (react.createElement("button", { onClick: this.putDownKitty, disabled: this.props.state.kitty.length !== this.props.state.kitty_size, className: "big" }, "Finalize exchanged cards")) : null));
        var exchangeUI = isExchanger && !this.props.state.finalized ? (react.createElement(react.Fragment, null,
            react.createElement("h2", null, "Your hand"),
            react.createElement(src_Cards, { hands: this.props.state.hands, playerId: playerId, onCardClick: function (c) { return _this.moveCardToKitty(c); }, trump: this.props.state.trump }),
            discardedUI,
            finalizeUI)) : null;
        var lastBid = this.props.state.bids[this.props.state.bids.length - 1];
        var startGame = (react.createElement("button", { onClick: this.startGame, disabled: this.props.state.kitty.length !== this.props.state.kitty_size ||
                (kittyTheftEnabled &&
                    !this.props.state.finalized &&
                    this.props.state.autobid === null), className: "big" }, "Start game"));
        var playersUI = (react.createElement(src_Players, { players: this.props.state.propagated.players, observers: this.props.state.propagated.observers, landlord: this.props.state.landlord, next: nextPlayer, name: this.props.name }));
        var removedUI = (react.createElement(react.Fragment, null, (this.props.state.removed_cards || []).length > 0 ? (react.createElement("p", null,
            "Note:",
            " ",
            (this.props.state.removed_cards || []).map(function (c) { return (react.createElement(src_InlineCard, { key: c, card: c })); }),
            " ",
            "have been removed from the deck")) : null));
        var friendUI = this.props.state.game_mode !== "Tractor" && isLandlord ? (react.createElement("div", null,
            react.createElement(src_Friends, { gameMode: this.props.state.game_mode, showPlayed: false }),
            this.state.friends.map(function (friend, idx) {
                var onChange = function (x) {
                    var newFriends = Exchange_spreadArray([], _this.state.friends, true);
                    newFriends[idx] = x;
                    _this.setState({ friends: newFriends });
                    _this.fixFriends();
                };
                return (react.createElement(src_FriendSelect, { onChange: onChange, key: idx, friend: friend, trump: _this.props.state.trump, friend_selection_policy: _this.props.state.propagated.friend_selection_policy, num_decks: _this.props.state.num_decks }));
            }),
            react.createElement("button", { onClick: this.pickFriends, className: "big" }, "Pick friends"))) : null;
        var bottomUI = (react.createElement(src_LabeledPlay, { className: "kitty", trump: this.props.state.trump, cards: this.props.state.kitty, label: "\u5E95\u724C" }));
        var bidUI = kittyTheftEnabled &&
            this.props.state.finalized &&
            this.props.state.autobid === null &&
            (!isExchanger || lastBid.epoch + 1 !== this.props.state.epoch) ? (react.createElement(react.Fragment, null,
            react.createElement(src_BidArea, { board: playersUI, footer: this.props.phone ? (react.createElement(react.Fragment, null,
                    friendUI,
                    bottomUI)) : undefined, bids: this.props.state.bids, autobid: this.props.state.autobid, hands: this.props.state.hands, epoch: this.props.state.epoch, name: this.props.name, landlord: this.props.state.propagated.landlord, players: this.props.state.propagated.players, bidPolicy: this.props.state.propagated.bid_policy, bidReinforcementPolicy: this.props.state.propagated.bid_reinforcement_policy, jokerBidPolicy: this.props.state.propagated.joker_bid_policy, numDecks: this.props.state.num_decks, header: react.createElement("h2", null,
                    "Bids (round ",
                    this.props.state.epoch + 1,
                    " of bidding)"), suffixButtons: react.createElement(react.Fragment, null,
                    react.createElement("button", { onClick: this.pickUpKitty, disabled: lastBid.id !== playerId ||
                            lastBid.epoch !== this.props.state.epoch, className: "big" }, "Pick up cards from the bottom"),
                    isLandlord ? startGame : null), bidTakeBacksEnabled: this.props.state.propagated.bid_takeback_policy ===
                    "AllowBidTakeback" }),
            this.props.phone ? null : bottomUI)) : null;
        if (this.props.phone) {
            if (bidUI !== null) {
                return bidUI;
            }
            var seated = playerId >= 0;
            return (react.createElement(src_PhoneFrame, { title: "\u5E95\u724C", actions: seated && (exchangeUI !== null || isLandlord) ? (react.createElement(react.Fragment, null,
                    exchangeUI !== null ? finalizeUI : null,
                    isLandlord ? startGame : null)) : undefined, hand: seated ? (react.createElement(src_Cards, { hands: this.props.state.hands, playerId: playerId, onCardClick: exchangeUI !== null
                        ? function (c) { return _this.moveCardToKitty(c); }
                        : undefined, trump: this.props.state.trump })) : undefined },
                playersUI,
                removedUI,
                exchangeUI !== null ? discardedUI : react.createElement("p", null, "Waiting..."),
                friendUI));
        }
        return (react.createElement("div", null,
            showsBoard(this.props.part) && (react.createElement(react.Fragment, null,
                react.createElement(src_Header, { gameMode: this.props.state.game_mode, chatLink: this.props.state.propagated.chat_link }),
                playersUI,
                react.createElement(Trump, { trump: this.props.state.trump }),
                removedUI)),
            showsSeat(this.props.part) && (react.createElement(react.Fragment, null,
                friendUI,
                exchangeUI,
                exchangeUI === null && bidUI === null && playerId >= 0 ? (react.createElement(react.Fragment, null,
                    react.createElement(src_Cards, { hands: this.props.state.hands, playerId: playerId, trump: this.props.state.trump }),
                    react.createElement("p", null, "Waiting..."))) : null,
                playerId !== nextPlayer && react.createElement(src_BeepButton, null),
                isLandlord && bidUI === null ? startGame : null,
                bidUI))));
    };
    return Exchange;
}(react.Component));
/* harmony default export */ const src_Exchange = (ExchangeWrapper);

;// ./src/Credits.tsx



var Credits_contentStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
};
var changeLogVersion = 30;
var ChangeLog = function () {
    var _a = react.useState(false), modalOpen = _a[0], setModalOpen = _a[1];
    var _b = react.useContext(AppStateContext), state = _b.state, updateState = _b.updateState;
    react.useEffect(function () {
        if (state.changeLogLastViewed !== changeLogVersion) {
            setModalOpen(true);
        }
    }, []);
    return (react.createElement(react.Fragment, null,
        react.createElement("a", { onClick: function (evt) {
                evt.preventDefault();
                setModalOpen(true);
            }, href: window.location.href }, "Change Log"),
        react.createElement((lib_default()), { isOpen: modalOpen, onRequestClose: function () {
                setModalOpen(false);
                updateState({ changeLogLastViewed: changeLogVersion });
            }, shouldCloseOnOverlayClick: true, shouldCloseOnEsc: true, style: { content: Credits_contentStyle } },
            react.createElement("h2", null, "For new players"),
            react.createElement("p", null,
                "If you haven't learned to play the game yet, consider reading the",
                " ",
                react.createElement("a", { href: "rules.html", target: "_blank" }, "rules"),
                "."),
            react.createElement("p", null, "There are a wide variety of game settings which may suit the way you normally play, e.g. changing the number of decks, how scoring works, etc. These can be changed before every round."),
            react.createElement("p", null, "There are also a bunch of UI customizations that you may want to turn on (or leave off) -- click the gear icon at the top of the screen once you're in the game."),
            react.createElement("h2", null, "Change Log"),
            react.createElement("p", null, "12/4/2026:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Ratings: the margin (how far the losers got, or the points gap in Fight the Landlord) now moves a result's value by up to 20% instead of 5%. All rated matches were recomputed."),
                react.createElement("li", null, "Fight the Landlord: an auto-pass button.")),
            react.createElement("p", null, "12/2/2026:"),
            react.createElement("ul", null,
                react.createElement("li", null, "The autocounter setting replaces hiding played cards: off, low or high (which unseen cards are left in each suit, and how many)."),
                react.createElement("li", null, "Spectators watching a hand see it below the table, with the autocounter on high. In 1v1, watching a player shows both of their hands."),
                react.createElement("li", null, "Autodraw is slower."),
                react.createElement("li", null, "Rated matches start only with everyone at the same rank. The max rank and game start policy settings are gone."),
                react.createElement("li", null, "Time controls (off by default). Out of time, you get 5 seconds per play. \u2728 suggests the lowest legal play.")),
            react.createElement("p", null, "11/23/2026:"),
            react.createElement("ul", null,
                react.createElement("li", null, "The leaderboards have a page of their own (linked from the lobby), with the best average rank gain / loss per round in Tractor and the best average points per round in Fight the Landlord."),
                react.createElement("li", null, "A spectator watching a hand in Fight the Landlord now sees the cards at the top, as in Tractor."),
                react.createElement("li", null, "Any two players can agree to reset a game that is in progress, so a player having to leave does not hold the room up.")),
            react.createElement("p", null, "11/10/2026:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Added \u6597\u5730\u4E3B / Fight the Landlord.")),
            react.createElement("p", null, "11/8/2026:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Spectators can watch a player's hand (room setting \u201Cshadowing\u201D), the room type can be switched between matches from the lobby, and the rules page draws its cards again."),
                react.createElement("li", null, "Leading: every valid way to group the cards can be chosen under \u201COther ways to throw these cards\u201D (a pair as two singles, a tractor as its pairs, ...). The usual throw rules apply to each part, and the chat shows the parts separated by +."),
                react.createElement("li", null, "The bottom can only be picked up 5 seconds after the last card drawn or the last beatable bid, so nobody can rush past a bid.")),
            react.createElement("p", null, "9/21/2026:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Rating changes are now a fifth of what they were: a shutout between equal players at first-to-5 moves each rating by 36 points instead of 180, and a first-to-3 by 12. All rated matches were recomputed.")),
            react.createElement("p", null, "9/20/2026:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Rating changes are now almost entirely about who won: how far the losers got only moves a match's value by up to 5%, and a result is never punished (winners can't lose points, losers can't gain any). The rated matches played so far were recomputed under the new rule.")),
            react.createElement("p", null, "9/18/2026 (this fork):"),
            react.createElement("ul", null,
                react.createElement("li", null, "Accounts: Sign in with Google, and your in-game name is always your account name. There are no passwords here at all."),
                react.createElement("li", null,
                    "Matches: a room plays \u201Cfirst to rank N\u201D matches (5 by default, changeable in the game settings). The first round of a match only starts once ",
                    react.createElement("em", null, "every"),
                    " player has clicked start; the match ends the moment someone reaches the target rank, and everyone goes back to rank 2."),
                react.createElement("li", null, "Rated matches: rooms are rated by default, and a rated match moves an Elo-style rating once, when it ends, by an amount that depends on the ratings involved and the final margin (see RATINGS.md). Two ladders, team and 1v1, with a leaderboard on the landing page. Rounds are never rated on their own."),
                react.createElement("li", null, "Rounds now end by themselves as soon as the cards left can't change the result and the bottom holds no points, so the manual \u201Cend game early\u201D button is gone."),
                react.createElement("li", null, "Account pages: per-player ratings, statistics and match history. Click any player's name to open theirs."),
                react.createElement("li", null, "1v1 rooms: exactly two people, each playing both seats of a team, rated on their own ladder."),
                react.createElement("li", null, "New defaults: fast autodraw, no taking back bids or plays, and the bottom penalty is 2^n (n = the size of the largest component of the last trick). All are still room settings; only the defaults changed."),
                react.createElement("li", null, "Removed Sentry error reporting and the upstream social metadata.")),
            react.createElement("p", null, "3/18/2026:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Added bomb card support for games with 4+ decks. A bomb is 4 or more identical cards played together, which beats any other play of the same size. Can be configured to require suit-following or allow any suit. Disabled by default; enable under \u201Cmore game settings\u201D.")),
            react.createElement("p", null, "7/10/2023:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Added a confirmation check from another player when resetting the game")),
            react.createElement("p", null, "1/20/2024:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Added the ability to protect both longer tuples and tractors at the same time.")),
            react.createElement("p", null, "2/24/2023:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Added the ability to list a room publicly for others to join (thanks jimmyfang94!)")),
            react.createElement("p", null, "1/18/2023:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Fixed performance issue when playing tricks with many cards"),
                react.createElement("li", null, "Added suggested play button")),
            react.createElement("p", null, "1/11/2023:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Fixed rendering of card icons")),
            react.createElement("p", null, "1/10/2023:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Changed default UI setting to \u201Cshow cards in player order\u201D."),
                react.createElement("li", null, "Added icons (can be turned off) for point cards and trump cards.")),
            react.createElement("p", null, "12/28/2023:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Fix bug where over-trumping a trumped throw would sometimes not work.")),
            react.createElement("p", null, "9/25/2022:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Add the ability to disable joker bids"),
                react.createElement("li", null, "Add the ability to set autodraw speed")),
            react.createElement("p", null, "4/17/2022:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Add the ability to hide the chat box and move the points progress bar in the settings pane.")),
            react.createElement("p", null, "3/07/2022:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Add the ability to choose the final level (NT or A) in difficulty settings.")),
            react.createElement("p", null, "2/05/2022:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Added long-missing support for no-trump rank after A."),
                react.createElement("li", null, "Added setting to show player name in title bar."),
                react.createElement("li", null, "Added ability to set meta-rank (behind checkbox).")),
            react.createElement("p", null, "7/04/2021:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Added option to customize the minimum tractor size under \u201Cmore game settings\u201D")),
            react.createElement("p", null, "6/18/2021:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Added option for higher suit non-joker bids to outbid non-joker bids.")),
            react.createElement("p", null, "3/21/2021:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Added option to view (most of) the UI in dark mode."),
                react.createElement("li", null, "Added button to randomize the player order."),
                react.createElement("li", null, "Added button to check if everyone is ready.")),
            react.createElement("p", null, "3/15/2021:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Added option in Finding Friends to select friends using trumps.")),
            react.createElement("p", null, "2/15/2021:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Support protecting tractors from four-of-a-kind.")),
            react.createElement("p", null, "2/4/2021:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Support configuring custom deck properties, like short decks or removing jokers.")),
            react.createElement("p", null, "2/2/2021:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Fix bug where unselecting cards would temporarily remove them from the game.")),
            react.createElement("p", null, "1/31/2021:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Players can now choose kitty sizes which require cards to be removed from the game.")),
            react.createElement("p", null, "1/27/2021:"),
            react.createElement("ul", null,
                react.createElement("li", null, "When ending the game early, let players see what cards were remaining.")),
            react.createElement("p", null, "1/22/2021:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Add the ability to end the game early when there are insufficient points remaining to matter.")),
            react.createElement("p", null, "1/21/2021:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Add a scoring progress bar with point thresholds."),
                react.createElement("li", null, "Add a setting to prevent friends from joining twice (in difficulty settings).")),
            react.createElement("p", null, "1/18/2021:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Amend the \u201CPointCardNotAllowed\u201D friend selection policy. King is now a valid friend when the landlord's rank is Ace.")),
            react.createElement("p", null, "1/8/2021:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Add settings for reinforcing a bid after it has been overturned, and for overbidding yourself."),
                react.createElement("li", null, "Add a setting to show debug information, to help with more detailed bug reports.")),
            react.createElement("p", null, "12/11/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Support a friend selection policy that disallows point cards.")),
            react.createElement("p", null, "12/07/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Add a setting which hides the indication of which player that can defeat a throw."),
                react.createElement("li", null, "Add a card-protection setting which disables format-based play requirements.")),
            react.createElement("p", null, "11/22/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null,
                    "More rigorously define trick-format decomposition, especially when more than four decks are involved. See the issues referenced in",
                    " ",
                    react.createElement("a", { href: "https://github.com/rbtying/shengji/pull/258/files", target: "_blank", rel: "noreferrer" }, "PR #258"),
                    " ",
                    "for details.")),
            react.createElement("p", null, "11/13/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Fix bug in longest-component throw-evaluation policy where the winner for tricks of single cards was always the first player.")),
            react.createElement("p", null, "11/11/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Support a throw evaluation policy based on the longest component.")),
            react.createElement("p", null, "11/01/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Support more granular step sizes in scoring settings on a per-number-of-decks basis.")),
            react.createElement("p", null, "9/27/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Support limiting joker/no-trump bids in games with more than two decks.")),
            react.createElement("p", null, "9/18/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Fix performance issues in long games.")),
            react.createElement("p", null, "8/30/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Support end of game kitty reveal.")),
            react.createElement("p", null, "8/09/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Support configuring different score thresholds for each game.")),
            react.createElement("p", null, "8/07/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Allow card colors to be customized"),
                react.createElement("li", null, "Add option to play sound during draw. Sound sourced from dersuperanton at freesound.org")),
            react.createElement("p", null, "8/02/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Support beeps in exchange phase")),
            react.createElement("p", null, "7/26/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Fix a bug where throws in trump of the trump-rank-card would be incorrectly blocked"),
                react.createElement("li", null, "Implement helper which lets you know what plays you can make and tells you about format-decompositions"),
                react.createElement("li", null, "Allow player to specify preferred grouping in case of ambiguity, e.g. 22333 as either [22][333] or [2233][3]"),
                react.createElement("li", null, "Add UI hint which shows you cards in the same suit"),
                react.createElement("li", null, "Add UI setting which allows you to separate cards by suit")),
            react.createElement("p", null, "7/23/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Move a bunch of settings into modals to make interface cleaner")),
            react.createElement("p", null, "7/19/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Bid by clicking on a predefined set of valid bids")),
            react.createElement("p", null, "7/18/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Allow zero-sized kitty in the UI")),
            react.createElement("p", null, "7/15/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Add game option for limiting who can start a game")),
            react.createElement("p", null, "7/09/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Add a game option for (disallowing) shadowing of other players")),
            react.createElement("p", null, "7/02/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "(#21) Add a screen and confetti when you successfully defend A!")),
            react.createElement("p", null, "7/02/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "(#171) Add game option disable taking back bids"),
                react.createElement("li", null, "(#68) Add game option disable taking back plays"),
                react.createElement("li", null, "(#17) Add game option for \u201Cstealing\u201D the bottom cards")),
            react.createElement("p", null, "7/01/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Add the option to use SVG cards rather than text cards.")),
            react.createElement("p", null, "6/28/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "(#163) add game option to reward a bonus level for landlord team to win with a smaller size team")),
            react.createElement("p", null, "6/26/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "(#160) add game option to allow outbid only with more cards")),
            react.createElement("p", null, "6/25/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "(#158) add user option to display bid cards in separate row in Draw stage")),
            react.createElement("p", null, "6/24/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "(#156) add FirstLandlordSelectionPolicy to set the first bidder as landlord when no landlord is selected")),
            react.createElement("p", null, "6/21/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "(#145) Save, load, reset game settings"),
                react.createElement("li", null, "(#154) Landlord emoji option")),
            react.createElement("p", null, "6/20/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Add the ability to wrap-around after defending on A."),
                react.createElement("li", null, "Show throw breakdowns in the UI to make throws more obvious.")),
            react.createElement("p", null, "6/17/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Fix bug where points display was highlighted blue.")),
            react.createElement("p", null, "6/14/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Fix bug where previous-trick showed current trick."),
                react.createElement("li", null, "(#134) Fix bug where defend-points allowed defending team to skip defending points.")),
            react.createElement("p", null, "6/13/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "(#133) Improve trick list to show landlord, better coloring of team and winning trick.")),
            react.createElement("p", null, "6/12/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "(#131) Add option to disallow using highest non-trump card to select friend.")),
            react.createElement("p", null, "6/7/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "(#127) Simplify friend selection description.")),
            react.createElement("p", null, "6/6/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "(#125) Highlight all members of the landlord's team in the trick view.")),
            react.createElement("p", null, "6/5/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Fix a bug (#35) so as to disallow picking trump cards as friend.")),
            react.createElement("p", null, "5/25/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Fix bug in longest-tuple-protected mode where tractors of longer tuples would erroneously get drawn out."),
                react.createElement("li", null, "Add support for throw evaluation based on the highest card in the throw.")),
            react.createElement("p", null, "5/24/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Add game result statistics tracking.")),
            react.createElement("p", null, "5/13/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "Add an option to protect triples from being drawn out by pairs"),
                react.createElement("li", null, "Fill in the suit character in the trump UI")),
            react.createElement("p", null, "5/8/2020:"),
            react.createElement("ul", null,
                react.createElement("li", null, "When leader is set to winner-of-bid, players bid their own levels rather than a random selected one."),
                react.createElement("li", null, "Card labels are not visible above the settings pane."),
                react.createElement("li", null, "Cards can be revealed from the bottom when the deck is fully drawn to determine trump.")),
            react.createElement("hr", null),
            react.createElement("p", null, "Changes prior to 5/8/2020 not listed"))));
};
var Credits = function () { return (react.createElement("div", { className: "credits" },
    react.createElement("p", null,
        "This is a vibecoded clone of",
        " ",
        react.createElement("a", { href: "https://robertying.com/shengji/", target: "_blank", rel: "noreferrer" }, "Robert Ying's shengji"),
        ". All of the real work is Robert Ying (",
        react.createElement("a", { href: "mailto:me@robertying.com" }, "me@robertying.com"),
        "), Abra Shen and other",
        " ",
        react.createElement("a", { href: "https://github.com/rbtying/shengji/graphs/contributors", target: "_blank", rel: "noreferrer" }, "friends"),
        "; the original is on",
        " ",
        react.createElement("a", { href: "https://github.com/rbtying/shengji", target: "_blank", rel: "noreferrer" }, "GitHub"),
        "."),
    react.createElement("p", { className: "donate" },
        "If you enjoy this, please donate to Robert Ying: Venmo @Robert-Ying, or via",
        " ",
        react.createElement("a", { href: "https://donate.stripe.com/aEU8x982f3oj4Ja7ss", target: "_blank", rel: "noreferrer" }, "other payment methods"),
        ".",
        react.createElement("span", { style: { float: "right" } },
            react.createElement(ChangeLog, null))))); };
/* harmony default export */ const src_Credits = (Credits);

;// ./src/Beeper.tsx



var defaultBeeper = function () { return src_beep(3, 440, 200); };
var Beeper = function (_a) {
    var _b = _a.beeper, beeper = _b === void 0 ? defaultBeeper : _b, _c = _a.interval, interval = _c === void 0 ? 5000 : _c;
    var _d = react.useContext(TimerProvider/* TimerContext */.P), setInterval = _d.setInterval, clearInterval = _d.clearInterval;
    react.useEffect(function () {
        beeper();
        var timer = setInterval(beeper, interval);
        return function () { return clearInterval(timer); };
    }, []);
    return null;
};
/* harmony default export */ const src_Beeper = (Beeper);

;// ./src/Trick.tsx







var TrickE = function (props) {
    var _a;
    var phone = usePhone();
    var namesById = array.mapObject(props.players, function (p) { return [
        String(p.id),
        p.name,
    ]; });
    var blankCards = props.trick.played_cards.length > 0
        ? Array(props.trick.played_cards[0].cards.length).fill("🂠")
        : ["🂠"];
    var betterPlayer = props.trick.played_cards.length > 0
        ? props.trick.played_cards[0].better_player
        : null;
    var playedByID = {};
    var cardsFromMappingByID = {};
    var playOrder = [];
    props.trick.played_cards.forEach(function (played, idx) {
        playOrder.push(played.id);
        playedByID[played.id] = played;
        var m = props.trick.played_card_mappings
            ? props.trick.played_card_mappings[idx]
            : undefined;
        if (m !== undefined && m !== null && m.length > 0) {
            // We should coalesce blocks of `Repeated` of count 1 together, since
            // that displays more nicely.
            var mapping_1 = [];
            var singles_1 = [];
            m.forEach(function (mm) {
                if ("Repeated" in mm && mm.Repeated.count === 1) {
                    singles_1.push(mm.Repeated.card.card);
                }
                else if ("Repeated" in mm) {
                    mapping_1.push(array.range(mm.Repeated.count, function (_) { return mm.Repeated.card.card; }));
                }
                else if ("Tractor" in mm) {
                    mapping_1.push(mm.Tractor.members.flatMap(function (mmm) {
                        return array.range(mm.Tractor.count, function (_) { return mmm.card; });
                    }));
                }
            });
            mapping_1.push(singles_1);
            cardsFromMappingByID[played.id] = mapping_1;
        }
    });
    if (props.showTrickInPlayerOrder) {
        playOrder = props.players.map(function (p) { return p.id; });
    }
    else {
        props.trick.player_queue.forEach(function (id) { return playOrder.push(id); });
    }
    var isRainbow = ((_a = props.trick.trick_format) === null || _a === void 0 ? void 0 : _a.is_rainbow) === true;
    return (react.createElement("div", { className: "trick" },
        isRainbow && (react.createElement("div", { style: { fontWeight: "bold", marginBottom: "4px" } }, "\uD83C\uDF08 Rainbow trick \u2014 play same rank across \u22654 suits to counter")),
        playOrder.map(function (id) {
            var _a, _b, _c, _d, _e, _f;
            var winning = props.trick.current_winner === id;
            var better = betterPlayer === id;
            var cards = id in playedByID ? playedByID[id].cards : blankCards;
            var suffix = winning ? (react.createElement(react.Fragment, null,
                " ",
                react.createElement(react_tooltip_min/* Tooltip */.m_, { id: "winningTip", place: "bottom" }),
                react.createElement("span", { "data-tooltip-id": "winningTip", "data-tooltip-content": "Current winner of trick" },
                    "(",
                    react.createElement("code", null, "!"),
                    ")"))) : better ? (react.createElement(react.Fragment, null,
                " ",
                react.createElement(react_tooltip_min/* Tooltip */.m_, { id: "betterTip", place: "bottom" }),
                react.createElement("span", { "data-tooltip-id": "betterTip", "data-tooltip-content": "First player who can prevent the attempted throw" },
                    "(",
                    react.createElement("code", null, "-"),
                    ")"))) : (react.createElement(react.Fragment, null));
            if (phone) {
                var played = playedByID[id];
                var lead_1 = ((_a = props.trick.played_cards[0]) === null || _a === void 0 ? void 0 : _a.id) === id;
                var groups = ((_b = cardsFromMappingByID[id]) !== null && _b !== void 0 ? _b : (played ? [played.cards] : [])).filter(function (g) { return g.length > 0; });
                return (react.createElement("div", { key: id, className: classnames_default()("phone-play", {
                        winning: winning,
                        landlord: id === props.landlord || ((_c = props.landlords_team) === null || _c === void 0 ? void 0 : _c.includes(id)),
                    }) },
                    react.createElement("div", { className: classnames_default()("phone-play-name", {
                            next: props.next !== undefined &&
                                props.next !== null &&
                                props.next === id,
                        }) },
                        namesById[id],
                        id === props.landlord ? " " + props.landlord_suffix : "",
                        better ? " (-)" : ""),
                    react.createElement("div", { className: "phone-play-cards" },
                        groups.map(function (g, gidx) { return (react.createElement(react.Fragment, { key: gidx },
                            gidx > 0 ? (react.createElement("span", { className: "phone-plus" }, lead_1 ? "+" : "")) : null,
                            g.map(function (card, idx) { return (react.createElement(src_PhoneCard, { card: card, key: idx })); }))); }),
                        ((_d = played === null || played === void 0 ? void 0 : played.bad_throw_cards) !== null && _d !== void 0 ? _d : []).length > 0 ? (react.createElement("span", { className: "phone-bad-throw" }, played.bad_throw_cards.map(function (card, idx) { return (react.createElement(src_PhoneCard, { card: card, key: idx })); }))) : null)));
            }
            var className = classnames_default()(winning
                ? "winning"
                : props.trick.player_queue[0] === id
                    ? "notify"
                    : "", {
                landlord: id === props.landlord || ((_e = props.landlords_team) === null || _e === void 0 ? void 0 : _e.includes(id)),
            });
            return (react.createElement(src_LabeledPlay, { key: id, id: id, label: react.createElement(react.Fragment, null,
                    namesById[id] +
                        (id === props.landlord ? " " + props.landlord_suffix : ""),
                    suffix), className: className, groupedCards: cardsFromMappingByID[id], cards: cards, trump: props.trick.trump, next: props.next, moreCards: (_f = playedByID[id]) === null || _f === void 0 ? void 0 : _f.bad_throw_cards }));
        })));
};
/* harmony default export */ const Trick = (TrickE);

;// ./src/AutoPlayButton.tsx



/// Past this many cards the phone button only says how many.
var MAX_LISTED = 7;
/// The cards a phone "Play" button is about to play.
var PlayedCards = function (props) { return (react.createElement(react.Fragment, null, props.cards.length > MAX_LISTED
    ? "".concat(props.cards.length, " cards")
    : props.cards.map(function (c, i) { return react.createElement(src_InlineCard, { card: c, key: i }); }))); };
var AutoPlayButton = function (props) {
    var onSubmit = props.onSubmit, canSubmit = props.canSubmit, isCurrentPlayerTurn = props.isCurrentPlayerTurn, playDescription = props.playDescription, currentWinner = props.currentWinner, unsetAutoPlayWhenWinnerChanges = props.unsetAutoPlayWhenWinnerChanges;
    var _a = react.useState(null), autoplay = _a[0], setAutoplay = _a[1];
    react.useEffect(function () {
        if (autoplay !== null) {
            if (!canSubmit) {
                setAutoplay(null);
            }
            else if (unsetAutoPlayWhenWinnerChanges &&
                autoplay.observedWinner !== currentWinner) {
                setAutoplay(null);
            }
            else if (isCurrentPlayerTurn) {
                setAutoplay(null);
                onSubmit();
            }
        }
    }, [
        autoplay,
        canSubmit,
        currentWinner,
        isCurrentPlayerTurn,
        unsetAutoPlayWhenWinnerChanges,
    ]);
    var handleClick = function () {
        if (isCurrentPlayerTurn) {
            onSubmit();
        }
        else if (autoplay !== null) {
            setAutoplay(null);
        }
        else {
            setAutoplay({ observedWinner: currentWinner });
        }
    };
    var phone = usePhone();
    if (phone && props.cards.length > 0) {
        return (react.createElement("button", { className: "big phone-main", onClick: handleClick, disabled: !canSubmit },
            isCurrentPlayerTurn
                ? "Play "
                : autoplay !== null
                    ? "Don't autoplay "
                    : "Autoplay ",
            react.createElement(PlayedCards, { cards: props.cards })));
    }
    return (react.createElement("button", { className: "big phone-main", onClick: handleClick, disabled: !canSubmit }, isCurrentPlayerTurn
        ? "Play selected cards".concat(playDescription !== null ? " (" + playDescription + ")" : "")
        : autoplay !== null
            ? "Don't autoplay selected cards"
            : "Autoplay selected cards"));
};
/* harmony default export */ const src_AutoPlayButton = (AutoPlayButton);

;// ./src/Play.tsx
var Play_assign = (undefined && undefined.__assign) || function () {
    Play_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return Play_assign.apply(this, arguments);
};
var Play_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var Play_generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var Play_spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};



























var Play_contentStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
};
var Play = function (props) {
    var _a, _b;
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var phone = usePhone();
    var settings = react.useContext(SettingsContext);
    var watchChoice = react.useContext(WatchContext).choice;
    var browsedTrick = react.useContext(TrickBrowseContext).trick;
    var _c = react.useState([]), selected = _c[0], setSelected = _c[1];
    // Every valid grouping of the selected cards (natural ones first) and the
    // one that will be played. A lead with one natural grouping is chosen
    // automatically; the rest can be picked from the list.
    var _d = react.useState([]), grouping = _d[0], setGrouping = _d[1];
    var _e = react.useState(null), chosen = _e[0], setChosen = _e[1];
    var _f = react.useState(false), showMoreGroupings = _f[0], setShowMoreGroupings = _f[1];
    var engine = useEngine();
    var _g = react.useState(null), lastPrefillTrump = _g[0], setLastPrefillTrump = _g[1];
    // Helper function to update selection and grouping
    var updateSelectionAndGrouping = function (newSelected, trump, tractorRequirements) { return Play_awaiter(void 0, void 0, void 0, function () {
        var plays, natural, error_1;
        return Play_generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    setSelected(newSelected);
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, engine.findViablePlays(trump, tractorRequirements, newSelected, true)];
                case 2:
                    plays = _a.sent();
                    setGrouping(plays);
                    natural = plays.filter(function (p) { return p.natural !== false; });
                    setChosen(natural.length === 1 ? natural[0] : null);
                    return [3 /*break*/, 4];
                case 3:
                    error_1 = _a.sent();
                    console.error("Error finding viable plays:", error_1);
                    setGrouping([]);
                    setChosen(null);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    var playCards = function () {
        var _a;
        // Only a lead needs its grouping chosen (it sets the trick's format).
        // When following, the format is already set and the server ignores the
        // hint, so cards that happen to group in more than one way (4 555 66 is
        // a triple, a pair and a single, or a tractor and two singles) must still
        // go out.
        var leading = playPhase.trick.played_cards.length === 0;
        if (leading && chosen === null) {
            return;
        }
        var hint = (_a = chosen !== null && chosen !== void 0 ? chosen : grouping[0]) !== null && _a !== void 0 ? _a : null;
        send(hint !== null
            ? { Action: { PlayCardsWithHint: [selected, hint.grouping] } }
            : { Action: { PlayCards: selected } });
        setSelected([]);
        setGrouping([]);
        setChosen(null);
        setShowMoreGroupings(false);
    };
    /// The cards of one unit of a grouping, for display.
    var unitCards = function (u) {
        return "Repeated" in u
            ? Array(u.Repeated.count).fill(u.Repeated.card.card)
            : u.Tractor.members.flatMap(function (m) {
                return Array(u.Tractor.count).fill(m.card);
            });
    };
    /// "AA + K (a pair and a single)".
    var describeGrouping = function (g) { return (react.createElement(react.Fragment, null,
        g.grouping.map(function (u, ui) { return (react.createElement(react.Fragment, { key: ui },
            ui > 0 ? " + " : null,
            unitCards(u).map(function (card, ci) { return (react.createElement(src_InlineCard, { card: card, key: ci })); }))); }),
        " ",
        react.createElement("span", { className: "auth-hint" },
            "(",
            g.description,
            ")"))); };
    var sendEvent = function (event) { return function () { return send(event); }; };
    var takeBackCards = sendEvent({ Action: "TakeBackCards" });
    var endTrick = sendEvent({ Action: "EndTrick" });
    var startNewGame = sendEvent({ Action: "StartNewGame" });
    var playPhase = props.playPhase;
    // TODO: instead of telling who the player is by checking the name, pass in
    // the Player object
    var isSpectator = true;
    var currentPlayer = playPhase.propagated.players.find(function (p) { return p.name === props.name; });
    if (currentPlayer === undefined) {
        currentPlayer = playPhase.propagated.observers.find(function (p) { return p.name === props.name; });
    }
    else {
        isSpectator = false;
    }
    if (currentPlayer === undefined) {
        currentPlayer = {
            id: -1,
            name: props.name,
            level: "",
            metalevel: 0,
        };
    }
    // Prefill caches when trump or game parameters change
    react.useEffect(function () {
        var trumpKey = JSON.stringify(playPhase.trump);
        // Only prefill if trump has changed
        if (trumpKey !== lastPrefillTrump) {
            // Trump changed, prefill caches
            setLastPrefillTrump(trumpKey);
            // Prefill card info cache for all cards with the new trump
            (0,cachePrefill/* prefillCardInfoCache */.j9)(engine, playPhase.trump).catch(function (error) {
                console.error("Failed to prefill card info cache:", error);
            });
            // Prefill explainScoring cache
            if (playPhase.propagated.game_scoring_parameters && playPhase.decks) {
                (0,cachePrefill/* prefillExplainScoringCache */.bM)(engine, playPhase.propagated.game_scoring_parameters, playPhase.decks).catch(function (error) {
                    console.error("Failed to prefill explainScoring cache:", error);
                });
            }
        }
    }, [
        playPhase.trump,
        playPhase.propagated.game_scoring_parameters,
        playPhase.decks,
        engine,
        lastPrefillTrump,
    ]);
    react.useEffect(function () {
        // When the hands change, our `selected` cards may become invalid, since we
        // could have raced and selected cards that we just played.
        //
        // In that case, let's fix the selected cards.
        var hand = currentPlayer.id in playPhase.hands.hands
            ? Play_assign({}, playPhase.hands.hands[currentPlayer.id]) : {};
        selected.forEach(function (card) {
            if (card in hand) {
                hand[card] = hand[card] - 1;
            }
            else {
                hand[card] = -1;
            }
        });
        var toRemove = Object.entries(hand)
            .filter(function (x) { return x[1] < 0; })
            .map(function (x) { return x[0]; });
        var newSelected = array.minus(selected, toRemove);
        if (toRemove.length > 0) {
            updateSelectionAndGrouping(newSelected, playPhase.trump, playPhase.propagated.tractor_requirements);
        }
    }, [playPhase.hands.hands, currentPlayer.id, selected]);
    var nextPlayer = playPhase.trick.player_queue[0];
    var lastPlay = playPhase.trick.played_cards[playPhase.trick.played_cards.length - 1];
    var naturalGroupings = grouping.filter(function (g) { return g.natural !== false; });
    var otherGroupings = grouping.filter(function (g) { return g.natural === false; });
    var _h = react.useState(false), canPlay = _h[0], setCanPlay = _h[1];
    react.useEffect(function () {
        if (!isSpectator && selected.length > 0) {
            engine
                .canPlayCards({
                trick: playPhase.trick,
                id: currentPlayer.id,
                hands: playPhase.hands,
                cards: selected,
                trick_draw_policy: playPhase.propagated.trick_draw_policy,
            })
                .then(function (playable) {
                // In order to play the first trick, the grouping must be disambiguated!
                if (lastPlay === undefined) {
                    playable = playable && chosen !== null;
                }
                playable = playable && !playPhase.game_ended_early;
                setCanPlay(playable);
            })
                .catch(function (error) {
                console.error("Error checking if cards can be played:", error);
                setCanPlay(false);
            });
        }
        else {
            setCanPlay(false);
        }
    }, [
        playPhase.trick,
        currentPlayer.id,
        playPhase.hands,
        selected,
        playPhase.propagated.trick_draw_policy,
        isSpectator,
        lastPlay,
        playPhase.game_ended_early,
        grouping,
        chosen,
        engine,
    ]);
    var isCurrentPlayerTurn = currentPlayer.id === nextPlayer;
    var canTakeBack = lastPlay !== undefined &&
        currentPlayer.id === lastPlay.id &&
        !playPhase.game_ended_early;
    var shouldBeBeeping = props.beepOnTurn && isCurrentPlayerTurn && !playPhase.game_ended_early;
    var remainingCardsInHands = array.sum(Object.values(playPhase.hands.hands).map(function (playerHand) {
        return array.sum(Object.values(playerHand));
    }));
    var noCardsLeft = remainingCardsInHands === 0 && playPhase.trick.played_cards.length === 0;
    var canFinish = noCardsLeft || playPhase.game_ended_early;
    var landlordSuffix = playPhase.propagated.landlord_emoji !== undefined &&
        playPhase.propagated.landlord_emoji !== null &&
        playPhase.propagated.landlord_emoji !== ""
        ? playPhase.propagated.landlord_emoji
        : "(当庄)";
    var landlordTeamSize = playPhase.landlords_team.length;
    var configFriendTeamSize = 0;
    var smallerTeamSize = false;
    if (playPhase.game_mode !== "Tractor") {
        configFriendTeamSize =
            playPhase.game_mode.FindingFriends.num_friends != null
                ? playPhase.game_mode.FindingFriends.num_friends + 1
                : playPhase.propagated.players.length / 2;
        smallerTeamSize = landlordTeamSize < configFriendTeamSize;
    }
    // For now, return unsorted cards since sortAndGroupCards needs to be async
    // This function is used in rendering and needs refactoring to handle async
    var getCardsFromHand = function (pid) {
        var cardsInHand = pid in playPhase.hands.hands
            ? Object.entries(playPhase.hands.hands[pid]).flatMap(function (_a) {
                var c = _a[0], ct = _a[1];
                return Array(ct).fill(c);
            })
            : [];
        // TODO: Make this async or cache the sorted results
        // For now, return all cards in a single group
        return cardsInHand.length > 0
            ? [
                {
                    suit: null, // Will be replaced when async is properly handled
                    cards: cardsInHand,
                },
            ]
            : [];
    };
    var board = showsBoard(props.part);
    var seat = showsSeat(props.part);
    var footer = showsFooter(props.part);
    var boardNotes = (react.createElement(react.Fragment, null,
        react.createElement(src_Friends, { gameMode: playPhase.game_mode, showPlayed: true }),
        playPhase.removed_cards.length > 0 ? (react.createElement("p", null,
            "Note:",
            " ",
            playPhase.removed_cards.map(function (c) { return (react.createElement(src_InlineCard, { key: c, card: c })); }),
            " ",
            "have been removed from the deck")) : null));
    var pointsBarUI = (react.createElement(ProgressBarDisplay, { points: playPhase.points, penalties: playPhase.penalties, decks: playPhase.decks, trump: playPhase.trump, players: playPhase.propagated.players, landlordTeam: playPhase.landlords_team, landlord: playPhase.landlord, hideLandlordPoints: playPhase.propagated.hide_landlord_points, gameScoringParameters: playPhase.propagated.game_scoring_parameters, smallerTeamSize: smallerTeamSize }));
    var trickUI = (react.createElement(Trick, { trick: browsedTrick !== null && browsedTrick !== void 0 ? browsedTrick : playPhase.trick, players: playPhase.propagated.players, landlord: playPhase.landlord, landlord_suffix: landlordSuffix, landlords_team: playPhase.landlords_team, next: browsedTrick !== null ? null : nextPlayer, name: props.name, showTrickInPlayerOrder: props.showTrickInPlayerOrder }));
    var endedNote = (react.createElement("p", { className: "game-ended-early" }, "The remaining cards can't change the result, so this round is over"));
    var remainingUI = (react.createElement("div", null,
        react.createElement("p", null, "Cards remaining (that were not played):"),
        playPhase.propagated.players.map(function (p) { return (react.createElement(src_LabeledPlay, { key: p.id, trump: playPhase.trump, label: p.name, cards: getCardsFromHand(p.id).flatMap(function (g) { return g.cards; }) })); })));
    var autoPlayUI = (react.createElement(src_AutoPlayButton, { cards: selected, onSubmit: playCards, playDescription: chosen !== null && lastPlay === undefined ? chosen.description : null, canSubmit: canPlay, currentWinner: playPhase.trick.current_winner, unsetAutoPlayWhenWinnerChanges: props.unsetAutoPlayWhenWinnerChanges, isCurrentPlayerTurn: isCurrentPlayerTurn }));
    var helperUI = (react.createElement(react.Fragment, null, !isSpectator &&
        playPhase.trick.player_queue.includes(currentPlayer.id) ? (react.createElement(TrickFormatHelper, { format: (_a = playPhase.trick.trick_format) !== null && _a !== void 0 ? _a : null, trick: playPhase.trick, bombPolicy: (_b = playPhase.propagated.bomb_policy) !== null && _b !== void 0 ? _b : "NoBombs", hands: playPhase.hands, playerId: currentPlayer.id, trickDrawPolicy: playPhase.propagated.trick_draw_policy, setSelected: function (newSelected) {
            updateSelectionAndGrouping(newSelected, playPhase.trump, playPhase.propagated.tractor_requirements);
        } })) : null));
    var groupingsUI = (react.createElement(react.Fragment, null, lastPlay === undefined && isCurrentPlayerTurn && grouping.length > 1 && (react.createElement("div", { className: "groupings" },
        naturalGroupings.length > 1 && chosen === null && (react.createElement(react.Fragment, null,
            react.createElement("p", null, "Select interpretation:"),
            naturalGroupings.map(function (g, gidx) { return (react.createElement("button", { key: gidx, onClick: function (evt) {
                    evt.preventDefault();
                    setChosen(g);
                }, className: "big" }, describeGrouping(g))); }))),
        otherGroupings.length > 0 && (react.createElement("p", null,
            react.createElement("a", { href: window.location.href, onClick: function (evt) {
                    evt.preventDefault();
                    setShowMoreGroupings(!showMoreGroupings);
                } }, showMoreGroupings
                ? "Hide other groupings"
                : "Other ways to throw"))),
        showMoreGroupings && (react.createElement("div", { className: "other-groupings" }, Play_spreadArray(Play_spreadArray([], naturalGroupings, true), otherGroupings, true).map(function (g, gidx) { return (react.createElement("button", { key: gidx, onClick: function (evt) {
                evt.preventDefault();
                setChosen(g);
            }, className: classnames_default()("normal", {
                "grouping-chosen": chosen === g,
            }) }, describeGrouping(g))); }))),
        chosen !== null && chosen.natural === false && (react.createElement("p", null,
            "Playing as ",
            describeGrouping(chosen)))))));
    var handUI = (react.createElement(src_Cards, { hands: playPhase.hands, playerId: currentPlayer.id, trump: playPhase.trump, selectedCards: selected, onSelect: function (newSelected) {
            updateSelectionAndGrouping(newSelected, playPhase.trump, playPhase.propagated.tractor_requirements);
        }, notifyEmpty: isCurrentPlayerTurn }));
    var footerUI = (react.createElement(react.Fragment, null,
        !(isSpectator && watchChoice.hideCounter) && (react.createElement(src_Autocounter, { groups: playPhase.unseen })),
        playPhase.last_trick !== undefined &&
            playPhase.last_trick !== null &&
            props.showLastTrick ? (react.createElement("div", null,
            react.createElement("p", null, "Previous trick"),
            react.createElement(Trick, { trick: playPhase.last_trick, players: playPhase.propagated.players, landlord: playPhase.landlord, landlord_suffix: landlordSuffix, landlords_team: playPhase.landlords_team, name: props.name, showTrickInPlayerOrder: props.showTrickInPlayerOrder }))) : null,
        playPhase.propagated.game_scoring_parameters ? (react.createElement(src_Points, { points: playPhase.points, penalties: playPhase.penalties, decks: playPhase.decks || [], players: playPhase.propagated.players, landlordTeam: playPhase.landlords_team, landlord: playPhase.landlord, trump: playPhase.trump, hideLandlordPoints: playPhase.propagated.hide_landlord_points || false, gameScoringParameters: playPhase.propagated.game_scoring_parameters, smallerTeamSize: smallerTeamSize })) : null,
        react.createElement(src_LabeledPlay, { trump: playPhase.trump, className: "kitty", cards: playPhase.kitty, label: "\u5E95\u724C" })));
    if (phone) {
        var finishTrick = playPhase.trick.player_queue.length === 0 && !playPhase.game_ended_early;
        return (react.createElement(src_PhoneFrame, { title: "Trick", more: footerUI, actions: isSpectator ? undefined : (react.createElement(react.Fragment, null,
                groupingsUI,
                canFinish ? (react.createElement("button", { className: "big phone-main", onClick: startNewGame }, "Finish game")) : finishTrick ? (react.createElement("button", { className: "big phone-main", onClick: endTrick }, "Finish trick")) : (react.createElement(react.Fragment, null,
                    autoPlayUI,
                    helperUI)),
                canTakeBack &&
                    playPhase.propagated.play_takeback_policy ===
                        "AllowPlayTakeback" ? (react.createElement("button", { className: "big", onClick: takeBackCards }, "Take back last play")) : null)), hand: isSpectator || canFinish ? undefined : handUI },
            shouldBeBeeping ? react.createElement(src_Beeper, null) : null,
            boardNotes,
            settings.showPointsAboveGame && (react.createElement("div", { className: "phone-points-bar" }, pointsBarUI)),
            trickUI,
            playPhase.game_ended_early && endedNote,
            canFinish && !noCardsLeft && remainingUI));
    }
    return (react.createElement("div", null,
        shouldBeBeeping && seat ? react.createElement(src_Beeper, null) : null,
        board && (react.createElement(react.Fragment, null,
            react.createElement(src_Header, { gameMode: playPhase.propagated.game_mode, chatLink: playPhase.propagated.chat_link }),
            react.createElement(src_Players, { players: playPhase.propagated.players, observers: playPhase.propagated.observers, landlord: playPhase.landlord, landlords_team: playPhase.landlords_team, name: props.name, next: nextPlayer }),
            react.createElement(Trump, { trump: playPhase.trump }),
            boardNotes,
            settings.showPointsAboveGame && pointsBarUI,
            react.createElement("div", { className: classnames_default()({ "trick-browsing": browsedTrick !== null }) }, trickUI))),
        seat && (react.createElement(react.Fragment, null,
            autoPlayUI,
            playPhase.propagated.play_takeback_policy ===
                "AllowPlayTakeback" && (react.createElement("button", { className: "big", onClick: takeBackCards, disabled: !canTakeBack }, "Take back last play")),
            react.createElement("button", { className: "big", onClick: endTrick, disabled: playPhase.trick.player_queue.length > 0 ||
                    playPhase.game_ended_early }, "Finish trick"))),
        board && playPhase.game_ended_early && endedNote,
        seat && (react.createElement(react.Fragment, null,
            canFinish && (react.createElement("button", { className: "big", onClick: startNewGame }, "Finish game")),
            react.createElement(src_BeepButton, null))),
        footer && canFinish && !noCardsLeft && remainingUI,
        seat && !canFinish && (react.createElement(react.Fragment, null,
            helperUI,
            groupingsUI,
            handUI)),
        footer && footerUI));
};
var HelperContents = function (props) {
    var engine = useEngine();
    var _a = react.useState([]), decomp = _a[0], setDecomp = _a[1];
    var _b = react.useState(true), loading = _b[0], setLoading = _b[1];
    react.useEffect(function () {
        var cancelled = false;
        setLoading(true);
        engine
            .decomposeTrickFormat({
            trick_format: props.format,
            hands: props.hands,
            player_id: props.playerId,
            trick_draw_policy: props.trickDrawPolicy,
        })
            .then(function (result) {
            if (!cancelled) {
                setDecomp(result);
                setLoading(false);
            }
        })
            .catch(function (error) {
            console.error("Error decomposing trick format:", error);
            if (!cancelled) {
                setDecomp([]);
                setLoading(false);
            }
        });
        return function () {
            cancelled = true;
        };
    }, [
        props.format,
        props.hands,
        props.playerId,
        props.trickDrawPolicy,
        engine,
    ]);
    if (loading) {
        return react.createElement("div", null, "Loading...");
    }
    if (props.format.is_rainbow) {
        var rainbows = decomp.filter(function (d) { return d.playable.length > 0; });
        return (react.createElement(react.Fragment, null,
            react.createElement("p", null,
                react.createElement("strong", null, "\uD83C\uDF08 Rainbow trick!"),
                " The leader played cards all of the same rank spanning at least 4 suits."),
            react.createElement("p", null,
                "If you have a ",
                react.createElement("em", null, "rainbow"),
                " \u2014 the same number of cards as the trick, all of the same rank \u2014 you ",
                react.createElement("strong", null, "must"),
                " play one."),
            react.createElement("p", null, "The highest-rank rainbow wins. If no follower plays a rainbow, the leader wins."),
            rainbows.length > 0 ? (react.createElement(react.Fragment, null,
                react.createElement("p", null, "You can play:"),
                react.createElement("ul", null, rainbows.map(function (r, idx) { return (react.createElement("li", { key: idx },
                    react.createElement("span", { style: { cursor: "pointer" }, onClick: function () { return props.setSelected(r.playable); } }, r.playable.map(function (c, cidx) { return (react.createElement(src_InlineCard, { key: cidx, card: c })); })))); })))) : (react.createElement("p", null, "You have no rainbow \u2014 you may play any cards."))));
    }
    if (decomp.length === 0) {
        return react.createElement("div", null, "Unable to analyze format");
    }
    var trickSuit = props.format.suit;
    var bestMatch = decomp.findIndex(function (d) { return d.playable.length > 0; });
    var modalContents = (react.createElement(react.Fragment, null,
        react.createElement("p", null,
            "In order to win, you have to play ",
            decomp[0].description,
            " in ",
            trickSuit),
        decomp[0].playable.length > 0 && (react.createElement("p", null,
            "It looks like you are able to match this format, e.g. with",
            " ",
            react.createElement("span", { style: { cursor: "pointer" }, onClick: function () { return props.setSelected(decomp[0].playable); } }, decomp[0].playable.map(function (c, cidx) { return (react.createElement(src_InlineCard, { key: cidx, card: c })); })))),
        decomp.length > 1 && props.trickDrawPolicy !== "NoFormatBasedDraw" && (react.createElement(react.Fragment, null,
            react.createElement("p", null,
                "If you can't play that, but you ",
                react.createElement("em", null, "can"),
                " play one of the following, you have to play it"),
            react.createElement("ol", null, decomp.slice(1).map(function (d, idx) { return (react.createElement("li", { key: idx, style: {
                    fontWeight: idx === bestMatch - 1 ? "bold" : "normal",
                } },
                d.description,
                " in ",
                trickSuit,
                idx === bestMatch - 1 && (react.createElement(react.Fragment, null,
                    " ",
                    react.createElement("span", { style: { cursor: "pointer" }, onClick: function () { return props.setSelected(d.playable); } },
                        "(for example:",
                        " ",
                        d.playable.map(function (c, cidx) { return (react.createElement(src_InlineCard, { key: cidx, card: c })); }),
                        ")"))))); })))),
        react.createElement("p", { style: {
                fontWeight: bestMatch < 0 ? "bold" : "normal",
            } },
            "Otherwise, you have to play as many ",
            trickSuit,
            " as you can. The remaining cards can be anything."),
        trickSuit !== "Trump" && (react.createElement("p", null,
            "If you have no cards in ",
            trickSuit,
            ", you can play",
            " ",
            decomp[0].description,
            " in Trump to potentially win the trick."))));
    return modalContents;
};
var TrickFormatHelper = function (props) {
    var engine = useEngine();
    var _a = react.useState(false), modalOpen = _a[0], setModalOpen = _a[1];
    var _b = react.useState(""), message = _b[0], setMessage = _b[1];
    var _c = react.useState(false), isLoading = _c[0], setIsLoading = _c[1];
    react.useEffect(function () {
        setMessage("");
    }, [props.hands]);
    var format = props.format;
    return (react.createElement(react.Fragment, null,
        format !== null && (react.createElement(react.Fragment, null,
            react.createElement(react_tooltip_min/* Tooltip */.m_, { id: "helpTip", place: "top" }),
            react.createElement("button", { "data-tooltip-id": "helpTip", "data-tooltip-content": "Get help on what you can play", className: "big", onClick: function (evt) {
                    evt.preventDefault();
                    setModalOpen(true);
                } }, "?"))),
        react.createElement(react_tooltip_min/* Tooltip */.m_, { id: "suggestTip", place: "top" }),
        react.createElement("button", { "data-tooltip-id": "suggestTip", "data-tooltip-content": "Suggest a play", className: "big", disabled: isLoading, onClick: function (evt) { return Play_awaiter(void 0, void 0, void 0, function () {
                var cards, error_2;
                return Play_generator(this, function (_a) {
                    switch (_a.label) {
                        case 0:
                            evt.preventDefault();
                            setIsLoading(true);
                            _a.label = 1;
                        case 1:
                            _a.trys.push([1, 3, 4, 5]);
                            return [4 /*yield*/, engine.suggestPlay({
                                    trick: props.trick,
                                    hands: props.hands,
                                    player_id: props.playerId,
                                    trick_draw_policy: props.trickDrawPolicy,
                                    bomb_policy: props.bombPolicy,
                                    suit_choice: Math.floor(Math.random() * 1000),
                                })];
                        case 2:
                            cards = (_a.sent()).cards;
                            if (cards !== null && cards !== undefined && cards.length > 0) {
                                props.setSelected(cards);
                                setMessage("success");
                                setTimeout(function () { return setMessage(""); }, 500);
                            }
                            else {
                                setMessage("cannot suggest a play");
                                setTimeout(function () { return setMessage(""); }, 2000);
                            }
                            return [3 /*break*/, 5];
                        case 3:
                            error_2 = _a.sent();
                            console.error("Error getting play suggestion:", error_2);
                            setMessage("error suggesting play");
                            setTimeout(function () { return setMessage(""); }, 2000);
                            return [3 /*break*/, 5];
                        case 4:
                            setIsLoading(false);
                            return [7 /*endfinally*/];
                        case 5: return [2 /*return*/];
                    }
                });
            }); } }, isLoading ? "..." : "✨"),
        react.createElement("span", { style: { color: "red" }, onClick: function () { return setMessage(""); } }, message),
        react.createElement((lib_default()), { isOpen: modalOpen, onRequestClose: function () { return setModalOpen(false); }, shouldCloseOnOverlayClick: true, shouldCloseOnEsc: true, style: { content: Play_contentStyle } }, modalOpen && format !== null && (react.createElement(HelperContents, { format: format, hands: props.hands, playerId: props.playerId, trickDrawPolicy: props.trickDrawPolicy, setSelected: function (sel) {
                props.setSelected(sel);
                setModalOpen(false);
            } })))));
};
/* harmony default export */ const src_Play = (Play);

;// ./src/DebugInfo.tsx


var DebugInfo = function (_props) {
    var appState = react.useContext(AppStateContext);
    return (react.createElement("pre", null, JSON.stringify({
        gameState: appState.state.gameState,
        settings: appState.state.settings,
        roomName: appState.state.roomName,
    }, null, 2)));
};
/* harmony default export */ const src_DebugInfo = (DebugInfo);

;// ./src/TitleHandler.tsx


var DEFAULT_TITLE = "Play 升级 / Tractor / 找朋友 / Finding Friends online!";
var TitleHandler = function (props) {
    var settings = react.useContext(SettingsContext);
    react.useEffect(function () {
        if (props.playerName !== undefined &&
            props.playerName !== null &&
            settings.showPlayerName) {
            document.title = "".concat(props.playerName, " | ").concat(DEFAULT_TITLE);
        }
        else {
            document.title = DEFAULT_TITLE;
        }
    }, [props.playerName, settings.showPlayerName]);
    return react.createElement(react.Fragment, null);
};
/* harmony default export */ const src_TitleHandler = (TitleHandler);

;// ./src/MatchSummaryModal.tsx





var MatchSummaryModal_contentStyle = {
    position: "absolute",
    top: "50%",
    left: "50%",
    maxWidth: "560px",
    transform: "translate(-50%, -50%)",
};
/// Shown when a `MatchFinished` broadcast arrives: the final standings, plus
/// the rating changes once the `MatchRated` message follows (it only does
/// for a match that was actually rated). Dismissing it clears both.
var MatchSummaryModal = function () {
    var _a = react.useContext(AppStateContext), state = _a.state, updateState = _a.updateState;
    var finished = state.lastMatchFinished;
    var rated = state.lastMatchRated;
    if (finished === null) {
        return null;
    }
    var close = function () {
        return updateState({ lastMatchFinished: null, lastMatchRated: null });
    };
    return (react.createElement((lib_default()), { isOpen: true, onRequestClose: close, shouldCloseOnOverlayClick: true, shouldCloseOnEsc: true, style: { content: MatchSummaryModal_contentStyle } },
        react.createElement("h2", null, "Match over"),
        finished.ddz !== undefined ? (react.createElement(react.Fragment, null,
            react.createElement("p", null,
                finished.ddz.rounds,
                " rounds."),
            react.createElement("ul", { className: "match-standings" }, finished.ddz.standings.map(function (s) { return (react.createElement("li", { key: s.player, className: classnames_default()({ winner: s.place === 1 }) },
                s.place,
                ". ",
                react.createElement("strong", null, s.name),
                " ",
                (0,api/* formatDelta */.CW)(s.points))); })))) : (react.createElement(react.Fragment, null,
            react.createElement("p", null,
                "First to rank ",
                finished.firstToRank,
                "."),
            react.createElement("ul", { className: "match-standings" }, finished.standings.map(function (s) { return (react.createElement("li", { key: s.player, className: classnames_default()({ winner: s.winner }), title: s.winner ? "Reached the target rank" : undefined },
                s.winner ? "🏆 " : "",
                react.createElement("strong", null, s.name),
                " \u2014 rank ",
                s.rank,
                " (",
                s.levels,
                " ",
                s.levels === 1 ? "level" : "levels",
                ")")); })))),
        rated !== null ? (react.createElement(react.Fragment, null,
            react.createElement("h3", null,
                "Rating changes (",
                (0,api/* ladderName */.UC)(rated.mode),
                ")"),
            react.createElement("ul", { className: "match-rating-changes" }, rated.changes.map(function (c) { return (react.createElement("li", { key: c.username },
                react.createElement("strong", null, c.username),
                " ",
                c.before,
                " \u2192 ",
                c.after,
                " ",
                react.createElement("span", { className: classnames_default()("ratings-update-delta", {
                        up: c.delta > 0,
                        down: c.delta < 0,
                    }) },
                    "(",
                    (0,api/* formatDelta */.CW)(c.delta),
                    ")"))); })))) : (react.createElement("p", { className: "auth-hint" }, "Ratings only update at the end of a rated match; if this one was rated, the changes will appear here in a moment.")),
        react.createElement("button", { className: "normal", onClick: close }, "Close"),
        " ",
        react.createElement("button", { className: "normal", onClick: leaveRoom, title: "Leave this room and go back to the lobby" }, "Back to lobby")));
};
/* harmony default export */ const src_MatchSummaryModal = (MatchSummaryModal);

;// ./src/ddz/DdzLobby.tsx
var DdzLobby_assign = (undefined && undefined.__assign) || function () {
    DdzLobby_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return DdzLobby_assign.apply(this, arguments);
};














var DEFAULT_DDZ_SETTINGS = {
    rounds: 6,
    bidding: "CallScore",
    doubling: true,
    multiplier_cap: null,
};
var DdzTitle = function () { return (react.createElement("h1", null,
    "\u6597\u5730\u4E3B / ",
    react.createElement("span", { className: "red" }, "Fight the Landlord"),
    "\u00A0",
    react.createElement(src_SettingsButton, null))); };
/// The lobby of a Fight the Landlord room: who is in, the match settings, start.
var DdzLobby = function (props) {
    var _a, _b, _c;
    var phone = usePhone();
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var propagated = props.state.propagated;
    var settings = (_a = propagated.ddz) !== null && _a !== void 0 ? _a : DEFAULT_DDZ_SETTINGS;
    var rated = isRated(propagated);
    var players = propagated.players;
    var me = players.find(function (p) { return p.name === props.name; });
    var votes = (_b = propagated.start_votes) !== null && _b !== void 0 ? _b : [];
    var voted = me !== undefined && votes.includes(me.id);
    var progress = "".concat(votes.length, "/").concat(players.length);
    var set = function (change) {
        return send({ Action: { SetDdzSettings: DdzLobby_assign(DdzLobby_assign({}, settings), change) } });
    };
    var playersUI = (react.createElement(react.Fragment, null,
        react.createElement(src_Players, { players: players, observers: propagated.observers, landlord: null, next: null, movable: true, name: props.name, hideRank: true })));
    var startButton = (react.createElement(react.Fragment, null,
        react.createElement("button", { className: "big", onClick: function () { return send({ Action: voted ? "UnreadyGame" : "StartGame" }); } }, voted
            ? "You're ready \u2014 click to undo (".concat(progress, ")")
            : "Start match (".concat(progress, " ready)"))));
    var kickerUI = (react.createElement(react.Fragment, null,
        react.createElement(src_Kicker, { players: players, onKick: function (playerId) { return send({ Kick: playerId }); } })));
    var mainSettingsUI = (react.createElement(react.Fragment, null,
        react.createElement("div", null,
            react.createElement("label", null,
                "Rated:",
                " ",
                react.createElement("select", { value: rated ? "yes" : "no", onChange: function (evt) {
                        return send({ Action: { SetRated: evt.target.value === "yes" } });
                    } },
                    react.createElement("option", { value: "yes" }, "Yes"),
                    react.createElement("option", { value: "no" }, "No")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Rounds:",
                " ",
                react.createElement("select", { value: settings.rounds, onChange: function (evt) { return set({ rounds: parseInt(evt.target.value, 10) }); } }, [3, 6, 9, 12].map(function (n) { return (react.createElement("option", { value: n, key: n }, n)); })))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Room type:",
                " ",
                react.createElement("select", { value: "DouDiZhu", onChange: function (evt) { return send({ SetPlayerMode: evt.target.value }); } },
                    react.createElement("option", { value: "Standard" }, "Standard (4+ players)"),
                    react.createElement("option", { value: "OneVsOne" }, "1v1 (each player controls two hands)"),
                    react.createElement("option", { value: "DouDiZhu" }, "\u6597\u5730\u4E3B / Fight the Landlord (3 players)"))))));
    var moreSettingsUI = (react.createElement(react.Fragment, null,
        react.createElement("div", null,
            react.createElement(AutocounterSelect, { propagated: props.state.propagated }),
            react.createElement(TimeControlSelect, { propagated: props.state.propagated })),
        react.createElement("div", null,
            react.createElement("label", null,
                "Bidding:",
                " ",
                react.createElement("select", { value: settings.bidding, onChange: function (evt) {
                        return set({ bidding: evt.target.value });
                    } },
                    react.createElement("option", { value: "CallScore" }, "\u53EB\u5206 / bid 1 to 3"),
                    react.createElement("option", { value: "Grab" }, "\u62A2\u5730\u4E3B / call and grab")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Doubling:",
                " ",
                react.createElement("select", { value: settings.doubling ? "yes" : "no", onChange: function (evt) { return set({ doubling: evt.target.value === "yes" }); } },
                    react.createElement("option", { value: "yes" }, "Yes"),
                    react.createElement("option", { value: "no" }, "No")))),
        react.createElement("div", null,
            react.createElement("label", null,
                "Multiplier cap:",
                " ",
                react.createElement("select", { value: (_c = settings.multiplier_cap) !== null && _c !== void 0 ? _c : "", onChange: function (evt) {
                        return set({
                            multiplier_cap: evt.target.value === ""
                                ? null
                                : parseInt(evt.target.value, 10),
                        });
                    } },
                    react.createElement("option", { value: "" }, "None"),
                    [4, 8, 16, 32, 64].map(function (n) { return (react.createElement("option", { value: n, key: n },
                        "\u00D7",
                        n)); }))))));
    if (phone) {
        var full = players.length === 3;
        return (react.createElement(src_PhoneFrame, { title: "Room", actions: full ? startButton : undefined },
            react.createElement(src_RatedBanner, null),
            react.createElement("div", { className: "phone-heading" },
                react.createElement("h3", null, full ? "Players" : "Waiting for players..."),
                react.createElement(src_CopyLinkButton, null)),
            playersUI,
            react.createElement("div", { className: "game-settings" },
                react.createElement("h3", null, "Game settings"),
                mainSettingsUI,
                react.createElement(src_MoreSettings, null,
                    moreSettingsUI,
                    kickerUI,
                    full ? react.createElement(src_ReadyCheck, null) : null))));
    }
    return (react.createElement("div", null,
        react.createElement(DdzTitle, null),
        playersUI,
        react.createElement("p", null,
            "Send link to other players to allow them to join the game:",
            " ",
            react.createElement("a", { href: window.location.href, target: "_blank", rel: "noreferrer" },
                react.createElement("code", null, window.location.href))),
        players.length === 3 ? (react.createElement(react.Fragment, null,
            startButton,
            react.createElement(src_ReadyCheck, null))) : (react.createElement("h2", null, "Waiting for players...")),
        kickerUI,
        react.createElement("div", { className: "game-settings" },
            react.createElement("h3", null, "Game settings"),
            mainSettingsUI,
            moreSettingsUI)));
};
/* harmony default export */ const ddz_DdzLobby = (DdzLobby);

;// ./src/ddz/DdzTable.tsx
var DdzTable_spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};



















var DdzTable_LANDLORD = " (地主)";
/// A row of small cards that overlap more as they get crowded, so a seat's
/// box keeps its size whatever is played into it.
var Fan = function (props) { return (react.createElement("div", { className: "ddz-fan" }, props.cards.map(function (card, idx) { return (react.createElement("div", { className: "ddz-fan-card", key: idx },
    react.createElement(src_Card, { card: card, trump: DDZ_TRUMP, plain: true, smaller: true }))); }))); };
/// A Fight the Landlord match in progress: the three seats with what each last did,
/// the bottom cards, and this player's hand and choices.
var DdzTable = function (props) {
    var _a, _b, _c, _d;
    var send = react.useContext(WebsocketProvider_WebsocketContext).send;
    var watchChoice = react.useContext(WatchContext).choice;
    // Stepping back through the trick table: each seat as it stood then.
    var browsed = react.useContext(TrickBrowseContext).ddzTable;
    var phone = usePhone();
    var engine = useEngine();
    var _e = react.useState([]), selected = _e[0], setSelected = _e[1];
    var _f = react.useState(false), canPlay = _f[0], setCanPlay = _f[1];
    var _g = props.state, propagated = _g.propagated, game = _g.game;
    var round = game.round;
    var players = propagated.players;
    var nameOf = function (seat) { var _a, _b; return (_b = (_a = players.find(function (p) { return p.id === game.seats[seat]; })) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : ""; };
    var me = players.find(function (p) { return p.name === props.name; });
    var mySeat = me === undefined ? -1 : game.seats.indexOf(me.id);
    var landlord = (_a = round.landlord) !== null && _a !== void 0 ? _a : null;
    var myTurn = mySeat >= 0 && round.turn === mySeat;
    var hand = mySeat >= 0 ? round.hands[mySeat] : [];
    var last = (_b = round.last_play) !== null && _b !== void 0 ? _b : null;
    var browsing = browsed !== null && round.stage === "Playing";
    var onTable = function (seat) {
        return browsing ? browsed[seat] : round.table[seat];
    };
    var act = function (action) { return send({ Action: { Ddz: action } }); };
    // Cards that left the hand can't stay selected.
    var handKey = sortDdz(hand).join("");
    react.useEffect(function () {
        setSelected(function (s) {
            var left = DdzTable_spreadArray([], hand, true);
            var kept = s.filter(function (c) {
                var i = left.indexOf(c);
                if (i < 0) {
                    return false;
                }
                left.splice(i, 1);
                return true;
            });
            return kept.length === s.length ? s : kept;
        });
    }, [handKey]);
    var playing = round.stage === "Playing" && myTurn;
    var lastKey = JSON.stringify((_c = last === null || last === void 0 ? void 0 : last.play) !== null && _c !== void 0 ? _c : null);
    var selectedKey = sortDdz(selected).join("");
    react.useEffect(function () {
        var _a;
        if (!playing || selected.length === 0) {
            setCanPlay(false);
            return;
        }
        var cancelled = false;
        engine
            .ddzPlays({ hand: [], selected: selected, last: (_a = last === null || last === void 0 ? void 0 : last.play) !== null && _a !== void 0 ? _a : null })
            .then(function (r) {
            if (!cancelled) {
                setCanPlay(r.play !== null && r.play !== undefined);
            }
        })
            .catch(function (e) { return console.error(e); });
        return function () {
            cancelled = true;
        };
    }, [playing, selectedKey, lastKey, engine]);
    // Auto-pass: pass for you on your next turn only, then it turns itself
    // off (also when that turn is a lead, which can't be passed). It doesn't
    // look at your hand, so its timing gives nothing away.
    var _h = react.useState(false), autoPass = _h[0], setAutoPass = _h[1];
    react.useEffect(function () {
        if (!autoPass) {
            return;
        }
        if (round.stage !== "Playing") {
            setAutoPass(false);
        }
        else if (playing) {
            setAutoPass(false);
            if (last !== null) {
                act("Pass");
            }
        }
    }, [autoPass, round.stage, playing]);
    var scores = {};
    game.seats.forEach(function (id, seat) {
        scores[id] = "(".concat((0,api/* formatDelta */.CW)(game.totals[seat]), ")");
    });
    /// What a seat's box shows: its cards on the table, or a word.
    var seatNote = function (seat) {
        if (round.stage === "Bidding") {
            var bid = round.bids[seat];
            if (bid === null || bid === undefined) {
                return "";
            }
            if (bid === 0) {
                return "Pass";
            }
            if (game.settings.bidding === "CallScore") {
                return "".concat(bid);
            }
            return round.caller === seat ? "Call" : "Grab";
        }
        if (round.stage === "Doubling") {
            var d = round.doubles[seat];
            if (d === null || d === undefined) {
                return "";
            }
            var word = seat === landlord ? "Redouble" : "Double";
            return d ? word : "No ".concat(word.toLowerCase());
        }
        var shown = onTable(seat);
        return shown !== null && shown !== undefined && shown.length === 0
            ? "Pass"
            : "";
    };
    var seatCards = function (seat) {
        var _a, _b;
        if (round.stage === "Finished") {
            // Everyone's remaining cards, except the last play of the winner.
            return round.hands[seat].length > 0
                ? sortDdz(round.hands[seat])
                : ((_a = round.table[seat]) !== null && _a !== void 0 ? _a : []);
        }
        if (round.stage !== "Playing") {
            return [];
        }
        return (_b = onTable(seat)) !== null && _b !== void 0 ? _b : [];
    };
    var result = (_d = round.result) !== null && _d !== void 0 ? _d : null;
    var seats = game.seats.map(function (id, seat) {
        var cards = seatCards(seat);
        var note = seatNote(seat);
        return (react.createElement("div", { key: id, className: classnames_default()("labeled-play", "ddz-seat", {
                landlord: seat === landlord,
            }) },
            cards.length > 0 ? (react.createElement(Fan, { cards: cards })) : (react.createElement("div", { className: "ddz-fan ddz-note" }, note)),
            react.createElement("div", { className: classnames_default()("label", { next: round.turn === seat }) },
                nameOf(seat),
                seat === landlord ? DdzTable_LANDLORD : "",
                result !== null
                    ? " ".concat((0,api/* formatDelta */.CW)(result.deltas[seat]))
                    : " \u00B7 ".concat(round.hands[seat].length))));
    });
    var actions = null;
    if (mySeat >= 0) {
        if (round.stage === "Bidding" && myTurn) {
            actions =
                game.settings.bidding === "CallScore" ? (react.createElement(react.Fragment, null,
                    react.createElement("button", { className: "big", onClick: function () { return act({ Bid: 0 }); } }, "Pass"),
                    [1, 2, 3].map(function (n) { return (react.createElement("button", { className: "big", key: n, disabled: n <= round.stake, onClick: function () { return act({ Bid: n }); } }, n)); }))) : (react.createElement(react.Fragment, null,
                    react.createElement("button", { className: "big", onClick: function () { return act({ Bid: 0 }); } }, "Pass"),
                    react.createElement("button", { className: "big", onClick: function () { return act({ Bid: 1 }); } }, round.caller === null || round.caller === undefined
                        ? "Call"
                        : "Grab")));
        }
        else if (round.stage === "Doubling" &&
            (round.doubles[mySeat] === null || round.doubles[mySeat] === undefined) &&
            (mySeat !== landlord || myTurn)) {
            var word = mySeat === landlord ? "Redouble" : "Double";
            actions = (react.createElement(react.Fragment, null,
                react.createElement("button", { className: "big", onClick: function () { return act({ Double: false }); } },
                    "No ",
                    word.toLowerCase()),
                react.createElement("button", { className: "big", onClick: function () { return act({ Double: true }); } }, word)));
        }
        else if (round.stage === "Playing" && myTurn) {
            actions = (react.createElement(react.Fragment, null,
                react.createElement("button", { className: "big", disabled: last === null, onClick: function () { return act("Pass"); } }, "Pass"),
                react.createElement("button", { className: "big phone-main", disabled: !canPlay, onClick: function () { return act({ Play: selected }); } },
                    "Play",
                    phone && selected.length > 0 ? (react.createElement(react.Fragment, null,
                        " ",
                        react.createElement(PlayedCards, { cards: sortDdz(selected) }))) : null)));
        }
        else if (round.stage === "Finished") {
            actions = (react.createElement("button", { className: "big", onClick: function () { return act("NextRound"); } }, game.round_number >= game.settings.rounds
                ? "End match"
                : "Next round"));
        }
    }
    var playersUI = (react.createElement(src_Players, { players: players, observers: propagated.observers, landlord: landlord === null ? null : game.seats[landlord], next: round.turn === null || round.turn === undefined
            ? null
            : game.seats[round.turn], name: props.name, hideRank: true, scores: scores, landlordLabel: DdzTable_LANDLORD }));
    var actionsUI = (react.createElement(react.Fragment, null,
        actions,
        round.stage === "Playing" && !myTurn ? (react.createElement("button", { className: "big", "aria-pressed": autoPass, title: "Pass on your next turn", onClick: function () { return setAutoPass(!autoPass); } },
            "Auto-pass: ",
            autoPass ? "on" : "off")) : null,
        round.stage !== "Finished" &&
            round.turn !== null &&
            round.turn !== undefined &&
            round.turn !== mySeat ? (react.createElement(src_BeepButton, null)) : null));
    var handUI = (react.createElement(ddz_DdzHand, { cards: hand, selected: selected, onSelect: setSelected }));
    var counterUI = (react.createElement(react.Fragment, null, mySeat < 0 && watchChoice.hideCounter ? null : (react.createElement(src_Autocounter, { groups: props.state.unseen }))));
    if (phone) {
        return (react.createElement(src_PhoneFrame, { title: "Trick", more: counterUI, actions: mySeat >= 0 ? actionsUI : undefined, hand: mySeat >= 0 && round.stage !== "Finished" ? handUI : undefined },
            playersUI,
            react.createElement("div", { className: classnames_default()({ "trick-browsing": browsing }) },
                game.seats.map(function (id, seat) { return (react.createElement("div", { key: id, className: classnames_default()("phone-play", {
                        landlord: seat === landlord,
                    }) },
                    react.createElement("div", { className: classnames_default()("phone-play-name", {
                            next: round.turn === seat,
                        }) },
                        nameOf(seat),
                        result !== null
                            ? " ".concat((0,api/* formatDelta */.CW)(result.deltas[seat]))
                            : " \u00B7 ".concat(round.hands[seat].length)),
                    react.createElement("div", { className: classnames_default()("phone-play-cards", {
                            wrap: round.stage === "Finished",
                        }) }, seatCards(seat).length > 0
                        ? seatCards(seat).map(function (card, idx) { return (react.createElement(src_PhoneCard, { card: card, key: idx })); })
                        : seatNote(seat)))); }),
                react.createElement("div", { className: "phone-play" },
                    react.createElement("div", { className: "phone-play-name" }, "Bottom"),
                    react.createElement("div", { className: "phone-play-cards" }, sortDdz(round.bottom).map(function (card, idx) { return (react.createElement(src_PhoneCard, { card: card, key: idx })); }))))));
    }
    return (react.createElement("div", null,
        react.createElement(DdzTitle, null),
        playersUI,
        react.createElement("div", { className: classnames_default()("ddz-table", { "trick-browsing": browsing }) },
            seats,
            react.createElement("div", { className: "labeled-play ddz-seat" },
                react.createElement(Fan, { cards: sortDdz(round.bottom) }),
                react.createElement("div", { className: "label" }, "Bottom"))),
        react.createElement("p", { className: "ddz-info" }, ddzInfo(round).join(" · ")),
        mySeat >= 0 ? react.createElement("div", { className: "ddz-actions" }, actionsUI) : null,
        mySeat >= 0 && round.stage !== "Finished" ? handUI : null,
        props.replay === true ? null : (react.createElement(react.Fragment, null,
            react.createElement(src_WatchHand, { gameState: { Ddz: props.state } }),
            counterUI))));
};
/* harmony default export */ const ddz_DdzTable = (DdzTable);

;// ./src/Game.tsx
var Game_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var Game_generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};

























var Confetti = react.lazy(function () { return Game_awaiter(void 0, void 0, void 0, function () { return Game_generator(this, function (_a) {
    switch (_a.label) {
        case 0: return [4 /*yield*/, __webpack_require__.e(/* import() */ 410).then(__webpack_require__.bind(__webpack_require__, 8410))];
        case 1: return [2 /*return*/, _a.sent()];
    }
}); }); });
/// The player whose turn it is in the current phase, or null when nobody is
/// specifically "next" (Initialize, or an empty player queue in Play).
var nextPlayerOf = function (gameState) {
    if ("Draw" in gameState) {
        return drawNextPlayer(gameState.Draw);
    }
    if ("Exchange" in gameState) {
        return exchangeNextPlayer(gameState.Exchange);
    }
    if ("Play" in gameState) {
        var queue = gameState.Play.trick.player_queue;
        return queue.length > 0 ? queue[0] : null;
    }
    return null;
};
/// The in-room view: renders the current phase for the seat(s) this
/// connection controls.
///
/// In 1v1 rooms a connection owns both seats of its team (`alice` and
/// `alice (2)`). The Draw / Exchange / Play phase is then rendered in parts
/// (see `PhasePart`): the shared `board` (players, trump, trick) once, full
/// width; a `seat` part per seat (that seat's hand and buttons) side by side
/// under it; and the `footer` (points, previous trick, kitty) once below.
/// Each instance sits under a `SeatProvider`, which rewrites every
/// `{Action: X}` it sends into `{ActionAs: [seatId, X]}`. The Initialize
/// phase is room settings and is rendered once, as the first seat.
var Game = function (props) {
    var _a;
    var _b = react.useContext(AppStateContext), state = _b.state, updateState = _b.updateState;
    var timerContext = react.useContext(TimerProvider/* TimerContext */.P);
    var phone = usePhone();
    var gameState = state.gameState;
    // `seats` may still be null if the first `State` beat the `Joined`
    // message; treat that as one seat named `state.name`.
    var seats = state.seats;
    var seatNames = seats !== null && seats.names.length > 0 ? seats.names : [state.name];
    var dualSeat = seats !== null &&
        seats.playerMode === "OneVsOne" &&
        seats.names.length === 2 &&
        seats.playerIds.length === 2;
    var nextPlayer = dualSeat ? nextPlayerOf(gameState) : null;
    var renderPhase = function (name, part) {
        if ("Draw" in gameState) {
            return (react.createElement(src_Draw, { state: gameState.Draw, playDrawCardSound: state.settings.playDrawCardSound, autodrawSpeedMs: state.settings.autodrawSpeedMs, name: name, setTimeout: timerContext.setTimeout, clearTimeout: timerContext.clearTimeout, part: part }));
        }
        if ("Exchange" in gameState) {
            return react.createElement(src_Exchange, { state: gameState.Exchange, name: name, part: part });
        }
        if ("Play" in gameState) {
            return (react.createElement(src_Play, { playPhase: gameState.Play, name: name, showLastTrick: state.settings.showLastTrick, unsetAutoPlayWhenWinnerChanges: state.settings.unsetAutoPlayWhenWinnerChanges, showTrickInPlayerOrder: state.settings.showTrickInPlayerOrder, beepOnTurn: state.settings.beepOnTurn, part: part }));
        }
        return null;
    };
    var phase;
    if ("Initialize" in gameState) {
        phase =
            gameState.Initialize.propagated.player_mode === "DouDiZhu" ? (react.createElement(ddz_DdzLobby, { state: gameState.Initialize, name: seatNames[0] })) : (react.createElement(src_Initialize, { state: gameState.Initialize, name: seatNames[0] }));
    }
    else if ("Ddz" in gameState) {
        phase = react.createElement(ddz_DdzTable, { state: gameState.Ddz, name: seatNames[0] });
    }
    else if (phone && dualSeat && seats !== null) {
        // Not the turn to draw: it alternates too fast to follow.
        var next = "Draw" in gameState ? pickupPlayer(gameState.Draw) : nextPlayer;
        phase = (react.createElement(src_PhoneSeats, { seats: seats.names.map(function (name, idx) { return ({
                id: seats.playerIds[idx],
                name: name,
            }); }), next: next }, function (seat) { return renderPhase(seat.name, "all"); }));
    }
    else if (dualSeat && seats !== null) {
        // The board once, full width; the two seats side by side under it
        // (`.seats` is a two-column grid), so neither hand has to be scrolled
        // to; then the footer (points, previous trick, kitty) once.
        phase = (react.createElement(react.Fragment, null,
            react.createElement(src_SeatProvider, { playerId: seats.playerIds[0] }, renderPhase(seats.names[0], "board")),
            react.createElement("div", { className: "seats" }, seats.names.map(function (name, idx) {
                var playerId = seats.playerIds[idx];
                var active = nextPlayer !== null && nextPlayer === playerId;
                return (react.createElement(src_SeatProvider, { key: playerId, playerId: playerId },
                    react.createElement("div", { className: classnames_default()("seat", { "seat-active": active }) },
                        react.createElement("h3", { className: "seat-heading" },
                            "Seat ",
                            idx + 1,
                            ": ",
                            name,
                            active ? (react.createElement("span", { className: "seat-turn" }, " (your turn)")) : null),
                        renderPhase(name, "seat"))));
            })),
            react.createElement(src_SeatProvider, { playerId: seats.playerIds[0] }, renderPhase(seats.names[0], "footer"))));
    }
    else if (!phone && isSpectator(gameState, (_a = seats === null || seats === void 0 ? void 0 : seats.playerIds) !== null && _a !== void 0 ? _a : [])) {
        // The watched hands go where a player's own hand would: under the trick.
        phase = (react.createElement(react.Fragment, null,
            renderPhase(seatNames[0], "board"),
            react.createElement(src_WatchHand, { gameState: gameState }),
            renderPhase(seatNames[0], "seat"),
            renderPhase(seatNames[0], "footer")));
    }
    else {
        phase = renderPhase(seatNames[0], "all");
    }
    return (react.createElement("div", { className: classnames_default()(state.settings.fourColor ? "four-color" : null, state.settings.showCardLabels ? "always-show-labels" : null, state.settings.hideChatBox ? "hide-chat-box" : null) },
        props.headerMessages,
        react.createElement(src_Errors, { errors: state.errors }),
        react.createElement(src_MatchSummaryModal, null),
        state.confetti !== null ? (react.createElement(react.Suspense, { fallback: null },
            react.createElement(Confetti, { confetti: state.confetti, clearConfetti: function () { return updateState({ confetti: null }); } }))) : null,
        react.createElement(TrickBrowseProvider, null,
            react.createElement(WatchProvider, null,
                react.createElement(PhoneTabProvider, null, phone ? (phase) : (react.createElement(react.Fragment, null,
                    react.createElement("div", { className: "game" },
                        react.createElement("div", { className: "leave-block" },
                            react.createElement("a", { href: window.location.pathname, onClick: function (evt) {
                                    evt.preventDefault();
                                    leaveRoom();
                                }, title: "Leave this room and go back to the lobby" }, "Leave room")),
                        "Initialize" in gameState ? null : (react.createElement(src_ResetButton, { state: gameState, name: seatNames[0], names: seatNames })),
                        react.createElement(src_RatedBanner, null),
                        react.createElement(ClockBar, { gameState: gameState }),
                        phase,
                        react.createElement(src_LiveTrickTable, { className: "tt-inline" }),
                        state.settings.showDebugInfo ? react.createElement(src_DebugInfo, null) : null),
                    react.createElement(src_Chat, { messages: state.messages }),
                    react.createElement("hr", null),
                    react.createElement(src_Credits, null)))))),
        react.createElement(src_TitleHandler, { playerName: state.name })));
};
/* harmony default export */ const src_Game = (Game);

;// ./src/useDeviceWidth.ts

/// The width phones give a page with no viewport meta.
var DEFAULT_WIDTH = 980;
/// Zoomed out so the default width fits the screen, as when a page without
/// a viewport meta loads. (Only taking the meta away keeps the zoom, which
/// leaves the wide page zoomed in and off-centre.)
var fitDefaultWidth = function () {
    var _a = window.screen, width = _a.width, height = _a.height, orientation = _a.orientation;
    var landscape = (orientation === null || orientation === void 0 ? void 0 : orientation.type.startsWith("landscape")) === true;
    var across = (landscape ? Math.max : Math.min)(width, height);
    var scale = Math.min(1, across / DEFAULT_WIDTH).toFixed(3);
    return "width=".concat(DEFAULT_WIDTH, ", initial-scale=").concat(scale);
};
var setViewport = function (content) {
    var meta = document.querySelector("meta[name=viewport]");
    if (meta === null) {
        meta = document.createElement("meta");
        meta.name = "viewport";
        document.head.appendChild(meta);
    }
    meta.content = content;
};
/// The app has no viewport meta (the game table needs the desktop layout), so
/// phones render pages at ~980px. Pages that are laid out for narrow screens
/// opt in to the device width while they are open.
var useDeviceWidth = function (active) {
    if (active === void 0) { active = true; }
    react.useEffect(function () {
        if (!active) {
            return;
        }
        setViewport("width=device-width, initial-scale=1");
        return function () { return setViewport(fitDefaultWidth()); };
    }, [active]);
};

;// ./src/Leaderboard.tsx
var Leaderboard_assign = (undefined && undefined.__assign) || function () {
    Leaderboard_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return Leaderboard_assign.apply(this, arguments);
};





var initialRating = {
    loading: true,
    error: null,
    data: null,
};
var initialPerRound = {
    loading: true,
    error: null,
    data: null,
};
/// `+1.8333` / `−0.5000`: an average per round, to four decimals.
var formatAverage = function (average) {
    return "".concat(average < 0 ? "−" : "").concat(Math.abs(average).toFixed(4));
};
var Ladder = function (props) {
    var _a;
    var state = props.state;
    var body;
    if (state.data === null && state.loading) {
        body = react.createElement("p", { className: "auth-hint" }, "Loading\u2026");
    }
    else if (state.data === null) {
        body = (react.createElement("p", { className: "auth-error" },
            "Could not load: ", (_a = state.error) !== null && _a !== void 0 ? _a : "unknown error"));
    }
    else if (state.data.entries.length === 0) {
        body = (react.createElement("p", { className: "auth-hint" }, "Nobody has finished a rated match on this ladder yet. Play one!"));
    }
    else {
        body = (react.createElement("table", { className: "leaderboard-table" },
            react.createElement("thead", null,
                react.createElement("tr", null,
                    react.createElement("th", null, "#"),
                    react.createElement("th", null, "Player"),
                    react.createElement("th", null, "Rating"),
                    react.createElement("th", null, "Matches"),
                    react.createElement("th", { title: "wins\u2013losses\u2013draws" }, "W\u2013L\u2013D"))),
            react.createElement("tbody", null, state.data.entries.map(function (entry, idx) { return (react.createElement("tr", { key: entry.username, className: entry.username === props.highlight ? "me" : "" },
                react.createElement("td", null, idx + 1),
                react.createElement("td", null,
                    react.createElement("a", { href: accountHref(entry.username) }, entry.username)),
                react.createElement("td", null, entry.rating),
                react.createElement("td", null, entry.matches),
                react.createElement("td", null, api/* formatWinLossDraw */.po(entry)))); }))));
    }
    return (react.createElement("div", { className: "ladder" },
        react.createElement("h4", null, props.title),
        body));
};
/// Best average per round: levels climbed per round in Tractor, points per
/// round in Fight the Landlord. Every finished round counts, rated or not.
var PerRoundLadder = function (props) {
    var _a;
    var state = props.state;
    var body;
    if (state.data === null && state.loading) {
        body = react.createElement("p", { className: "auth-hint" }, "Loading\u2026");
    }
    else if (state.data === null) {
        body = (react.createElement("p", { className: "auth-error" },
            "Could not load: ", (_a = state.error) !== null && _a !== void 0 ? _a : "unknown error"));
    }
    else if (state.data.entries.length === 0) {
        body = react.createElement("p", { className: "auth-hint" }, "Not enough finished rounds yet.");
    }
    else {
        body = (react.createElement("table", { className: "leaderboard-table" },
            react.createElement("thead", null,
                react.createElement("tr", null,
                    react.createElement("th", null, "#"),
                    react.createElement("th", null, "Player"),
                    react.createElement("th", { title: "Average ".concat(props.unit, " per round") }, "Avg/round"),
                    react.createElement("th", null, "Rounds"))),
            react.createElement("tbody", null, state.data.entries.map(function (entry, idx) { return (react.createElement("tr", { key: entry.username, className: entry.username === props.highlight ? "me" : "" },
                react.createElement("td", null, idx + 1),
                react.createElement("td", null,
                    react.createElement("a", { href: accountHref(entry.username) }, entry.username)),
                react.createElement("td", null, formatAverage(entry.average)),
                react.createElement("td", null, entry.rounds))); }))));
    }
    return (react.createElement("div", { className: "ladder" },
        react.createElement("h4", null, props.title),
        body));
};
/// The `#leaderboard` page: a dropdown picks one of the three rating ladders
/// (team / 1v1 / Fight the Landlord) or the best average per round in Tractor
/// or Fight the Landlord; a refresh button reloads them all.
var Leaderboard = function () {
    var _a, _b, _c, _d, _e, _f;
    var state = react.useContext(AppStateContext).state;
    var _g = react.useState(initialRating), team = _g[0], setTeam = _g[1];
    var _h = react.useState(initialRating), oneVsOne = _h[0], setOneVsOne = _h[1];
    var _j = react.useState(initialRating), ddz = _j[0], setDdz = _j[1];
    var _k = react.useState(initialPerRound), tractor = _k[0], setTractor = _k[1];
    var _l = react.useState(initialPerRound), ddzPoints = _l[0], setDdzPoints = _l[1];
    var _m = react.useState("team"), view = _m[0], setView = _m[1];
    var _o = react.useState(false), refreshing = _o[0], setRefreshing = _o[1];
    var load = react.useCallback(function () {
        setRefreshing(true);
        var fetchRating = function (mode, set) {
            set(function (s) { return (Leaderboard_assign(Leaderboard_assign({}, s), { loading: true })); });
            return api/* fetchLeaderboard */.kK(mode).then(function (data) { return set({ loading: false, error: null, data: data }); }, function (e) {
                return set(function (s) { return (Leaderboard_assign(Leaderboard_assign({}, s), { loading: false, error: api/* errorMessage */.gJ(e) })); });
            });
        };
        var fetchPerRound = function (game, set) {
            set(function (s) { return (Leaderboard_assign(Leaderboard_assign({}, s), { loading: true })); });
            return api/* fetchPerRoundLeaderboard */.RM(game).then(function (data) { return set({ loading: false, error: null, data: data }); }, function (e) {
                return set(function (s) { return (Leaderboard_assign(Leaderboard_assign({}, s), { loading: false, error: api/* errorMessage */.gJ(e) })); });
            });
        };
        Promise.all([
            fetchRating("team", setTeam),
            fetchRating("1v1", setOneVsOne),
            fetchRating("ddz", setDdz),
            fetchPerRound("tractor", setTractor),
            fetchPerRound("ddz", setDdzPoints),
        ])
            .catch(function (e) { return console.error(e); })
            .then(function () { return setRefreshing(false); });
    }, []);
    react.useEffect(function () {
        load();
    }, [load]);
    useDeviceWidth();
    var me = (_b = (_a = state.auth) === null || _a === void 0 ? void 0 : _a.user.username) !== null && _b !== void 0 ? _b : null;
    var minRounds = (_f = (_d = (_c = tractor.data) === null || _c === void 0 ? void 0 : _c.min_rounds) !== null && _d !== void 0 ? _d : (_e = ddzPoints.data) === null || _e === void 0 ? void 0 : _e.min_rounds) !== null && _f !== void 0 ? _f : 5;
    return (react.createElement("div", { className: "game leaderboard-page" },
        react.createElement("p", null,
            react.createElement("a", { href: "#" }, "\u2190 Back to the lobby")),
        react.createElement("h2", null,
            "Leaderboards",
            " ",
            react.createElement("button", { type: "button", className: "normal", onClick: load, disabled: refreshing }, refreshing ? "Refreshing…" : "Refresh")),
        react.createElement("div", { className: "leaderboard-controls" },
            react.createElement("label", null,
                "Show",
                " ",
                react.createElement("select", { value: view, onChange: function (e) { return setView(e.target.value); } },
                    react.createElement("optgroup", { label: "Rating ladders" },
                        react.createElement("option", { value: "team" }, "Team ladder"),
                        react.createElement("option", { value: "1v1" }, "1v1 ladder"),
                        react.createElement("option", { value: "ddz" }, "Fight the Landlord ladder")),
                    react.createElement("optgroup", { label: "Per round" },
                        react.createElement("option", { value: "tractor" }, "Tractor: average rank G/L"),
                        react.createElement("option", { value: "ddz_points" }, "Fight the Landlord: points per round"))))),
        view === "team" && (react.createElement(Ladder, { mode: "team", title: "Team ladder", state: team, highlight: me })),
        view === "1v1" && (react.createElement(Ladder, { mode: "1v1", title: "1v1 ladder", state: oneVsOne, highlight: me })),
        view === "ddz" && (react.createElement(Ladder, { mode: "ddz", title: "Fight the Landlord ladder", state: ddz, highlight: me })),
        (view === "tractor" || view === "ddz_points") && (react.createElement(react.Fragment, null,
            react.createElement("p", { className: "ladder-footnote" },
                "Averages count every finished round, rated or not; a player needs at least ",
                minRounds,
                " rounds of that game to be listed."),
            view === "tractor" ? (react.createElement(PerRoundLadder, { title: "Tractor: average rank G/L", unit: "levels", state: tractor, highlight: me })) : (react.createElement(PerRoundLadder, { title: "Fight the Landlord: points per round", unit: "points", state: ddzPoints, highlight: me }))))));
};
/* harmony default export */ const src_Leaderboard = (Leaderboard);

;// ./src/Matches.tsx




/// The `#matches` page: every finished match, newest first, filtered by
/// player, ladder, rated or not and (with a player) their result.
var Matches = function (props) {
    useDeviceWidth();
    var _a = react.useState(props.initialUser), userInput = _a[0], setUserInput = _a[1];
    var _b = react.useState(props.initialUser), user = _b[0], setUser = _b[1];
    var _c = react.useState(""), mode = _c[0], setMode = _c[1];
    var _d = react.useState(""), rated = _d[0], setRated = _d[1];
    var _e = react.useState(""), result = _e[0], setResult = _e[1];
    var _f = react.useState([]), matches = _f[0], setMatches = _f[1];
    var _g = react.useState(1), page = _g[0], setPage = _g[1];
    var _h = react.useState(1), pages = _h[0], setPages = _h[1];
    var _j = react.useState(true), loading = _j[0], setLoading = _j[1];
    var _k = react.useState(null), error = _k[0], setError = _k[1];
    // The route changed (e.g. a player link clicked on this page).
    react.useEffect(function () {
        setUserInput(props.initialUser);
        setUser(props.initialUser);
        setPage(1);
    }, [props.initialUser]);
    var query = function () { return ({
        user: user.trim() === "" ? undefined : user.trim(),
        mode: mode === "" ? undefined : mode,
        rated: rated === "" ? undefined : rated,
        result: user.trim() === "" || result === "" ? undefined : result,
        page: page,
    }); };
    react.useEffect(function () {
        var cancelled = false;
        setLoading(true);
        setError(null);
        api/* fetchMatches */.us(query()).then(function (r) {
            if (!cancelled) {
                setMatches(r.matches);
                setPages(Math.max(1, Math.ceil(r.total / r.per_page)));
                setLoading(false);
            }
        }, function (e) {
            if (!cancelled) {
                setMatches([]);
                setError(api/* errorMessage */.gJ(e));
                setLoading(false);
            }
        });
        return function () {
            cancelled = true;
        };
    }, [user, mode, rated, result, page]);
    // A filter changed: back to the first page.
    var filterChanged = function () { return setPage(1); };
    var filtered = user.trim() !== "";
    return (react.createElement("div", { className: "game matches-page" },
        react.createElement("p", null,
            react.createElement("a", { href: "#" }, "\u2190 Back to the lobby")),
        react.createElement("h2", null, "Matches"),
        react.createElement("form", { className: "matches-filters", onSubmit: function (e) {
                e.preventDefault();
                filterChanged();
                setUser(userInput);
                window.location.hash =
                    userInput.trim() === "" ? "matches" : matchesHref(userInput.trim());
            } },
            react.createElement("label", null,
                "Player",
                " ",
                react.createElement("input", { type: "text", value: userInput, onChange: function (e) { return setUserInput(e.target.value); } })),
            react.createElement("label", null,
                "Ladder",
                " ",
                react.createElement("select", { value: mode, onChange: function (e) {
                        filterChanged();
                        setMode(e.target.value);
                    } },
                    react.createElement("option", { value: "" }, "All"),
                    react.createElement("option", { value: "team" }, "Team"),
                    react.createElement("option", { value: "1v1" }, "1v1"),
                    react.createElement("option", { value: "ddz" }, "Fight the Landlord"))),
            react.createElement("label", null,
                "Rated",
                " ",
                react.createElement("select", { value: rated, onChange: function (e) {
                        filterChanged();
                        setRated(e.target.value);
                    } },
                    react.createElement("option", { value: "" }, "All"),
                    react.createElement("option", { value: "yes" }, "Rated"),
                    react.createElement("option", { value: "no" }, "Unrated"))),
            filtered ? (react.createElement("label", null,
                "Result",
                " ",
                react.createElement("select", { value: result, onChange: function (e) {
                        filterChanged();
                        setResult(e.target.value);
                    } },
                    react.createElement("option", { value: "" }, "All"),
                    react.createElement("option", { value: "won" }, "Won"),
                    react.createElement("option", { value: "lost" }, "Lost"),
                    react.createElement("option", { value: "drawn" }, "Drew")))) : null,
            react.createElement("button", { type: "submit", className: "normal" }, "Search")),
        error !== null ? (react.createElement("p", { className: "auth-error" },
            "Could not load: ",
            error)) : matches.length === 0 && !loading ? (react.createElement("p", { className: "auth-hint" }, "No matches.")) : (react.createElement("ul", { className: "account-matches" }, matches.map(function (m) { return (react.createElement(Match, { key: m.match_id, match: m, username: filtered ? user.trim() : undefined })); }))),
        loading ? react.createElement("p", { className: "auth-hint" }, "Loading\u2026") : null,
        pages > 1 ? (react.createElement("p", { className: "matches-pages" },
            react.createElement("button", { type: "button", className: "normal", disabled: page <= 1 || loading, onClick: function () { return setPage(page - 1); } }, "Previous"),
            " ",
            "Page ",
            page,
            " of ",
            pages,
            " ",
            react.createElement("button", { type: "button", className: "normal", disabled: page >= pages || loading, onClick: function () { return setPage(page + 1); } }, "Next"))) : null));
};
/* harmony default export */ const src_Matches = (Matches);

;// ./src/Replay.tsx
var Replay_assign = (undefined && undefined.__assign) || function () {
    Replay_assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return Replay_assign.apply(this, arguments);
};
var Replay_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var Replay_generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var Replay_spreadArray = (undefined && undefined.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
















/// The round as the chat used to show it ("GAME: alice played ..."): the
/// bids, then every play and who won each trick, for "Export round
/// (legacy)".
var legacyLines = function (bids, players, tricks) {
    var name = function (id) { var _a, _b; return (_b = (_a = players.find(function (p) { return p.id === id; })) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : "?"; };
    var line = function (actor, variant, text) {
        if (text === void 0) { text = ""; }
        return ({
            from: "GAME",
            message: text,
            from_game: true,
            data: { actor: actor, actor_name: name(actor), variant: variant },
        });
    };
    var out = bids.map(function (b) {
        return line(b.id, { type: "MadeBid", card: b.card, count: b.count });
    });
    tricks.forEach(function (t) {
        var _a;
        t.plays.forEach(function (p) {
            return out.push(line(p.id, {
                type: "PlayedCards",
                cards: p.cards,
                units: p.units,
            }));
        });
        if (t.winner !== null && t.plays.length === players.length) {
            var pts = (_a = t.points) !== null && _a !== void 0 ? _a : 0;
            out.push(line(t.winner, { type: "TrickWon", winner: t.winner, points: pts }, pts === 0
                ? "".concat(name(t.winner), " wins the trick, but gets no points :(")
                : "".concat(name(t.winner), " wins the trick and gets ").concat(pts, " points")));
        }
    });
    return out;
};
/// Fight the Landlord: each seat's bid, in bidding order ("alice pass,
/// bob 2"; grab bidding: call / grab), from a state after the bidding.
var ddzBidWords = function (ddz) {
    var game = ddz.game;
    var round = game.round;
    var name = function (seat) { var _a, _b; return (_b = (_a = ddz.propagated.players.find(function (p) { return p.id === game.seats[seat]; })) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : "?"; };
    var out = [];
    for (var i = 0; i < game.seats.length; i++) {
        var seat = (round.first_bidder + i) % game.seats.length;
        var bid = round.bids[seat];
        if (bid === null || bid === undefined) {
            continue;
        }
        var word = bid === 0
            ? "pass"
            : game.settings.bidding === "CallScore"
                ? String(bid)
                : round.caller === seat
                    ? "call"
                    : "grab";
        out.push("".concat(name(seat), " ").concat(word));
    }
    return out;
};
/// Fight the Landlord "Export round (legacy)": the bids, the landlord, the
/// bottom, then every play and pass, as the chat used to show them.
var ddzLegacyLines = function (ddz, players, rows) {
    var name = function (id) { var _a, _b; return (_b = (_a = players.find(function (p) { return p.id === id; })) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : "?"; };
    var text = function (message) { return ({
        from: "GAME",
        message: message,
        from_game: true,
    }); };
    var line = function (actor, variant) { return ({
        from: "GAME",
        message: "",
        from_game: true,
        data: { actor: actor, actor_name: name(actor), variant: variant },
    }); };
    var round = ddz.game.round;
    var out = ddzBidWords(ddz).map(function (w) {
        var _a = [
            w.slice(0, w.lastIndexOf(" ")),
            w.slice(w.lastIndexOf(" ") + 1),
        ], who = _a[0], word = _a[1];
        return text(word === "pass"
            ? "".concat(who, " passed")
            : word === "call"
                ? "".concat(who, " called")
                : word === "grab"
                    ? "".concat(who, " grabbed")
                    : "".concat(who, " bid ").concat(word));
    });
    if (round.landlord !== null && round.landlord !== undefined) {
        var id = ddz.game.seats[round.landlord];
        out.push(text("".concat(name(id), " is the landlord at ").concat(round.stake)));
        if (ddz.game.settings.doubling) {
            var doubled = ddz.game.seats.filter(function (_, seat) { return seat !== round.landlord && round.doubles[seat] === true; });
            out.push(text(doubled.length === 0
                ? "Nobody doubled"
                : "".concat(doubled.map(name).join(" and "), " doubled")));
            var redoubled = round.doubles[round.landlord];
            if (doubled.length > 0 && redoubled !== null && redoubled !== undefined) {
                out.push(text("".concat(name(id), " ").concat(redoubled ? "redoubled" : "did not redouble")));
            }
        }
        out.push(line(id, { type: "DdzBottom", cards: round.bottom }));
    }
    rows.forEach(function (r) {
        return r.plays.forEach(function (p) {
            return out.push(p.pass === true
                ? text("".concat(name(p.id), " passed"))
                : line(p.id, { type: "PlayedCards", cards: p.cards, units: [] }));
        });
    });
    return out;
};
/// `#replay/<id>`: a saved round, every hand face up. Step through it with
/// the arrow keys (up / down or Home / End for the start and the end), the
/// buttons, or by clicking a play in the table.
var Replay = function (props) {
    var _a;
    var _b, _c, _d, _e;
    var state = react.useContext(AppStateContext).state;
    var _f = react.useState(null), file = _f[0], setFile = _f[1];
    var _g = react.useState(null), error = _g[0], setError = _g[1];
    var _h = react.useState(0), step = _h[0], setStep = _h[1];
    /// Whose hands to show, as in the spectators' Watch picker: "" for
    /// nobody, "all", or a player id (both seats of that user in 1v1).
    var _j = react.useState("all"), watch = _j[0], setWatch = _j[1];
    var exportRef = react.useRef(null);
    react.useEffect(function () {
        var cancelled = false;
        setFile(null);
        setError(null);
        fetch((0,api/* apiUrl */.y0)("/api/replays/".concat(encodeURIComponent(props.id))))
            .then(function (r) { return Replay_awaiter(void 0, void 0, void 0, function () {
            return Replay_generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!r.ok) {
                            throw new Error(r.status === 404 ? "No such replay." : r.statusText);
                        }
                        return [4 /*yield*/, r.json()];
                    case 1: return [2 /*return*/, (_a.sent())];
                }
            });
        }); })
            .then(function (f) {
            if (!cancelled) {
                setFile(f);
                setStep(0);
            }
        })
            .catch(function (e) {
            if (!cancelled) {
                setError(e.message);
            }
        });
        return function () {
            cancelled = true;
        };
    }, [props.id]);
    var last = file === null ? 0 : file.steps.length - 1;
    var go = react.useCallback(function (to) { return setStep(Math.max(0, Math.min(last, to))); }, [last]);
    react.useEffect(function () {
        var onKey = function (evt) {
            var target = evt.target;
            if (target !== null &&
                (target.tagName === "INPUT" ||
                    target.tagName === "TEXTAREA" ||
                    target.tagName === "SELECT")) {
                return;
            }
            var moves = {
                ArrowLeft: function (s) { return s - 1; },
                ArrowRight: function (s) { return s + 1; },
                ArrowUp: function () { return 0; },
                Home: function () { return 0; },
                ArrowDown: function () { return last; },
                End: function () { return last; },
            };
            var move = moves[evt.key];
            if (move !== undefined) {
                evt.preventDefault();
                setStep(function (s) { return Math.max(0, Math.min(last, move(s))); });
            }
        };
        window.addEventListener("keydown", onKey);
        return function () { return window.removeEventListener("keydown", onKey); };
    }, [last]);
    var table = react.useMemo(function () {
        return file === null
            ? null
            : file.steps[0] !== undefined && "Ddz" in file.steps[0]
                ? ddzRowsFromSteps(file.steps)
                : tricksFromSteps(file.steps);
    }, [file]);
    if (error !== null) {
        return react.createElement("p", { className: "replay-error" }, error);
    }
    if (file === null || table === null) {
        return react.createElement("p", null, "Loading\u2026");
    }
    var current = file.steps[step];
    if (current === undefined || !("Play" in current || "Ddz" in current)) {
        return react.createElement("p", { className: "replay-error" }, "This replay cannot be shown.");
    }
    // The whole round stays in the table; this step's play is highlighted.
    var shownCell = (_b = table.cellOf
        .slice(0, step + 1)
        .reverse()
        .find(function (c) { return c !== null; })) !== null && _b !== void 0 ? _b : null;
    var tricks = table.tricks;
    var cellStep = function (trick, player) {
        return table.cellOf.findIndex(function (c) { return c !== null && c.trick === trick && c.player === player; });
    };
    var players;
    var choices;
    var oneVsOne = false;
    var team;
    var board;
    var footer = null;
    var handOf;
    var bidsLine = null;
    var legacy;
    if ("Ddz" in current) {
        var ddz_1 = current.Ddz;
        var game_1 = ddz_1.game;
        var round_1 = game_1.round;
        var nameOf_1 = function (id) { var _a, _b; return (_b = (_a = ddz_1.propagated.players.find(function (p) { return p.id === id; })) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : "?"; };
        players = game_1.seats.map(function (id) { return ({ id: id, name: nameOf_1(id) }); });
        choices = players;
        team =
            round_1.landlord === null || round_1.landlord === undefined
                ? []
                : [game_1.seats[round_1.landlord]];
        board = react.createElement(ddz_DdzTable, { state: ddz_1, name: "", replay: true });
        handOf = function (id) {
            var _a;
            return (react.createElement(ddz_DdzHand, { cards: (_a = round_1.hands[game_1.seats.indexOf(id)]) !== null && _a !== void 0 ? _a : [], smaller: true }));
        };
        var words = ddzBidWords(ddz_1);
        bidsLine =
            words.length > 0 ? (react.createElement("p", { className: "replay-bids" },
                "Bids: ",
                words.join(", "))) : null;
        legacy = ddzLegacyLines(ddz_1, players, table.tricks);
    }
    else {
        // On the last play of a trick, credit its points to the winner
        // already: the server only counts them once the trick is collected.
        var raw = current.Play;
        var winner = raw.trick.current_winner;
        var playPhase_1 = raw.trick.played_cards.length === raw.propagated.players.length &&
            winner !== undefined &&
            winner !== null
            ? Replay_assign(Replay_assign({}, raw), { points: Replay_assign(Replay_assign({}, raw.points), (_a = {}, _a[winner] = Replay_spreadArray(Replay_spreadArray([], ((_c = raw.points[winner]) !== null && _c !== void 0 ? _c : []), true), raw.trick.played_cards
                    .flatMap(function (pc) { return pc.cards; })
                    .filter(function (c) { var _a, _b; return ((_b = (_a = cardLookup[c]) === null || _a === void 0 ? void 0 : _a.points) !== null && _b !== void 0 ? _b : 0) > 0; }), true), _a)) }) : raw;
        var all_1 = playPhase_1.propagated.players;
        players = all_1;
        oneVsOne = playPhase_1.propagated.player_mode === "OneVsOne";
        choices = oneVsOne ? all_1.filter(function (p) { return ownerOf(p.name) === p.name; }) : all_1;
        team = playPhase_1.landlords_team;
        var playPart = function (part) { return (react.createElement(src_Play, { playPhase: playPhase_1, name: "", showLastTrick: part === "footer", unsetAutoPlayWhenWinnerChanges: false, showTrickInPlayerOrder: state.settings.showTrickInPlayerOrder, beepOnTurn: false, part: part })); };
        board = playPart("board");
        footer = playPart("footer");
        handOf = function (id) { return (react.createElement(src_Cards, { hands: playPhase_1.hands, playerId: id, trump: playPhase_1.trump })); };
        bidsLine =
            file.bids !== undefined && file.bids.length > 0 ? (react.createElement("p", { className: "replay-bids" },
                "Bids:",
                " ",
                file.bids.map(function (b, i) {
                    var _a, _b;
                    return (react.createElement("span", { key: i },
                        i > 0 ? ", " : null, (_b = (_a = all_1.find(function (p) { return p.id === b.id; })) === null || _a === void 0 ? void 0 : _a.name) !== null && _b !== void 0 ? _b : "?",
                        " ",
                        Array.from({ length: b.count }, function (_, j) { return (react.createElement(src_InlineCard, { card: b.card, key: j })); })));
                }))) : null;
        legacy = legacyLines((_d = file.bids) !== null && _d !== void 0 ? _d : [], all_1, table.tricks);
    }
    var watchedName = (_e = players.find(function (p) { return String(p.id) === watch; })) === null || _e === void 0 ? void 0 : _e.name;
    var watched = watch === ""
        ? []
        : watch === "all"
            ? players
            : players.filter(function (p) {
                return oneVsOne
                    ? watchedName !== undefined &&
                        ownerOf(p.name) === ownerOf(watchedName)
                    : String(p.id) === watch;
            });
    return (react.createElement(WebsocketProvider_WebsocketContext.Provider, { value: { send: function () { } } },
        react.createElement("div", { className: classnames_default()("replay", state.settings.fourColor ? "four-color" : null, state.settings.showCardLabels ? "always-show-labels" : null) },
            react.createElement("div", { className: "game" },
                react.createElement("div", { className: "leave-block" },
                    react.createElement("a", { href: window.location.pathname }, "Lobby")),
                board,
                react.createElement("div", { className: "watch-hand" },
                    react.createElement("label", null,
                        "Watch:",
                        " ",
                        react.createElement("select", { value: watch, onChange: function (evt) {
                                setWatch(evt.target.value);
                                // Keep the arrow keys for stepping through the replay.
                                evt.target.blur();
                            } },
                            react.createElement("option", { value: "" }, "nobody"),
                            react.createElement("option", { value: "all" }, "everyone"),
                            choices.map(function (p) { return (react.createElement("option", { key: p.id, value: String(p.id) }, p.name)); }))),
                    watched.map(function (p) { return (react.createElement("div", { className: "watch-hand-cards", key: p.id },
                        watch !== "all" && !oneVsOne ? null : react.createElement("div", null, p.name),
                        handOf(p.id))); })),
                footer),
            react.createElement("div", { className: "chat replay-moves" },
                bidsLine,
                react.createElement(src_TrickTable, { players: players, tricks: tricks, current: shownCell, team: team, showPoints: !("Ddz" in current), onSelect: function (c) { return go(cellStep(c.trick, c.player)); } }),
                react.createElement("div", { className: "replay-nav" },
                    react.createElement("button", { className: "normal", onClick: function () { return go(0); }, title: "Start" }, "\u00AB"),
                    react.createElement("button", { className: "normal", onClick: function () { return go(step - 1); }, title: "Previous" }, "\u2039"),
                    react.createElement("button", { className: "normal", onClick: function () { return go(step + 1); }, title: "Next" }, "\u203A"),
                    react.createElement("button", { className: "normal", onClick: function () { return go(last); }, title: "End" }, "\u00BB")),
                react.createElement("div", { ref: exportRef, "aria-hidden": "true", style: { position: "fixed", left: "-10000px", width: "40em" } }, legacy.map(function (m, i) { return (react.createElement(src_ChatMessage, { message: m, key: i })); })),
                react.createElement("button", { type: "button", className: "normal", onClick: function () { return exportRound(exportRef.current); } }, "Export round (legacy)")))));
};
/* harmony default export */ const src_Replay = (Replay);

;// ./src/Root.tsx












/// The username of the `#user/<username>` route, or null for every other
/// hash (a room code, or nothing).
var accountRouteUsername = function (hash) {
    var trimmed = hash.startsWith("#") ? hash.slice(1) : hash;
    if (!trimmed.startsWith("user/")) {
        return null;
    }
    var username = decodeURIComponent(trimmed.slice("user/".length)).trim();
    return username.length > 0 ? username : null;
};
/// Whether the hash is the `#leaderboard` page.
var isLeaderboardRoute = function (hash) {
    var trimmed = hash.startsWith("#") ? hash.slice(1) : hash;
    return trimmed === "leaderboard";
};
/// The player of the `#matches/<username>` route ("" for `#matches`), or
/// null for every other hash.
var matchesRouteUser = function (hash) {
    var trimmed = hash.startsWith("#") ? hash.slice(1) : hash;
    if (trimmed === "matches") {
        return "";
    }
    if (!trimmed.startsWith("matches/")) {
        return null;
    }
    return decodeURIComponent(trimmed.slice("matches/".length)).trim();
};
/// The id of the `#replay/<id>` route, or null for every other hash.
var replayRouteId = function (hash) {
    var trimmed = hash.startsWith("#") ? hash.slice(1) : hash;
    return trimmed.startsWith("replay/")
        ? decodeURIComponent(trimmed.slice("replay/".length)).trim()
        : null;
};
/// `window.location.hash`, kept up to date as the user follows in-page
/// links (`#user/<name>`, "back to the lobby") and uses the back button.
var useHash = function () {
    var _a = react.useState(function () { return window.location.hash; }), hash = _a[0], setHash = _a[1];
    react.useEffect(function () {
        var onHashChange = function () { return setHash(window.location.hash); };
        window.addEventListener("hashchange", onHashChange);
        return function () { return window.removeEventListener("hashchange", onHashChange); };
    }, []);
    return hash;
};
/// Shows its children in the phone layout, at the phone's own width, while
/// `phone` is set. It stays mounted either way, so turning the phone does not
/// reset the page.
var PhonePage = function (props) {
    var phone = props.phone;
    useDeviceWidth(phone);
    // Dialogs are rendered outside this subtree, so the body is marked too.
    react.useEffect(function () {
        document.body.classList.toggle("phone-page", phone);
        return function () { return document.body.classList.remove("phone-page"); };
    }, [phone]);
    return (react.createElement(PhoneContext.Provider, { value: phone },
        react.createElement("div", { className: phone ? "phone" : undefined }, props.children)));
};
/// Top-level switch between the landing page (sign-in / join room), an
/// account page, the leaderboards and the in-room game view. Everything
/// shared (header messages, dark mode) lives here.
var Root = function () {
    var state = react.useContext(AppStateContext).state;
    var hash = useHash();
    var phone = usePhoneScreen();
    var accountUsername = accountRouteUsername(hash);
    var matchesUser = matchesRouteUser(hash);
    var _a = react.useState([]), previousHeaderMessages = _a[0], setPreviousHeaderMessages = _a[1];
    var _b = react.useState(state.headerMessages.length > 0), showHeaderMessages = _b[0], setShowHeaderMessages = _b[1];
    react.useEffect(function () {
        if (state.headerMessages.length > 0 &&
            (previousHeaderMessages.length !== state.headerMessages.length ||
                !previousHeaderMessages.every(function (m, i) { return state.headerMessages[i] === m; }))) {
            setShowHeaderMessages(true);
        }
        else if (state.headerMessages.length === 0) {
            setShowHeaderMessages(false);
        }
        setPreviousHeaderMessages(state.headerMessages);
    }, [state.headerMessages]);
    react.useEffect(function () {
        if (state.settings.darkMode) {
            document.body.classList.add("dark-mode");
        }
        else {
            document.body.classList.remove("dark-mode");
        }
        return function () {
            document.body.classList.remove("dark-mode");
        };
    }, [state.settings.darkMode]);
    var headerMessages = showHeaderMessages ? (react.createElement("div", { className: "header-message", onClick: function () { return setShowHeaderMessages(false); } }, state.headerMessages.map(function (msg, idx) { return (react.createElement("p", { key: idx }, msg)); }))) : null;
    var replayId = replayRouteId(hash);
    if (replayId !== null) {
        return (react.createElement("div", null,
            headerMessages,
            react.createElement(src_Replay, { id: replayId }),
            react.createElement("hr", null),
            react.createElement(src_Credits, null),
            react.createElement(src_TitleHandler, { playerName: state.name })));
    }
    if (isLeaderboardRoute(hash)) {
        return (react.createElement("div", null,
            headerMessages,
            react.createElement(src_Leaderboard, null),
            react.createElement("hr", null),
            react.createElement(src_Credits, null),
            react.createElement(src_TitleHandler, { playerName: state.name })));
    }
    if (matchesUser !== null) {
        return (react.createElement("div", null,
            headerMessages,
            react.createElement(src_Matches, { initialUser: matchesUser }),
            react.createElement("hr", null),
            react.createElement(src_Credits, null),
            react.createElement(src_TitleHandler, { playerName: state.name })));
    }
    if (accountUsername !== null) {
        return (react.createElement("div", null,
            headerMessages,
            react.createElement(src_AccountPage, { username: accountUsername }),
            react.createElement("hr", null),
            react.createElement(src_Credits, null),
            react.createElement(src_TitleHandler, { playerName: state.name })));
    }
    if (state.gameState !== null && state.roomName.length === 16) {
        if (state.connected) {
            return (react.createElement(PhonePage, { phone: phone },
                react.createElement(src_Game, { headerMessages: headerMessages })));
        }
        return (react.createElement(react.Fragment, null,
            react.createElement("p", null, "It looks like you got disconnected from the server, please refresh! If the game is still ongoing, you should be able to re-join with the same account and pick up where you left off.")));
    }
    else {
        return (react.createElement(PhonePage, { phone: phone },
            headerMessages,
            react.createElement(src_Landing, null),
            react.createElement("hr", null),
            react.createElement(src_Credits, null),
            react.createElement(src_TitleHandler, { playerName: state.name })));
    }
};
/* harmony default export */ const src_Root = (Root);

;// ./src/index.tsx
var src_extends = (undefined && undefined.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var src_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var src_generator = (undefined && undefined.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};









var WasmProvider = react.lazy(function () { return src_awaiter(void 0, void 0, void 0, function () { return src_generator(this, function (_a) {
    switch (_a.label) {
        case 0: return [4 /*yield*/, Promise.resolve(/* import() */).then(__webpack_require__.bind(__webpack_require__, 671))];
        case 1: return [2 /*return*/, _a.sent()];
    }
}); }); });
/// Minimal error boundary (replaces the Sentry one upstream used). Renders
/// `fallback` once anything below it throws during render.
var ErrorBoundary = /** @class */ (function (_super) {
    src_extends(ErrorBoundary, _super);
    function ErrorBoundary(props) {
        var _this = _super.call(this, props) || this;
        _this.state = { hasError: false };
        return _this;
    }
    ErrorBoundary.getDerivedStateFromError = function () {
        return { hasError: true };
    };
    ErrorBoundary.prototype.componentDidCatch = function (error, info) {
        console.error("Uncaught error in React tree:", error, info);
    };
    ErrorBoundary.prototype.render = function () {
        if (this.state.hasError) {
            return this.props.fallback;
        }
        return this.props.children;
    };
    return ErrorBoundary;
}(react.Component));
var bootstrap = function () {
    var root = document.getElementById("root");
    var fallback = (react.createElement(react.Fragment, null, "An error has occured, please try refreshing! If that doesn't resolve the issue, consider using the latest version of Mozilla Firefox or Google Chrome browsers."));
    lib_default().setAppElement(root);
    var root_ = (0,client.createRoot)(root);
    root_.render(react.createElement(ErrorBoundary, { fallback: fallback },
        react.createElement(react.Suspense, { fallback: "loading..." },
            react.createElement(WasmProvider, null,
                react.createElement(TimerProvider/* default */.A, null,
                    react.createElement(src_AppStateProvider, null,
                        react.createElement(AuthBootstrap, null),
                        react.createElement(src_WebsocketProvider, null,
                            react.createElement(ErrorBoundary, { fallback: fallback },
                                react.createElement(src_Root, null)))))))));
};
bootstrap();


/***/ }),

/***/ 9625:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   A: () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6540);
/* harmony import */ var _TimerProvider__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3904);


var Timeout = function (props) {
    var _a = react__WEBPACK_IMPORTED_MODULE_0__.useContext(_TimerProvider__WEBPACK_IMPORTED_MODULE_1__/* .TimerContext */ .P), setTimeout = _a.setTimeout, clearTimeout = _a.clearTimeout;
    react__WEBPACK_IMPORTED_MODULE_0__.useEffect(function () {
        var timeout = setTimeout(props.callback, props.timeout);
        return function () { return clearTimeout(timeout); };
    });
    return null;
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Timeout);


/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			loaded: false,
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Flag the module as loaded
/******/ 		module.loaded = true;
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/async module */
/******/ 	(() => {
/******/ 		var webpackQueues = typeof Symbol === "function" ? Symbol("webpack queues") : "__webpack_queues__";
/******/ 		var webpackExports = typeof Symbol === "function" ? Symbol("webpack exports") : "__webpack_exports__";
/******/ 		var webpackError = typeof Symbol === "function" ? Symbol("webpack error") : "__webpack_error__";
/******/ 		var resolveQueue = (queue) => {
/******/ 			if(queue && queue.d < 1) {
/******/ 				queue.d = 1;
/******/ 				queue.forEach((fn) => (fn.r--));
/******/ 				queue.forEach((fn) => (fn.r-- ? fn.r++ : fn()));
/******/ 			}
/******/ 		}
/******/ 		var wrapDeps = (deps) => (deps.map((dep) => {
/******/ 			if(dep !== null && typeof dep === "object") {
/******/ 				if(dep[webpackQueues]) return dep;
/******/ 				if(dep.then) {
/******/ 					var queue = [];
/******/ 					queue.d = 0;
/******/ 					dep.then((r) => {
/******/ 						obj[webpackExports] = r;
/******/ 						resolveQueue(queue);
/******/ 					}, (e) => {
/******/ 						obj[webpackError] = e;
/******/ 						resolveQueue(queue);
/******/ 					});
/******/ 					var obj = {};
/******/ 					obj[webpackQueues] = (fn) => (fn(queue));
/******/ 					return obj;
/******/ 				}
/******/ 			}
/******/ 			var ret = {};
/******/ 			ret[webpackQueues] = x => {};
/******/ 			ret[webpackExports] = dep;
/******/ 			return ret;
/******/ 		}));
/******/ 		__webpack_require__.a = (module, body, hasAwait) => {
/******/ 			var queue;
/******/ 			hasAwait && ((queue = []).d = -1);
/******/ 			var depQueues = new Set();
/******/ 			var exports = module.exports;
/******/ 			var currentDeps;
/******/ 			var outerResolve;
/******/ 			var reject;
/******/ 			var promise = new Promise((resolve, rej) => {
/******/ 				reject = rej;
/******/ 				outerResolve = resolve;
/******/ 			});
/******/ 			promise[webpackExports] = exports;
/******/ 			promise[webpackQueues] = (fn) => (queue && fn(queue), depQueues.forEach(fn), promise["catch"](x => {}));
/******/ 			module.exports = promise;
/******/ 			body((deps) => {
/******/ 				currentDeps = wrapDeps(deps);
/******/ 				var fn;
/******/ 				var getResult = () => (currentDeps.map((d) => {
/******/ 					if(d[webpackError]) throw d[webpackError];
/******/ 					return d[webpackExports];
/******/ 				}))
/******/ 				var promise = new Promise((resolve) => {
/******/ 					fn = () => (resolve(getResult));
/******/ 					fn.r = 0;
/******/ 					var fnQueue = (q) => (q !== queue && !depQueues.has(q) && (depQueues.add(q), q && !q.d && (fn.r++, q.push(fn))));
/******/ 					currentDeps.map((dep) => (dep[webpackQueues](fnQueue)));
/******/ 				});
/******/ 				return fn.r ? promise : getResult();
/******/ 			}, (err) => ((err ? reject(promise[webpackError] = err) : outerResolve(exports)), resolveQueue(queue)));
/******/ 			queue && queue.d < 0 && (queue.d = 0);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/create fake namespace object */
/******/ 	(() => {
/******/ 		var getProto = Object.getPrototypeOf ? (obj) => (Object.getPrototypeOf(obj)) : (obj) => (obj.__proto__);
/******/ 		var leafPrototypes;
/******/ 		// create a fake namespace object
/******/ 		// mode & 1: value is a module id, require it
/******/ 		// mode & 2: merge all properties of value into the ns
/******/ 		// mode & 4: return value when already ns object
/******/ 		// mode & 16: return value when it's Promise-like
/******/ 		// mode & 8|1: behave like require
/******/ 		__webpack_require__.t = function(value, mode) {
/******/ 			if(mode & 1) value = this(value);
/******/ 			if(mode & 8) return value;
/******/ 			if(typeof value === 'object' && value) {
/******/ 				if((mode & 4) && value.__esModule) return value;
/******/ 				if((mode & 16) && typeof value.then === 'function') return value;
/******/ 			}
/******/ 			var ns = Object.create(null);
/******/ 			__webpack_require__.r(ns);
/******/ 			var def = {};
/******/ 			leafPrototypes = leafPrototypes || [null, getProto({}), getProto([]), getProto(getProto)];
/******/ 			for(var current = mode & 2 && value; typeof current == 'object' && !~leafPrototypes.indexOf(current); current = getProto(current)) {
/******/ 				Object.getOwnPropertyNames(current).forEach((key) => (def[key] = () => (value[key])));
/******/ 			}
/******/ 			def['default'] = () => (value);
/******/ 			__webpack_require__.d(ns, def);
/******/ 			return ns;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/ensure chunk */
/******/ 	(() => {
/******/ 		__webpack_require__.f = {};
/******/ 		// This file contains only the entry chunk.
/******/ 		// The chunk loading function for additional chunks
/******/ 		__webpack_require__.e = (chunkId) => {
/******/ 			return Promise.all(Object.keys(__webpack_require__.f).reduce((promises, key) => {
/******/ 				__webpack_require__.f[key](chunkId, promises);
/******/ 				return promises;
/******/ 			}, []));
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/get javascript chunk filename */
/******/ 	(() => {
/******/ 		// This function allow to reference async chunks
/******/ 		__webpack_require__.u = (chunkId) => {
/******/ 			// return url for filenames based on template
/******/ 			return "" + (chunkId === 61 ? "playing-cards" : chunkId) + "." + {"61":"b9b315f899eab27828a7","410":"7affd7ce6f78fddd33f1","411":"dc4e21d665cb31c508e6"}[chunkId] + ".js";
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/get mini-css chunk filename */
/******/ 	(() => {
/******/ 		// This function allow to reference async chunks
/******/ 		__webpack_require__.miniCssF = (chunkId) => {
/******/ 			// return url for filenames based on template
/******/ 			return undefined;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/load script */
/******/ 	(() => {
/******/ 		var inProgress = {};
/******/ 		var dataWebpackPrefix = "shengji:";
/******/ 		// loadScript function to load a script via script tag
/******/ 		__webpack_require__.l = (url, done, key, chunkId) => {
/******/ 			if(inProgress[url]) { inProgress[url].push(done); return; }
/******/ 			var script, needAttach;
/******/ 			if(key !== undefined) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				for(var i = 0; i < scripts.length; i++) {
/******/ 					var s = scripts[i];
/******/ 					if(s.getAttribute("src") == url || s.getAttribute("data-webpack") == dataWebpackPrefix + key) { script = s; break; }
/******/ 				}
/******/ 			}
/******/ 			if(!script) {
/******/ 				needAttach = true;
/******/ 				script = document.createElement('script');
/******/ 		
/******/ 				script.charset = 'utf-8';
/******/ 				script.timeout = 120;
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				script.setAttribute("data-webpack", dataWebpackPrefix + key);
/******/ 		
/******/ 				script.src = url;
/******/ 			}
/******/ 			inProgress[url] = [done];
/******/ 			var onScriptComplete = (prev, event) => {
/******/ 				// avoid mem leaks in IE.
/******/ 				script.onerror = script.onload = null;
/******/ 				clearTimeout(timeout);
/******/ 				var doneFns = inProgress[url];
/******/ 				delete inProgress[url];
/******/ 				script.parentNode && script.parentNode.removeChild(script);
/******/ 				doneFns && doneFns.forEach((fn) => (fn(event)));
/******/ 				if(prev) return prev(event);
/******/ 			}
/******/ 			var timeout = setTimeout(onScriptComplete.bind(null, undefined, { type: 'timeout', target: script }), 120000);
/******/ 			script.onerror = onScriptComplete.bind(null, script.onerror);
/******/ 			script.onload = onScriptComplete.bind(null, script.onload);
/******/ 			needAttach && document.head.appendChild(script);
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/node module decorator */
/******/ 	(() => {
/******/ 		__webpack_require__.nmd = (module) => {
/******/ 			module.paths = [];
/******/ 			if (!module.children) module.children = [];
/******/ 			return module;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/wasm loading */
/******/ 	(() => {
/******/ 		__webpack_require__.v = (exports, wasmModuleId, wasmModuleHash, importsObj) => {
/******/ 		
/******/ 			var req = fetch(__webpack_require__.p + "" + wasmModuleHash + ".module.wasm");
/******/ 			var fallback = () => (req
/******/ 				.then((x) => (x.arrayBuffer()))
/******/ 				.then((bytes) => (WebAssembly.instantiate(bytes, importsObj)))
/******/ 				.then((res) => (Object.assign(exports, res.instance.exports))));
/******/ 			return req.then((res) => {
/******/ 				if (typeof WebAssembly.instantiateStreaming === "function") {
/******/ 		
/******/ 					return WebAssembly.instantiateStreaming(res, importsObj)
/******/ 						.then(
/******/ 							(res) => (Object.assign(exports, res.instance.exports)),
/******/ 							(e) => {
/******/ 								if(res.headers.get("Content-Type") !== "application/wasm") {
/******/ 									console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);
/******/ 									return fallback();
/******/ 								}
/******/ 								throw e;
/******/ 							}
/******/ 						);
/******/ 				}
/******/ 				return fallback();
/******/ 			});
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/publicPath */
/******/ 	(() => {
/******/ 		var scriptUrl;
/******/ 		if (__webpack_require__.g.importScripts) scriptUrl = __webpack_require__.g.location + "";
/******/ 		var document = __webpack_require__.g.document;
/******/ 		if (!scriptUrl && document) {
/******/ 			if (document.currentScript && document.currentScript.tagName.toUpperCase() === 'SCRIPT')
/******/ 				scriptUrl = document.currentScript.src;
/******/ 			if (!scriptUrl) {
/******/ 				var scripts = document.getElementsByTagName("script");
/******/ 				if(scripts.length) {
/******/ 					var i = scripts.length - 1;
/******/ 					while (i > -1 && (!scriptUrl || !/^http(s?):/.test(scriptUrl))) scriptUrl = scripts[i--].src;
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 		// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 		// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 		if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 		scriptUrl = scriptUrl.replace(/^blob:/, "").replace(/#.*$/, "").replace(/\?.*$/, "").replace(/\/[^\/]+$/, "/");
/******/ 		__webpack_require__.p = scriptUrl;
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			792: 0
/******/ 		};
/******/ 		
/******/ 		__webpack_require__.f.j = (chunkId, promises) => {
/******/ 				// JSONP chunk loading for javascript
/******/ 				var installedChunkData = __webpack_require__.o(installedChunks, chunkId) ? installedChunks[chunkId] : undefined;
/******/ 				if(installedChunkData !== 0) { // 0 means "already installed".
/******/ 		
/******/ 					// a Promise means "currently loading".
/******/ 					if(installedChunkData) {
/******/ 						promises.push(installedChunkData[2]);
/******/ 					} else {
/******/ 						if(true) { // all chunks have JS
/******/ 							// setup Promise in chunk cache
/******/ 							var promise = new Promise((resolve, reject) => (installedChunkData = installedChunks[chunkId] = [resolve, reject]));
/******/ 							promises.push(installedChunkData[2] = promise);
/******/ 		
/******/ 							// start chunk loading
/******/ 							var url = __webpack_require__.p + __webpack_require__.u(chunkId);
/******/ 							// create error before stack unwound to get useful stacktrace later
/******/ 							var error = new Error();
/******/ 							var loadingEnded = (event) => {
/******/ 								if(__webpack_require__.o(installedChunks, chunkId)) {
/******/ 									installedChunkData = installedChunks[chunkId];
/******/ 									if(installedChunkData !== 0) installedChunks[chunkId] = undefined;
/******/ 									if(installedChunkData) {
/******/ 										var errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 										var realSrc = event && event.target && event.target.src;
/******/ 										error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 										error.name = 'ChunkLoadError';
/******/ 										error.type = errorType;
/******/ 										error.request = realSrc;
/******/ 										installedChunkData[1](error);
/******/ 									}
/******/ 								}
/******/ 							};
/******/ 							__webpack_require__.l(url, loadingEnded, "chunk-" + chunkId, chunkId);
/******/ 						}
/******/ 					}
/******/ 				}
/******/ 		};
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = self["webpackChunkshengji"] = self["webpackChunkshengji"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, [999], () => (__webpack_require__(7909)))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
//# sourceMappingURL=main.efd211742023e1f2a758.js.map