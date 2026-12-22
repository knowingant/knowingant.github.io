import * as React from "react";
import classNames from "classnames";
import { Tooltip } from "react-tooltip";
import ReactModal from "react-modal";
import {
  PlayPhase,
  TrickFormat,
  Trick as TrickState,
  BombPolicy,
  Hands,
  TrickDrawPolicy,
  FoundViablePlay,
  TrickUnit,
  SuitGroup,
} from "./gen-types";
import Header from "./Header";
import Beeper from "./Beeper";
import Trump from "./Trump";
import Friends from "./Friends";
import Trick from "./Trick";
import Cards from "./Cards";
import Points, { ProgressBarDisplay } from "./Points";
import LabeledPlay from "./LabeledPlay";
import Autocounter from "./Autocounter";
import Players from "./Players";
import ArrayUtils from "./util/array";
import AutoPlayButton from "./AutoPlayButton";
import BeepButton from "./BeepButton";
import { WebsocketContext } from "./WebsocketProvider";
import { PhasePart, showsBoard, showsFooter, showsSeat } from "./phasePart";
import { SettingsContext } from "./AppStateProvider";
import { WatchContext } from "./WatchHand";
import { TrickBrowseContext } from "./trickBrowse";
import { useEngine } from "./useEngine";
import InlineCard from "./InlineCard";
import {
  prefillCardInfoCache,
  prefillExplainScoringCache,
} from "./util/cachePrefill";
import PhoneFrame from "./PhoneFrame";
import { usePhone } from "./phoneContext";

import type { JSX } from "react";

const contentStyle: React.CSSProperties = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
};

interface IProps {
  playPhase: PlayPhase;
  name: string;
  beepOnTurn: boolean;
  showLastTrick: boolean;
  unsetAutoPlayWhenWinnerChanges: boolean;
  showTrickInPlayerOrder: boolean;
  /// Which slice to render (default `all`), see `PhasePart`. The per-seat
  /// selection state stays local to each instance.
  part?: PhasePart;
}

