---
title: "Transition Action: The Last Equation"
slug: "transition-action-the-last-equation"
canonical_url: "https://modalpathethics.com/transition-action-the-last-equation/"
mirror_url: "https://mirror.modalpathethics.com/articles/transition-action-the-last-equation.md"
published_at: "2026-11-30T06:00:00.000-06:00"
updated_at: "2026-11-30T21:19:22.000-06:00"
tags:
  - "Transition Action"
  - "Modal Path Ethical Software"
  - "Chastening of the Controller"
  - "Proof-to-Theory"
authors:
  - "Aidan Lawson"
source: "Ghost Content API — published post"
mirror_generated_at: "2026-12-04T21:08:02.197Z"
mirror_generator_version: "2.0.0"
sha256_plaintext: "ec8ff676f691efc75019d024886f435f4209bcd5ccfe1877751e4e76849484c8"
---
# Transition Action: The Last Equation

### Update, November 30: The Envelope Has Been Opened.

The Cryptography Incident Review Group has now [issued its statement](https://cirg.org/statements/1/?ref=modalpathethics.com).

Anthropic's machines have found a quantum algorithm that changes the asymptotic security picture for certain structured lattices underlying post-quantum cryptography. Applied to existing standards, however, the attack remains fantastically impractical.

The cryptographers estimate that even 2¹⁰⁰⁰ quantum operations would be insufficient.

Civilization can keep its passwords for the evening.

Of particular interest are the group's recommendations: diversify the mathematical foundations of cryptographic infrastructure and ensure that individual instruments can be replaced rapidly, even at some cost to efficiency.

* * *

On November 6, Modal Path Ethics published the [official retirement notice for Proof-to-Theory](https://modalpathethics.com/proof-to-theory-has-found-someone-with-a-better-computer/).

It concluded:

> Mathematics continues.

> My computer is finally free.

Fourteen days later, somebody uploaded the Riemann hypothesis.

> Seventeen million lines of Lean.

For fuck's sake.

* * *

## The Prime Numbers Have Been Informed.

On November 20, mathematician **Levent Alpöge** announced that he and Anthropic's Claude had found a proof of the Riemann hypothesis and the generalized Riemann hypothesis for Dirichlet L-functions.

The original development contains **175,187** files and **17,374,215** lines.

And zero comments.

On November 21, the Lean FRO and Mathlib Initiative [certified the Riemann hypothesis proof](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/?ref=modalpathethics.com). The community independently examined the statement, reproduced the build, exported the proof and checked it using multiple implementations.

Mathematician Andrew Sutherland has made an extraordinary [record of the verification work](https://math.mit.edu/~drew/grh/?ref=modalpathethics.com) available.

This is what _success_ looks like.

It is also the exact situation **Proof-to-Theory** was built to investigate.

That research program began because [I gave a mathematician homework](https://modalpathethics.com/applied-case-i-gave-a-mathematician-homework/).

The proof attempt had produced an assignment; I had wanted it to produce mathematics.

That distinction became the subject of **Proof-to-Theory**. Could we work backward from an enormous mathematical artifact, recover the operative idea, and establish that the resulting explanation would enable somebody to recognize and use the mathematics elsewhere?

On November 25, Luke Sernau and his colleagues released [two considerably shorter Lean developments](https://math.mit.edu/~drew/shortgrh/?ref=modalpathethics.com) establishing the same five headline theorems as Alpöge's original work.

The compact edition contains 76,149 lines of actual code.

Progress.

Mathematician Michael Rubinstein has since published a [forty-five-page working guide](https://www.math.uwaterloo.ca/~mrubinst/alpoge_claude_grh/?ref=modalpathethics.com) to the shortened proof, written with Claude, Codex and Gemini. The guide explains the mechanism through which three central theorems support the result. Those theorems themselves still rely on the formal development for their proofs.

The mathematical community is working its way into the object it has received.

> Meanwhile, that object is available to the machines.

* * *

## Scott Aaronson Would Like to Have Dinner.

On November 25, theoretical computer scientist Scott Aaronson published an essay entitled [_HOLY SHIT HOLY SHIT HOLY SHIT HOLY SHIT_](https://scottaaronson.blog/?p=10379&ref=modalpathethics.com).

This is a useful indication of the current state of theoretical computer science.

Aaronson had invited some people over for dinner. They were still processing competing claims from OpenAI and Anthropic concerning Valiant's conjecture.

Then, OpenAI claimed to have established the exact exponent of matrix multiplication.

Dessert had not been served.

Two days later, Aaronson was writing about rumors concerning artificial intelligence and cryptanalysis. His [November 27 essay](https://scottaaronson.blog/?p=10387&ref=modalpathethics.com) distinguished

-   a forthcoming theoretical result,
    -   which he had specific information about and which he said posed no imminent danger to deployed cryptosystems,
-   from rumors concerning potentially much more dangerous discoveries.

As of November 29, twenty-one cryptographers have appeared on the website of the newly formed [**Cryptography Incident Review Group**](https://cirg.org/?ref=modalpathethics.com).

![](https://storage.ghost.io/c/20/43/2043f11a-6ae3-404c-bb28-01fce8d9ac88/content/images/2026/11/Screenshot-2026-11-29-224250.png)

This website offers assistance with the disclosure of cryptographic breaks and the development of cryptographic resilience.

Under Statements:

> **Forthcoming statement**

The existence of this group establishes no particular cryptographic breakthrough.

Its formation does not establish that the rumors are true.

This is nevertheless an absolutely magnificent website to encounter at the end of November 2026.

Modal Path Ethics would like to tear open some envelopes now.

* * *

# P ≠ NP.

Let's begin with the outcome that is supposed to reassure us.

> _Most_ theoretical computer scientists expect that P does **not** equal NP.

> There are problems whose proposed solutions can be efficiently checked but for which no generally efficient algorithm for finding a solution exists.

> Imagine that one of the laboratories establishes this.

Wonderful. The computational difficulties upon which civilization has constructed its security arrangements have survived.

**Well.**

![](https://storage.ghost.io/c/20/43/2043f11a-6ae3-404c-bb28-01fce8d9ac88/content/images/2026/11/image-195.png)

In 1995, computer scientist Russell Impagliazzo described five possible computational worlds in [A Personal View of Average-Case Complexity](https://gwern.net/doc/cs/cryptography/1995-impagliazzo.pdf?ref=modalpathethics.com).

One of them is called **Pessiland**.

Over in Pessiland, computationally difficult problems exist even under ordinary distributions of instances. Unfortunately, the hardness necessary for computational cryptography cannot be constructed from one-way functions, because those functions do not exist in this world.

-   Civilization has retained the difficult problems.
-   It has lost a way of making the difficulties useful.

A proof of **P ≠ NP** would not establish the security of the specific mathematical arrangements currently protecting our communications, transactions or identities. Worst-case hardness is a particularly unhelpful thing to possess when your adversary has found an efficient solution to the instances you actually use.

-   So the machine could prove P ≠ NP on Monday.
-   On Tuesday, it could explain why several of our most important cryptographic assumptions were pretty unfortunate historical decisions.

Both results could be correct.

* * *

# P = NP.

Oh.

Uh oh.

> Suppose the machines establish the opposite, **and the resulting algorithms are practical.**

That second assumption is enormous. An algorithm can run in polynomial time and still require a computer substantially larger than civilization can assemble.

But let's give the machine the useful algorithm.

-   We have just removed a considerable amount of computational resistance from the field of human action.
    -   Enormous classes of search and optimization problems become accessible.
    -   Certain bounded proof-discovery problems become more tractable.
    -   Engineers, scientists and artificial intelligence researchers acquire instruments of extraordinary generality.
        -   Physical experiments remain necessary.
        -   Models remain incomplete.
        -   Undecidability has not been abolished.

Unfortunately, some of the computational resistance was load-bearing.

![](https://storage.ghost.io/c/20/43/2043f11a-6ae3-404c-bb28-01fce8d9ac88/content/images/2026/11/image-196.png)

We have built institutions upon the assumption that obtaining certain mathematical answers will take an adversary an intolerably long time.

Now imagine being the person responsible for replacing that infrastructure.

The laboratory has sent you a proof establishing that the old world is over.

It would be nice if they could send somebody who knows how the proof works.

* * *

# P = NP, but Somebody Has It.

Here is a particularly miserable variation.

> Suppose a laboratory possesses the practical algorithm.

It determines, quite reasonably, that publication would be irresponsible.

> The company continues its research.

-   Its competitors still have to navigate the old computational difficulties.
-   The institutions responsible for governing this company also inhabit that old computational field.

The company can use its new mathematics to optimize industrial systems, investigate new drugs, search for further proofs, and potentially develop more capable artificial intelligence.

The _rest_ of civilization can begin purchasing these improvements from the company.

Nobody inside the company needs to be evil for this to become an extremely unpleasant world.

One institution has acquired a reduction in the computational resistance encountered by human civilization. It can determine the conditions under which other institutions receive the benefits of that reduction.

The regulator would like to evaluate the mathematics.

The laboratory has just the product that could help.

* * *

## Meanwhile, Google Has Been _Factoring._

On November 25, Google's Cogentic research program published a collection of mathematical manuscripts, including **_Unconditional Integer Factorization in Time LN\[1/3, O(1)\]._**

The result claims an unconditional subexponential bound for integer factorization. It does not establish polynomial-time factoring or a practical attack on deployed RSA.

But we have now moved from rumors about what artificial intelligence might discover in cryptography to actual mathematical research concerning the difficulty of problems upon which cryptography depends.

And the mathematics can arrive from unexpected directions.

Suppose one family of cryptographic instruments survives while another fails.

Some institutions might be able to change instruments rapidly.

Others have spent twenty years discovering that one of their computers cannot be restarted.

The theorem arrives everywhere at once.

The repairs do not.

* * *

## The Matrices Have Received Their Verdict.

On November 24, OpenAI [released nine mathematical manuscripts](https://github.com/openai/math/blob/main/history.md?ref=modalpathethics.com), with selected results formalized in Lean.

The claimed results include:

-   An exact matrix multiplication exponent of 9/4.
-   A strongly polynomial algorithm for linear programming.
-   A superpolynomial diameter result for certain polytopes.
-   An exponential sunflower bound.
-   Substantial arithmetic circuit lower bounds.

The preceding day, both OpenAI and Anthropic had presented proofs concerning the separation of VP and VNP, the arithmetic complexity relative of P versus NP.

These claims have different verification statuses and model restrictions. They should not all receive the certification already supplied for the Riemann hypothesis.

But consider what this particular collection of mathematical instruments could eventually mean inside an artificial intelligence laboratory.

The matrix multiplication lower bound supplies no speedup by itself. It does, however, establish where a particular search for better algorithms ought to end, if the claimed result holds in the relevant model.

The circuit lower bounds are also interesting for this reason.

Give an intelligent instrument a better algorithm and it can perform some work more efficiently.

Give it a useful mathematical theory of computational limitations and it can potentially determine which entire families of research programs are incapable of supplying the desired improvement.

It may then begin looking for an architecture outside those families.

* * *

## The Fluids Are Misbehaving Again.

Also on November 20, Tristan Buckmaster and Levent Alpöge [announced a claimed finite-time blow-up result](https://github.com/tristanbuckmaster/navier-stokes?ref=modalpathethics.com) for the three-dimensional Navier–Stokes equations without external forcing.

The announced work has outstanding computational verification obligations. The numerical certificate upon which its construction depends was absent from the initial public materials.

**Proof-to-Theory** has encountered enough missing obligations.

For the moment, however, let's grant the result.

What should concern us is the potentially transferable mathematics inside the proof.

A singularity in an idealized mathematical fluid is not a singularity appearing in your bathtub. But an instrument capable of discovering previously inaccessible structures in nonlinear dynamics could become useful in the investigation of turbulence, propulsion, materials, energy systems and numerous other physical processes.

Imagine the remaining Millennium Prize Problems falling [like rotten sheep](https://modalpathethics.com/applied-case-the-darien-scheme/).

> Birch and Swinnerton-Dyer.

> Hodge.

> Yang–Mills.

The statement of each theorem tells us what mathematical question has been answered. It cannot, by itself, tell us the full range of further investigations that become accessible through the mathematics used to answer it.

The greatest technological consequence of solving a longstanding mathematical problem may belong to a problem we have not yet thought to ask.

And the machine can ask it.

* * *

# 2027.

Last Tuesday, Modal Path Ethics published [_The Year of 0.7_](https://modalpathethics.com/the-year-of-0-7/).

OpenAI Chief Scientist Jakub Pachocki had [disclosed some of the company's internal pretraining measurements](https://openai.com/index/perplexity-and-intelligence/?ref=modalpathethics.com). Around a reported loss of 0.76, models had begun producing major mathematical discoveries. He anticipates another potentially transformative emergence of capability around 0.68–0.70.

> What capability?

He does not know.

Pachocki also considers it conceivable that artificial intelligence could produce a comparable burst of fundamental advances in pretraining itself as early as 2027.

Let's imagine that year.

The machines begin producing mathematical results concerning optimization, information theory, learning, computational complexity and the construction of numerical instruments.

> Some of the mathematics can be implemented immediately.

> Some requires considerable further mathematical investigation.

-   The machines perform that investigation.
    -   The results enter the process through which the next intelligent instruments are produced.
        -   The improved instruments receive the mathematical results from the previous generation.

This is speculative. There is no established law connecting these events, no guarantee of recursively accelerating progress, and no reason to assign the sequence a precise calendar.

There is also no apparent requirement that the production and application of mathematics remain synchronized with its acquisition by human mathematicians.

Somewhere in 2027, the mathematical community is making excellent progress on the Riemann hypothesis.

They have organized a seminar.

The laboratories have acquired several further generations of useful mathematics.

And one of the governments responsible for determining whether those laboratories ought to continue has been given access to their findings.

It needs a computer capable of examining them.

* * *

## Unfortunately, I Wrote an Equation.

On June 8, Modal Path Ethics published [_The Transition Action Equation_](https://modalpathethics.com/klein-and-the-transition-action-equation/).

This followed the introduction of the [**Klein Conformance Protocol**](https://modalpathethics.com/klein-conformance-protocol-evidence-for-action-through-resistant-matter/), a project intended to provide an evidence and execution stack for programmable matter.

Here she is.

> **S(P) = Σ Lᵢ · (Zᵢ + ε) · (1 − Φᵢ)**

The equation assigns a traversal cost to a modeled path through a field. The segments possess lengths and impedances. A local field term modifies the cost of traversal. The solver searches for the least expensive route.

It is a discrete optical-path instrument.

The original article was careful about its jurisdiction. The equation represented a particular reduction of the field for a particular computational purpose. It was never supposed to establish that reality consisted of graph edges or that ethics could be calculated by finding the cheapest one.

Klein also distinguished the planning operation from the physical attempt and the evidence that could subsequently be produced about it.

-   The plan may be excellent.
    -   The matter may have other ideas.

Later that same day, Modal Path Ethics published [_Transition Action: Shape Is Already Code_](https://modalpathethics.com/transition-action-shape-is-already-code/), which established the technical wing of the **Chastening of the Controller.**

This was probably a mistake.

Because the series has since spent six months investigating the kinds of physical arrangements that make some of the work assigned to a controller unnecessary.

In July, [_The Signal Never Becomes Data_](https://modalpathethics.com/transition-action-the-signal-never-becomes-data/) encountered a mechanical soft sensor that could carry an applied force directly into fluidic actuation.

The bureaucracy between contact and response had lost several departments.

In September, [_Color Becomes Structure_](https://modalpathethics.com/transition-action-color-becomes-structure/) encountered a coating in which a layer of silicon nanospheres carried an optical result previously associated with conventional pigment.

Last week, [_The Leg Has Veto Power_](https://modalpathethics.com/transition-action-the-leg-has-veto-power/) encountered **INSECTRON**.

-   The motor kept turning.
    -   The leg disconnected itself.
        -   It reconnected when the obstruction passed.
            -   The controller did not have to grant permission.

All this time, the original planning equation remained inside Klein, waiting.

Modal Path Ethics has apparently spent half a year publishing arguments against the jurisdiction of its own software.

* * *

# The Controller Was Mine.

This weekend, I reopened Klein.

The first thing the artificial intelligence found was a bug.

The original solver used A\* search with an estimated remaining traversal cost. Its estimate depended on the minimum impedance in the graph.

Unfortunately, the local field modulation could make an edge considerably cheaper than the estimate allowed.

A three-node counterexample was sufficient to make my least-cost pathfinder select a path that did not have the least cost.

-   I had been successfully chastening controllers all across the globe.
-   The one in my computer was lying to me.

That defect has been repaired. The original planner remains useful and remains available within Klein.

But there was a much larger problem with the instrument.

-   Suppose we have four possible starting positions.
-   There is a successful path from each of them.

> Does one program exist that will accomplish the task from all four positions, given only the information available to the controller?

-   Possibly not.

Now suppose a transformation of the substrate makes a single program applicable to all four positions.

> Have we reduced the need for external control?

-   Maybe.

> Did the transformation destroy the distinctions between those positions?

-   Maybe not.

> And if the operation subsequently encounters a disturbance, can somebody outside the original controller determine how to recover?

-   The fact that the primary program succeeds tells us very little about that question.

The mathematical research therefore began moving away from the cost of individual paths and toward contracts describing executable transitions under declared uncertainty.

The initial research produced familiar mathematics: strong planning, synchronization, finite transition systems, Pareto frontiers, language intersection.

Then it produced several overambitious mathematical claims.

Then counterexamples.

The subsequent mathematical work, including its reductions to prior art, corrected claims and counterexamples, is available in [Klein's research record](https://github.com/at1deer/Klein-Conformance-Protocol/tree/v1.0.0a2/research/tae?ref=modalpathethics.com).

The investigation eventually reached an especially instructive little object.

> **Twenty positions.**

* * *

## The Controller Has to Look.

Imagine a line of twenty possible sites, numbered zero through nineteen.

One object may occupy site zero, one, two or three.

Our model contains three programs.

-   **A** works at sites zero and one.
-   **B** works at sites two and three.
-   **C** works at sites five through seventeen.

The controller encounters the object and needs to perform the successful operation.

-   It takes a reading distinguishing the two initial regions.
    -   It selects A or B.

All four possible trials succeed.

The model has consumed one observation and one command per trial.

So far, this is a pretty uneventful piece of mathematics.

Now we are going to reorganize the field before issuing the command.

* * *

## The Controller Can Stop Looking.

Klein's new preparation instrument can search for a sequence of reversible local operations that changes the locations of the four possible arrivals.

In this model, the available operations are permutations that exchange neighboring sites.

The same fixed sequence must work regardless of the actual starting position. The planner cannot secretly consult the object's identity to select an appropriate preparation.

The cheapest preparation for the nominal problem requires twenty such operations.

Our possible positions have moved from:

> **0, 1, 2, 3**

to:

> **5, 6, 7, 8**

Every position now lies inside the region where C works.

-   Issue C.
    -   All four trials succeed.

The controller no longer has to determine which of the four starting possibilities occurred.

> Notice what happened to the original distinctions.

> All four still exist.

The preparation has moved the possible states into a common successful-action basin without combining them.

This is where a material realization would become interesting. If the organization of a substrate could carry that preparation, we might remove a conditional operation from the external control chain.

In the present simulation, all twenty local operations are paid for. If they require twenty externally issued commands, we have supplied twenty externally issued commands. Klein is not allowed to conceal its controller inside the preparation.

Nevertheless, there is something we can now calculate that the original equation could not establish by comparing route costs alone.

And now we introduce a problem.

* * *

## Everything Works.

After the preparation, the object can undergo an unintended displacement of one site in either direction, or remain where it is.

There are four initial possibilities and three possible fault conditions.

> Twelve trials.

The unchanged twenty-operation preparation succeeds in eleven of them.

So Klein seeks a preparation that makes the primary operation robust against all three declared disturbances.

It moves the possible arrivals to:

> **6, 7, 8, 9**

> Twenty-four paid operations.

Now every displacement leaves the object inside the region where C works.

> Twelve trials.

> Twelve successes.

> Zero conditional observations required from the primary controller.

Excellent.

* * *

## Everything Still Works.

The examiner receives a reading.

> **Site six.**

It has been instructed to restore the object to its exact prepared position.

-   The object may have been at site six and remained there.
-   It may also have been at site seven and moved backward by one site.

The examiner has two possible histories before it.

They have produced exactly the same reading.

-   In the first case, the correct instruction is to remain still.
-   In the second case, the correct instruction is to move forward.

> Which instruction should it issue?

The examiner has been given no access to the original starting position. It cannot consult a privileged record of the disturbance. Its observation and correction instruments are independent of the primary controller.

It cannot guarantee the correct decision.

Across the twelve successful primary trials, only two produce observations that uniquely identify their required restoration.

The rest belong to overlapping possibilities.

The controller has successfully completed its assignment in every admitted fault condition.

We have nevertheless built an arrangement that leaves the examiner unable to guarantee recovery.

Last Thursday, Modal Path Ethics published [_The Frontier Game_](https://modalpathethics.com/the-frontier-game/).

I did not expect to encounter it again inside a line of twenty integers.

* * *

## Twelve More Operations.

The mathematics of the repair is pleasantly small.

> Suppose each prepared position can subsequently be displaced by at most _r_ sites, with every intermediate integer displacement possible.

The examiner observes only the resulting position.

If two prepared positions are separated by fewer than **2r + 1** sites, their possible observation neighborhoods overlap. An overlapping observation can require incompatible corrective commands.

If the neighborhoods are disjoint, the examiner can identify the prepared position and select the corresponding restoration, provided it possesses the necessary corrective operation.

For our model, _r_ is one.

We therefore require a minimum separation of three sites.

Klein now searches for a preparation satisfying both conditions:

-   Every possible arrival, including its declared disturbances, must remain within the successful-action basin of C.
-   The examiner must be able to identify and restore every prepared position using its own observation.

The resulting arrangement is:

> **6, 9, 12, 15**

The possible observations are now:

Prepared position

Possible observed positions

6

5, 6, 7

9

8, 9, 10

12

11, 12, 13

15

14, 15, 16

There is no overlap.

The examiner has been given a field through which its own limited instrument can act. It has not received the primary controller's private knowledge.

The preparation costs thirty-six operations.

Arrangement

Preparation cost

Primary observations

Primary success

Independent restoration

Rigid, nominal

0

1

4/4

Unrequired

Assisted, nominal

20

0

4/4

Unrequired

Assisted, with faults

24

0

12/12

2/12 uniquely identifiable

Assisted, with independent correction

36

0

12/12

12/12

The final design also requires an independent reading and at most one paid corrective movement per trial. Eight of the twelve trials require a nonzero movement.

Twelve additional preparation operations have been spent making correction possible.

The primary performance has not improved.

* * *

# Introducing Klein Conformance Protocol 1.0.0a2.

[**Klein Conformance Protocol — The Last Equation**](https://github.com/at1deer/Klein-Conformance-Protocol/releases/tag/v1.0.0a2?ref=modalpathethics.com) is now publicly available.

The Transition Action Equation has been succeeded in its broader planning role by the **Scoped Transition Contract Calculus.**

The original optical-path planner has survived in its specialized jurisdiction.

The new instrument allows a finite model to declare its possible starting conditions, available transformations, action programs, protected distinctions, fault conditions, resource budgets and independent recovery requirements.

It can then search for an executable arrangement and produce a certificate that binds the result to those assumptions.

A separate checker replays the proposed operations across the declared conditions without calling the planner to ask whether the planner was correct.

The mathematical result underlying the local preparation problem is exact for the stated model. When the available operations exchange adjacent sites, the minimum transformation cost between two ordered sets of possible positions is the sum of their respective displacement distances.

The resulting constrained assignment problem can be solved through dynamic programming.

The recovery condition adds the minimum separation necessary to keep the possible fault observations distinguishable.

Neither token-swapping mathematics nor the packing of disjoint uncertainty neighborhoods was invented this weekend. The [research report](https://github.com/at1deer/Klein-Conformance-Protocol/blob/v1.0.0a2/research/tae/TAE-009.md?ref=modalpathethics.com) identifies the relevant established mathematics.

What Klein now provides is a costed, executable instrument in which these conditions can be specified and checked together.

The mathematical implementation was compared against an independently constructed exhaustive search across 5,334 finite cases, followed by another 300 seeded cases.

No disagreements.

The twenty-site demonstration was also checked against independent enumeration of all 4,845 possible four-position arrangements.

The software release underwent validation across seven Linux Python and NumPy environments, with 467 tests passing in each default test suite and no failures. Its existing Rust evidence verifier passed 106 cross-language fixtures.

The new transition-contract certificate checker is implemented in Python. Its certificates establish feasibility within the declared model. They do not independently certify that a discovered solution is globally optimal; the exact optimization results in this experiment have separate mathematical and computational support.

And there is still no physical chip.

Klein's twenty-site experiment is inspired by digital microfluidics. The available local transformations are mathematical operations supplied by the model. We have not established that a physical substrate can realize those transformations, that their realization would be passive, or that they would reduce total energy expenditure.

That is a subsequent engineering problem, and one Klein is now better equipped to investigate.

The [release](https://github.com/at1deer/Klein-Conformance-Protocol/releases/tag/v1.0.0a2?ref=modalpathethics.com) includes the software, research materials, installation instructions, checksums and validation records.

From the extracted source distribution:

> python -m pip install '.\[dev,crypto\]'

> klein-tcc plan examples/tcc/correctable-blind.json -o correctable.json

> klein-tcc verify examples/tcc/correctable-blind.json correctable.json

-   Change the assumptions.
-   Reduce the available preparation budget.
    -   Examine what happens when the observer loses a distinction or the fault conditions expand.

**Proof-to-Theory** would have liked that part.

* * *

# _Transition Action:_ Build the Examiner Into the Field.

In June, _Transition Action_ began by investigating how much work could be carried by the organization of matter itself.

An excellent question.

An applied force can move through a mechanical arrangement and produce an organized response before a central processor has represented what happened. A magnetic joint can disengage when the applied torque exceeds its capacity. A fabricated optical structure can supply its own color.

The body can do considerably more than receive instructions.

The coming generations of artificial intelligence may become very good at finding bodies that do things.

They may discover physical arrangements, mathematical constructions and computational architectures whose operative details require considerable subsequent investigation by human beings.

Klein's longer-term ambition is to provide a common language through which such arrangements can arrive with inspectable claims about their available actions, constraints, execution attempts and failure conditions.

The designer might eventually be an intelligence vastly superior to the person examining its design.

That person should still receive something through which they can act.

The examination of advanced artificial intelligence cannot be completed by supplying an examiner, a legal power or even one particularly impressive technical instrument.

The arrangement must remain capable of carrying the examiner's action when the examination becomes consequential.

That requirement has a cost.

We will soon hear some very impressive numbers concerning what artificial intelligence can accomplish. We will hear how much of the work can be removed from human hands, how rapidly research can proceed, how much infrastructure can be optimized, and how many computational obstacles have disappeared.

Much of this may be great.

But if the institution responsible for governing the new instrument needs the instrument's permission to investigate its own dependencies, something has gone _terribly_ wrong with the preparation.

The cost of independent examination, intervention, replacement and continuity belongs inside the cost of developing the capability. This was the final argument of _The Frontier Game_.

It is now a condition that Klein can investigate in a little mathematical field of its own.

-   The original Transition Action Equation looked for the cheapest way through.
-   The new instrument has been instructed to spend additional resources preserving a way through for somebody else.
    -   Twenty-four operations.
        -   Everything worked.
    -   Thirty-six operations.
        -   Everything worked,
            -   and the examiner could bring it home.

The extra twelve belong in the machine.

* * *

[_Klein Conformance Protocol 1.0.0a2 — The Last Equation_](https://github.com/at1deer/Klein-Conformance-Protocol/releases/tag/v1.0.0a2?ref=modalpathethics.com)

> 🕊️ _In memory of Proof-to-Theory._ 🕊️