const Play = (props: IProps): JSX.Element => {
  const { send } = React.useContext(WebsocketContext);
  const phone = usePhone();
  const settings = React.useContext(SettingsContext);
  const { choice: watchChoice } = React.useContext(WatchContext);
  const { trick: browsedTrick } = React.useContext(TrickBrowseContext);
  const [selected, setSelected] = React.useState<string[]>([]);
  // Every valid grouping of the selected cards (natural ones first) and the
  // one that will be played. A lead with one natural grouping is chosen
  // automatically; the rest can be picked from the list.
  const [grouping, setGrouping] = React.useState<FoundViablePlay[]>([]);
  const [chosen, setChosen] = React.useState<FoundViablePlay | null>(null);
  const [showMoreGroupings, setShowMoreGroupings] = React.useState(false);
  const engine = useEngine();
  const [lastPrefillTrump, setLastPrefillTrump] = React.useState<string | null>(
    null,
  );

  // Helper function to update selection and grouping
  const updateSelectionAndGrouping = async (
    newSelected: string[],
    trump: any,
    tractorRequirements: any,
  ) => {
    setSelected(newSelected);
    try {
      const plays = await engine.findViablePlays(
        trump,
        tractorRequirements,
        newSelected,
        true,
      );
      setGrouping(plays);
      const natural = plays.filter((p) => p.natural !== false);
      setChosen(natural.length === 1 ? natural[0] : null);
    } catch (error) {
      console.error("Error finding viable plays:", error);
      setGrouping([]);
      setChosen(null);
    }
  };

  const playCards = (): void => {
    // Only a lead needs its grouping chosen (it sets the trick's format).
    // When following, the format is already set and the server ignores the
    // hint, so cards that happen to group in more than one way (4 555 66 is
    // a triple, a pair and a single, or a tractor and two singles) must still
    // go out.
    const leading = playPhase.trick.played_cards.length === 0;
    if (leading && chosen === null) {
      return;
    }
    const hint = chosen ?? grouping[0] ?? null;
    send(
      hint !== null
        ? { Action: { PlayCardsWithHint: [selected, hint.grouping] } }
        : { Action: { PlayCards: selected } },
    );
    setSelected([]);
    setGrouping([]);
    setChosen(null);
    setShowMoreGroupings(false);
  };

  /// The cards of one unit of a grouping, for display.
  const unitCards = (u: TrickUnit): string[] =>
    "Repeated" in u
      ? Array<string>(u.Repeated.count).fill(u.Repeated.card.card)
      : u.Tractor.members.flatMap((m) =>
          Array<string>(u.Tractor.count).fill(m.card),
        );

  /// "AA + K (a pair and a single)".
  const describeGrouping = (g: FoundViablePlay): JSX.Element => (
    <>
      {g.grouping.map((u, ui) => (
        <React.Fragment key={ui}>
          {ui > 0 ? " + " : null}
          {unitCards(u).map((card, ci) => (
            <InlineCard card={card} key={ci} />
          ))}
        </React.Fragment>
      ))}{" "}
      <span className="auth-hint">({g.description})</span>
    </>
  );

  const sendEvent = (event: object) => () => send(event);
  const takeBackCards = sendEvent({ Action: "TakeBackCards" });
  const endTrick = sendEvent({ Action: "EndTrick" });
  const startNewGame = sendEvent({ Action: "StartNewGame" });

  const { playPhase } = props;

  // TODO: instead of telling who the player is by checking the name, pass in
  // the Player object
  let isSpectator = true;
  let currentPlayer = playPhase.propagated.players.find(
    (p) => p.name === props.name,
  );
  if (currentPlayer === undefined) {
    currentPlayer = playPhase.propagated.observers.find(
      (p) => p.name === props.name,
    );
  } else {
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
  React.useEffect(() => {
    const trumpKey = JSON.stringify(playPhase.trump);

    // Only prefill if trump has changed
    if (trumpKey !== lastPrefillTrump) {
      // Trump changed, prefill caches
      setLastPrefillTrump(trumpKey);

      // Prefill card info cache for all cards with the new trump
      prefillCardInfoCache(engine, playPhase.trump).catch((error) => {
        console.error("Failed to prefill card info cache:", error);
      });

      // Prefill explainScoring cache
      if (playPhase.propagated.game_scoring_parameters && playPhase.decks) {
        prefillExplainScoringCache(
          engine,
          playPhase.propagated.game_scoring_parameters,
          playPhase.decks,
        ).catch((error) => {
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

  React.useEffect(() => {
    // When the hands change, our `selected` cards may become invalid, since we
    // could have raced and selected cards that we just played.
    //
    // In that case, let's fix the selected cards.
    const hand =
      currentPlayer.id in playPhase.hands.hands
        ? { ...playPhase.hands.hands[currentPlayer.id] }
        : {};
    selected.forEach((card) => {
      if (card in hand) {
        hand[card] = hand[card] - 1;
      } else {
        hand[card] = -1;
      }
    });

    const toRemove = Object.entries(hand)
      .filter((x) => x[1] < 0)
      .map((x) => x[0]);

    const newSelected = ArrayUtils.minus(selected, toRemove);

    if (toRemove.length > 0) {
      updateSelectionAndGrouping(
        newSelected,
        playPhase.trump,
        playPhase.propagated.tractor_requirements!,
      );
    }
  }, [playPhase.hands.hands, currentPlayer.id, selected]);

  const nextPlayer = playPhase.trick.player_queue[0];
  const lastPlay =
    playPhase.trick.played_cards[playPhase.trick.played_cards.length - 1];
  const naturalGroupings = grouping.filter((g) => g.natural !== false);
  const otherGroupings = grouping.filter((g) => g.natural === false);

  const [canPlay, setCanPlay] = React.useState(false);

  React.useEffect(() => {
    if (!isSpectator && selected.length > 0) {
      engine
        .canPlayCards({
          trick: playPhase.trick,
          id: currentPlayer!.id,
          hands: playPhase.hands,
          cards: selected,
          trick_draw_policy: playPhase.propagated.trick_draw_policy!,
        })
        .then((playable) => {
          // In order to play the first trick, the grouping must be disambiguated!
          if (lastPlay === undefined) {
            playable = playable && chosen !== null;
          }
          playable = playable && !playPhase.game_ended_early;
          setCanPlay(playable);
        })
        .catch((error) => {
          console.error("Error checking if cards can be played:", error);
          setCanPlay(false);
        });
    } else {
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

  const isCurrentPlayerTurn = currentPlayer.id === nextPlayer;
  const canTakeBack =
    lastPlay !== undefined &&
    currentPlayer.id === lastPlay.id &&
    !playPhase.game_ended_early;

  const shouldBeBeeping =
    props.beepOnTurn && isCurrentPlayerTurn && !playPhase.game_ended_early;

  const remainingCardsInHands = ArrayUtils.sum(
    Object.values(playPhase.hands.hands).map((playerHand) =>
      ArrayUtils.sum(Object.values(playerHand)),
    ),
  );

  const noCardsLeft =
    remainingCardsInHands === 0 && playPhase.trick.played_cards.length === 0;

  const canFinish = noCardsLeft || playPhase.game_ended_early;

  const landlordSuffix =
    playPhase.propagated.landlord_emoji !== undefined &&
    playPhase.propagated.landlord_emoji !== null &&
    playPhase.propagated.landlord_emoji !== ""
      ? playPhase.propagated.landlord_emoji
      : "(当庄)";

  const landlordTeamSize = playPhase.landlords_team.length;
  let configFriendTeamSize = 0;
  let smallerTeamSize = false;
  if (playPhase.game_mode !== "Tractor") {
    configFriendTeamSize =
      playPhase.game_mode.FindingFriends.num_friends != null
        ? playPhase.game_mode.FindingFriends.num_friends + 1
        : playPhase.propagated.players.length / 2;
    smallerTeamSize = landlordTeamSize < configFriendTeamSize;
  }

  // For now, return unsorted cards since sortAndGroupCards needs to be async
  // This function is used in rendering and needs refactoring to handle async
  const getCardsFromHand = (pid: number): SuitGroup[] => {
    const cardsInHand =
      pid in playPhase.hands.hands
        ? Object.entries(playPhase.hands.hands[pid]).flatMap(([c, ct]) =>
            Array(ct).fill(c),
          )
        : [];
    // TODO: Make this async or cache the sorted results
    // For now, return all cards in a single group
    return cardsInHand.length > 0
      ? [
          {
            suit: null as any, // Will be replaced when async is properly handled
            cards: cardsInHand,
          },
        ]
      : [];
  };

  const board = showsBoard(props.part);
  const seat = showsSeat(props.part);
  const footer = showsFooter(props.part);

  const boardNotes = (
    <>
      <Friends gameMode={playPhase.game_mode} showPlayed={true} />
      {playPhase.removed_cards!.length > 0 ? (
        <p>
          Note:{" "}
          {playPhase.removed_cards!.map((c) => (
            <InlineCard key={c} card={c} />
          ))}{" "}
          have been removed from the deck
        </p>
      ) : null}
    </>
  );
  const pointsBarUI = (
    <ProgressBarDisplay
      points={playPhase.points}
      penalties={playPhase.penalties}
      decks={playPhase.decks!}
      trump={playPhase.trump}
      players={playPhase.propagated.players}
      landlordTeam={playPhase.landlords_team}
      landlord={playPhase.landlord}
      hideLandlordPoints={playPhase.propagated.hide_landlord_points!}
      gameScoringParameters={playPhase.propagated.game_scoring_parameters!}
      smallerTeamSize={smallerTeamSize}
    />
  );
  const trickUI = (
    <Trick
      trick={browsedTrick ?? playPhase.trick}
      players={playPhase.propagated.players}
      landlord={playPhase.landlord}
      landlord_suffix={landlordSuffix}
      landlords_team={playPhase.landlords_team}
      next={browsedTrick !== null ? null : nextPlayer}
      name={props.name}
      showTrickInPlayerOrder={props.showTrickInPlayerOrder}
    />
  );
  const endedNote = (
    <p className="game-ended-early">
      The remaining cards can&apos;t change the result, so this round is over
    </p>
  );
  const remainingUI = (
    <div>
      <p>Cards remaining (that were not played):</p>
      {playPhase.propagated.players.map((p) => (
        <LabeledPlay
          key={p.id}
          trump={playPhase.trump}
          label={p.name}
          cards={getCardsFromHand(p.id).flatMap((g) => g.cards)}
        />
      ))}
    </div>
  );
  const autoPlayUI = (
    <AutoPlayButton
      cards={selected}
      onSubmit={playCards}
      playDescription={
        chosen !== null && lastPlay === undefined ? chosen.description : null
      }
      canSubmit={canPlay!}
      currentWinner={playPhase.trick.current_winner!}
      unsetAutoPlayWhenWinnerChanges={props.unsetAutoPlayWhenWinnerChanges}
      isCurrentPlayerTurn={isCurrentPlayerTurn}
    />
  );
  const helperUI = (
    <>
      {!isSpectator &&
      playPhase.trick.player_queue.includes(currentPlayer.id) ? (
        <TrickFormatHelper
          format={playPhase.trick.trick_format ?? null}
          trick={playPhase.trick}
          bombPolicy={playPhase.propagated.bomb_policy ?? "NoBombs"}
          hands={playPhase.hands}
          playerId={currentPlayer.id}
          trickDrawPolicy={playPhase.propagated.trick_draw_policy!}
          setSelected={(newSelected) => {
            updateSelectionAndGrouping(
              newSelected,
              playPhase.trump,
              playPhase.propagated.tractor_requirements!,
            );
          }}
        />
      ) : null}
    </>
  );
  const groupingsUI = (
    <>
      {lastPlay === undefined && isCurrentPlayerTurn && grouping.length > 1 && (
        <div className="groupings">
          {naturalGroupings.length > 1 && chosen === null && (
            <>
              <p>Select interpretation:</p>
              {naturalGroupings.map((g, gidx) => (
                <button
                  key={gidx}
                  onClick={(evt) => {
                    evt.preventDefault();
                    setChosen(g);
                  }}
                  className="big"
                >
                  {describeGrouping(g)}
                </button>
              ))}
            </>
          )}
          {otherGroupings.length > 0 && (
            <p>
              <a
                href={window.location.href}
                onClick={(evt) => {
                  evt.preventDefault();
                  setShowMoreGroupings(!showMoreGroupings);
                }}
              >
                {showMoreGroupings
                  ? "Hide other groupings"
                  : "Other ways to throw"}
              </a>
            </p>
          )}
          {showMoreGroupings && (
            <div className="other-groupings">
              {[...naturalGroupings, ...otherGroupings].map((g, gidx) => (
                <button
                  key={gidx}
                  onClick={(evt) => {
                    evt.preventDefault();
                    setChosen(g);
                  }}
                  className={classNames("normal", {
                    "grouping-chosen": chosen === g,
                  })}
                >
                  {describeGrouping(g)}
                </button>
              ))}
            </div>
          )}
          {chosen !== null && chosen.natural === false && (
            <p>Playing as {describeGrouping(chosen)}</p>
          )}
        </div>
      )}
    </>
  );
  const handUI = (
    <Cards
      hands={playPhase.hands}
      playerId={currentPlayer.id}
      trump={playPhase.trump}
      selectedCards={selected}
      onSelect={(newSelected) => {
        updateSelectionAndGrouping(
          newSelected,
          playPhase.trump,
          playPhase.propagated.tractor_requirements!,
        );
      }}
      notifyEmpty={isCurrentPlayerTurn}
    />
  );
  const footerUI = (
    <>
      {!(isSpectator && watchChoice.hideCounter) && (
        <Autocounter groups={playPhase.unseen} />
      )}
      {playPhase.last_trick !== undefined &&
      playPhase.last_trick !== null &&
      props.showLastTrick ? (
        <div>
          <p>Previous trick</p>
          <Trick
            trick={playPhase.last_trick}
            players={playPhase.propagated.players}
            landlord={playPhase.landlord}
            landlord_suffix={landlordSuffix}
            landlords_team={playPhase.landlords_team}
            name={props.name}
            showTrickInPlayerOrder={props.showTrickInPlayerOrder}
          />
        </div>
      ) : null}
      {playPhase.propagated.game_scoring_parameters ? (
        <Points
          points={playPhase.points}
          penalties={playPhase.penalties}
          decks={playPhase.decks || []}
          players={playPhase.propagated.players}
          landlordTeam={playPhase.landlords_team}
          landlord={playPhase.landlord}
          trump={playPhase.trump}
          hideLandlordPoints={
            playPhase.propagated.hide_landlord_points || false
          }
          gameScoringParameters={playPhase.propagated.game_scoring_parameters}
          smallerTeamSize={smallerTeamSize}
        />
      ) : null}
      <LabeledPlay
        trump={playPhase.trump}
        className="kitty"
        cards={playPhase.kitty}
        label="底牌"
      />
    </>
  );

  if (phone) {
    const finishTrick =
      playPhase.trick.player_queue.length === 0 && !playPhase.game_ended_early;
    return (
      <PhoneFrame
        title="Trick"
        more={footerUI}
        actions={
          isSpectator ? undefined : (
            <>
              {groupingsUI}
              {canFinish ? (
                <button className="big phone-main" onClick={startNewGame}>
                  Finish game
                </button>
              ) : finishTrick ? (
                <button className="big phone-main" onClick={endTrick}>
                  Finish trick
                </button>
              ) : (
                <>
                  {autoPlayUI}
                  {helperUI}
                </>
              )}
              {canTakeBack &&
              playPhase.propagated.play_takeback_policy ===
                "AllowPlayTakeback" ? (
                <button className="big" onClick={takeBackCards}>
                  Take back last play
                </button>
              ) : null}
            </>
          )
        }
        hand={isSpectator || canFinish ? undefined : handUI}
      >
        {shouldBeBeeping ? <Beeper /> : null}
        {boardNotes}
        {settings.showPointsAboveGame && (
          <div className="phone-points-bar">{pointsBarUI}</div>
        )}
        {trickUI}
        {playPhase.game_ended_early && endedNote}
        {canFinish && !noCardsLeft && remainingUI}
      </PhoneFrame>
    );
  }

  return (
    <div>
      {shouldBeBeeping && seat ? <Beeper /> : null}
      {board && (
        <>
          <Header
            gameMode={playPhase.propagated.game_mode}
            chatLink={playPhase.propagated.chat_link}
          />
          <Players
            players={playPhase.propagated.players}
            observers={playPhase.propagated.observers}
            landlord={playPhase.landlord}
            landlords_team={playPhase.landlords_team}
            name={props.name}
            next={nextPlayer}
          />
          <Trump trump={playPhase.trump} />
          {boardNotes}
          {settings.showPointsAboveGame && pointsBarUI}
          <div
            className={classNames({ "trick-browsing": browsedTrick !== null })}
          >
            {trickUI}
          </div>
        </>
      )}
      {seat && (
        <>
          {autoPlayUI}
          {playPhase.propagated.play_takeback_policy ===
            "AllowPlayTakeback" && (
            <button
              className="big"
              onClick={takeBackCards}
              disabled={!canTakeBack}
            >
              Take back last play
            </button>
          )}
          <button
            className="big"
            onClick={endTrick}
            disabled={
              playPhase.trick.player_queue.length > 0 ||
              playPhase.game_ended_early
            }
          >
            Finish trick
          </button>
        </>
      )}
      {board && playPhase.game_ended_early && endedNote}
      {seat && (
        <>
          {canFinish && (
            <button className="big" onClick={startNewGame}>
              Finish game
            </button>
          )}
          <BeepButton />
        </>
      )}
      {footer && canFinish && !noCardsLeft && remainingUI}
      {seat && !canFinish && (
        <>
          {helperUI}
          {groupingsUI}
          {handUI}
        </>
      )}
      {footer && footerUI}
    </div>
  );
};

const HelperContents = (props: {
  format: TrickFormat;
  hands: Hands;
  playerId: number;
  trickDrawPolicy: TrickDrawPolicy;
  setSelected: (selected: string[]) => void;
}): JSX.Element => {
  const engine = useEngine();
  const [decomp, setDecomp] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState<boolean>(true);

  React.useEffect(() => {
    let cancelled = false;
    setLoading(true);

    engine
      .decomposeTrickFormat({
        trick_format: props.format,
        hands: props.hands,
        player_id: props.playerId,
        trick_draw_policy: props.trickDrawPolicy,
      })
      .then((result) => {
        if (!cancelled) {
          setDecomp(result);
          setLoading(false);
        }
      })
      .catch((error) => {
        console.error("Error decomposing trick format:", error);
        if (!cancelled) {
          setDecomp([]);
          setLoading(false);
        }
      });

    return () => {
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
    return <div>Loading...</div>;
  }

  if (props.format.is_rainbow) {
    const rainbows = decomp.filter((d) => d.playable.length > 0);
    return (
      <>
        <p>
          <strong>🌈 Rainbow trick!</strong> The leader played cards all of the
          same rank spanning at least 4 suits.
        </p>
        <p>
          If you have a <em>rainbow</em> — the same number of cards as the
          trick, all of the same rank — you <strong>must</strong> play one.
        </p>
        <p>
          The highest-rank rainbow wins. If no follower plays a rainbow, the
          leader wins.
        </p>
        {rainbows.length > 0 ? (
          <>
            <p>You can play:</p>
            <ul>
              {rainbows.map((r, idx) => (
                <li key={idx}>
                  <span
                    style={{ cursor: "pointer" }}
                    onClick={() => props.setSelected(r.playable)}
                  >
                    {r.playable.map((c: string, cidx: number) => (
                      <InlineCard key={cidx} card={c} />
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p>You have no rainbow — you may play any cards.</p>
        )}
      </>
    );
  }

  if (decomp.length === 0) {
    return <div>Unable to analyze format</div>;
  }

  const trickSuit = props.format.suit;
  const bestMatch = decomp.findIndex((d) => d.playable.length > 0);
  const modalContents = (
    <>
      <p>
        In order to win, you have to play {decomp[0].description} in {trickSuit}
      </p>
      {decomp[0].playable.length > 0 && (
        <p>
          It looks like you are able to match this format, e.g. with{" "}
          <span
            style={{ cursor: "pointer" }}
            onClick={() => props.setSelected(decomp[0].playable)}
          >
            {decomp[0].playable.map((c: string, cidx: number) => (
              <InlineCard key={cidx} card={c} />
            ))}
          </span>
        </p>
      )}

      {decomp.length > 1 && props.trickDrawPolicy !== "NoFormatBasedDraw" && (
        <>
          <p>
            If you can&apos;t play that, but you <em>can</em> play one of the
            following, you have to play it
          </p>
          <ol>
            {decomp.slice(1).map((d, idx) => (
              <li
                key={idx}
                style={{
                  fontWeight: idx === bestMatch - 1 ? "bold" : "normal",
                }}
              >
                {d.description} in {trickSuit}
                {idx === bestMatch - 1 && (
                  <>
                    {" "}
                    <span
                      style={{ cursor: "pointer" }}
                      onClick={() => props.setSelected(d.playable)}
                    >
                      (for example:{" "}
                      {d.playable.map((c: string, cidx: number) => (
                        <InlineCard key={cidx} card={c} />
                      ))}
                      )
                    </span>
                  </>
                )}
              </li>
            ))}
          </ol>
        </>
      )}
      <p
        style={{
          fontWeight: bestMatch < 0 ? "bold" : "normal",
        }}
      >
        Otherwise, you have to play as many {trickSuit} as you can. The
        remaining cards can be anything.
      </p>
      {trickSuit !== "Trump" && (
        <p>
          If you have no cards in {trickSuit}, you can play{" "}
          {decomp[0].description} in Trump to potentially win the trick.
        </p>
      )}
    </>
  );

  return modalContents;
};

const TrickFormatHelper = (props: {
  format: TrickFormat | null;
  trick: TrickState;
  bombPolicy: BombPolicy;
  hands: Hands;
  playerId: number;
  trickDrawPolicy: TrickDrawPolicy;
  setSelected: (selected: string[]) => void;
}): JSX.Element => {
  const engine = useEngine();
  const [modalOpen, setModalOpen] = React.useState<boolean>(false);
  const [message, setMessage] = React.useState<string>("");
  const [isLoading, setIsLoading] = React.useState<boolean>(false);

  React.useEffect(() => {
    setMessage("");
  }, [props.hands]);

  const format = props.format;
  return (
    <>
      {format !== null && (
        <>
          <Tooltip id="helpTip" place="top" />
          <button
            data-tooltip-id="helpTip"
            data-tooltip-content="Get help on what you can play"
            className="big"
            onClick={(evt) => {
              evt.preventDefault();
              setModalOpen(true);
            }}
          >
            ?
          </button>
        </>
      )}
      <Tooltip id="suggestTip" place="top" />
      <button
        data-tooltip-id="suggestTip"
        data-tooltip-content="Suggest a play"
        className="big"
        disabled={isLoading}
        onClick={async (evt) => {
          evt.preventDefault();
          setIsLoading(true);
          try {
            const { cards } = await engine.suggestPlay({
              trick: props.trick,
              hands: props.hands,
              player_id: props.playerId,
              trick_draw_policy: props.trickDrawPolicy,
              bomb_policy: props.bombPolicy,
              suit_choice: Math.floor(Math.random() * 1000),
            });
            if (cards !== null && cards !== undefined && cards.length > 0) {
              props.setSelected(cards);
              setMessage("success");
              setTimeout(() => setMessage(""), 500);
            } else {
              setMessage("cannot suggest a play");
              setTimeout(() => setMessage(""), 2000);
            }
          } catch (error) {
            console.error("Error getting play suggestion:", error);
            setMessage("error suggesting play");
            setTimeout(() => setMessage(""), 2000);
          } finally {
            setIsLoading(false);
          }
        }}
      >
        {isLoading ? "..." : "✨"}
      </button>
      <span style={{ color: "red" }} onClick={() => setMessage("")}>
        {message}
      </span>
      <ReactModal
        isOpen={modalOpen}
        onRequestClose={() => setModalOpen(false)}
        shouldCloseOnOverlayClick
        shouldCloseOnEsc
        style={{ content: contentStyle }}
      >
        {modalOpen && format !== null && (
          <HelperContents
            format={format}
            hands={props.hands}
            playerId={props.playerId}
            trickDrawPolicy={props.trickDrawPolicy}
            setSelected={(sel) => {
              props.setSelected(sel);
              setModalOpen(false);
            }}
          />
        )}
      </ReactModal>
    </>
  );
};

export default Play;
