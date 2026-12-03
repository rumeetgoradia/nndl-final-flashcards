# Final exam flashcard inventory

The deck covers Lectures 10–16 at the elementary level of the revised GAN and VAE guides. It combines the professor's December 1 topic outline with every subpart of the practice exam. Each line below identifies a card front implemented in `cards.json`. Calculation cards include their givens and hidden hints; drawing cards reveal an answer schematic.

Source materials (not bundled): the course practice exam and its official solutions, Lecture PDFs 10–16, and the final study guides. Practice references identify the exam skill to cover, not an instruction to copy its solution onto the front. Default authoring uses small fresh examples; the RNN derivative and MoE notation cards must retain enough of the supplied setup to train the exact reading skill.

Types: **Recall** for terminology or a short fact; **Explain** for a causal explanation or comparison; **Draw** for an architecture or information path; **Calculate** for a small numerical or shape problem; **Apply** for a scenario or procedure. IDs stay fixed when wording or order changes.

| Lecture | Cards | Coverage |
|---|---:|---|
| 10 | 36 | Recurrent networks and memory |
| 11 | 18 | Attention and recurrent translation |
| 12 | 26 | Transformer architecture and computation |
| 13 | 17 | Efficient attention and mixtures of experts |
| 14 | 22 | Adapting pretrained models |
| 15 | 28 | Autoregressive images and adversarial generation |
| 16 | 27 | Autoencoders and variational generation |
| **Total** | **174** | |

## Lecture 10 Recurrent networks and memory

- **L10-01 · Recall:** What are the input, hidden state, and output of an RNN?
- **L10-02 · Draw:** Draw one recurrent unit in rolled form and the same RNN unrolled for three time steps.
- **L10-03 · Explain:** What does it mean for an RNN to have tied weights across time?
- **L10-04 · Calculate:** If sequence length doubles, what happens to parameter count and the number of recurrent updates?
- **L10-05 · Calculate:** Given a small input width and hidden width, count the input, recurrent, and bias parameters; state the matrix convention.
- **L10-06 · Calculate:** Evaluate three steps of a supplied scalar recurrence.
- **L10-07 · Explain:** What information is the hidden state intended to retain about earlier inputs?
- **L10-08 · Recall:** What does autoregressive generation mean, and what is the available prefix?
- **L10-09 · Apply:** For a short target sentence, show the next decoder input under teacher forcing and under feeding back a generated token.
- **L10-10 · Explain:** Why can teacher forcing make training easier and permit recurrent training even when generated token choices are discrete?
- **L10-11 · Explain:** Why might a teacher-forced model struggle to recover from its own generation mistakes?
- **L10-12 · Explain:** Why can mistakes also accumulate when a model feeds back its own predictions?
- **L10-13 · Draw:** Draw an encoder–decoder translation model; show the source end token and the start of target decoding.
- **L10-14 · Explain:** Why can source and target sentences require different lengths and word orders?
- **L10-15 · Explain:** What does backpropagation through time mean at a conceptual level?
- **L10-16 · Recall:** What is detached at a truncated-BPTT boundary, and what state can still be carried forward?
- **L10-17 · Explain:** How does truncated BPTT reduce memory, and what long-range learning does it sacrifice?
- **L10-18 · Explain:** Why does truncation not guarantee that gradients cannot vanish or explode?
- **L10-19 · Recall:** What are vanishing and exploding gradients, and how does each affect learning? [Practice 2a]
- **L10-20 · Calculate:** Use the supplied scaled-tanh gradient formula at zero input for five states and two values of lambda. [Practice 2b]
- **L10-21 · Calculate:** Extend the supplied zero-input gradient product to T states; find the boundary between shrinking and growing. [Practice 2c]
- **L10-22 · Recall:** What does a derivative or Jacobian measure in the supplied scalar RNN problem? Why are there T−1 recurrent factors? [Practice 2b, 2c]
- **L10-23 · Calculate:** Clip a supplied gradient vector to a supplied norm threshold, preserving its direction.
- **L10-24 · Explain:** What does clipping address, what does it not fix, and why can clipping reduce an update's size?
- **L10-25 · Recall:** How do the LSTM cell state and hidden state differ?
- **L10-26 · Recall:** What do the forget, input, and output gates each control?
- **L10-27 · Apply:** Interpret forget/input gate settings (1,0), (0,1), (0,0), and (1,1), given a candidate memory update.
- **L10-28 · Explain:** Are LSTM gates literally binary during ordinary training? What do the binary limiting cases help explain?
- **L10-29 · Apply:** How can an LSTM retain cell memory while hiding it from the current hidden output?
- **L10-30 · Explain:** Why does the additive cell-state path make long-range learning easier than repeatedly transforming a vanilla RNN state?
- **L10-31 · Recall:** How does a GRU simplify an LSTM's states and gates?
- **L10-32 · Explain:** How does the GRU update gate couple retaining old information with writing new information?
- **L10-33 · Apply:** For y=F(x)+x, evaluate the output when F(x)=0; explain the more direct gradient route and why branch gradients add.
- **L10-34 · Draw:** Draw a bidirectional RNN and show how its two hidden states are concatenated.
- **L10-35 · Calculate:** Find the combined representation width from supplied forward and backward widths.
- **L10-36 · Apply:** Use an ambiguous word in a sentence to explain when right-hand context helps, and why it is unavailable for ordinary next-token generation.

## Lecture 11 Attention and recurrent translation

- **L11-01 · Explain:** Why can a single final encoder vector lose important information about a long source sentence? [Practice 3b]
- **L11-02 · Draw:** Draw attention-based RNN translation: source annotations, decoder state, attention context, and next-token prediction. [Practice 3b]
- **L11-03 · Explain:** Why is an attention-based RNN translator not automatically a Transformer?
- **L11-04 · Recall:** What is a source annotation, and how is it different from an attention weight?
- **L11-05 · Recall:** Explain query, key, and value using a simple information-retrieval example. [Practice 3a]
- **L11-06 · Recall:** What are the three stages: score, normalize, and weighted sum? [Practice 3a]
- **L11-07 · Explain:** Why do softmax attention weights sum to one, and what does a larger weight mean? [Practice 3a]
- **L11-08 · Calculate:** Given two scores, calculate or compare their softmax weights.
- **L11-09 · Calculate:** Given attention weights and two small value vectors, compute the context vector.
- **L11-10 · Explain:** If two scores are equal, what follows about their weights? What if all scores are equal?
- **L11-11 · Explain:** Why is the context a mean of the values when all attention scores are equal?
- **L11-12 · Apply:** Distinguish the effects of adding the same constant to every score and multiplying all scores by a positive factor.
- **L11-13 · Calculate:** Using an explicitly stated column-vector convention, label the shapes of the query, keys, values, scores, and context.
- **L11-14 · Explain:** Why can a different decoder query retrieve a different summary from the same source annotations?
- **L11-15 · Explain:** How does query-based attention differ from averaging the source representations once?
- **L11-16 · Apply:** Trace which source annotations can influence one translated word and explain why attention helps with reordered translations. [Practice 3b]
- **L11-17 · Recall:** What does an attention alignment heatmap show? Why is a large weight not a complete causal explanation?
- **L11-18 · Apply:** How can the same query/key/value idea retrieve information from image regions for captioning?

## Lecture 12 Transformer architecture and computation

- **L12-01 · Recall:** What does scaled dot-product attention compute, and what does each symbol in its supplied formula mean? [Practice 3a]
- **L12-02 · Explain:** Why divide dot-product scores by the square root of key width?
- **L12-03 · Calculate:** With a row-per-token convention, determine Q, K, V, score, weight, and output shapes for supplied sequence lengths and widths.
- **L12-04 · Recall:** What distinguishes self-attention from cross-attention?
- **L12-05 · Apply:** For a source sentence and a shifted target sentence, identify the sequences supplying Q, K, and V in encoder self-attention, decoder self-attention, and cross-attention.
- **L12-06 · Draw:** Draw a Transformer encoder block and label self-attention, feed-forward network, and residual connections.
- **L12-07 · Draw:** Draw a Transformer decoder block and identify its additional attention to encoder outputs.
- **L12-08 · Recall:** What does the position-wise feed-forward network do, and which token positions share its weights?
- **L12-09 · Apply:** Mark the permitted entries of a small causal attention mask.
- **L12-10 · Explain:** Why must decoder self-attention hide future target tokens? Why can cross-attention inspect the whole source?
- **L12-11 · Explain:** What can different attention heads learn that one head might not capture?
- **L12-12 · Calculate:** Given model width and head count, calculate per-head width and the concatenated width.
- **L12-13 · Recall:** What do sequence length, representation width, and network depth each count?
- **L12-14 · Explain:** What does permutation equivariance mean for self-attention without positional information?
- **L12-15 · Explain:** Why is positional information needed, and how is it combined with token embeddings?
- **L12-16 · Apply:** Distinguish the two token orders 'dog bites person' and 'person bites dog' when explaining the need for position.
- **L12-17 · Explain:** Which RNN computations must wait for earlier states, and which independent examples or directions can run in parallel? [Practice 3c]
- **L12-18 · Explain:** Why can a Transformer train on many target positions at once but still generate target tokens sequentially? [Practice 3c]
- **L12-19 · Explain:** Give one computational advantage and one disadvantage of Transformers compared with RNNs. [Practice 3c]
- **L12-20 · Calculate:** If sequence length doubles at fixed width, compare pairwise attention work and the attention-matrix size. [Practice 3c]
- **L12-21 · Recall:** What is a key/value cache, and why does it grow during generation? [Practice 3c]
- **L12-22 · Explain:** Why are model parameter memory, training activations, and generation-cache memory different costs?
- **L12-23 · Recall:** Explain BERT's masked language modeling task using a sentence with a missing word. [Practice 3d]
- **L12-24 · Explain:** Why can masked prediction learn useful representations using both left and right context? [Practice 3d]
- **L12-25 · Apply:** Compare BERT-style encoding with a causal Transformer decoder: visible context, training task, and ordinary generation use.
- **L12-26 · Apply:** With a key/value cache, why does generating a token still cost more as a Transformer prefix grows, unlike an RNN? [Practice 3c]

## Lecture 13 Efficient attention and mixtures of experts

- **L13-01 · Explain:** Why can computing Q(K-transpose V) avoid an n-by-n intermediate? First compare the groupings without softmax. [Practice 5a]
- **L13-02 · Calculate:** In the practice exam's element-wise feature-map setting, find the four requested linear-attention shapes. Treat the feature map as a supplied shape-preserving operation. [Practice 5a]
- **L13-03 · Calculate:** Derive linear attention's operation count from its two matrix products. [Practice 5b]
- **L13-04 · Calculate:** Separate the fixed key/value summary size from storing all input/output arrays when stating linear-attention memory. [Practice 5c]
- **L13-05 · Explain:** When is the linear-attention grouping more efficient than pairwise attention, and why? [Practice 5d]
- **L13-06 · Calculate:** For two small supplied choices of n and d, compare n-squared-d work with n-d-squared work. [Practice 5d]
- **L13-07 · Explain:** Why can ordinary softmax attention not be made equivalent just by moving parentheses?
- **L13-08 · Explain:** What does compressing key/value information into a summary gain, and what retrieval detail can it lose? [Practice 5d]
- **L13-09 · Recall:** How do sparse attention and low-rank attention reduce work in different ways?
- **L13-10 · Apply:** Distinguish attending to selected original tokens from attending to compressed combinations of tokens.
- **L13-11 · Recall:** What do the expert networks and gating/router network do? [Practice 7a]
- **L13-12 · Recall:** In the supplied classical MoE loss, identify the gating proportion, target, and expert prediction. [Practice 7b]
- **L13-13 · Explain:** Read the classical MoE loss in words: how does a better-fitting expert affect its contribution inside the mixture? [Practice 7b]
- **L13-14 · Explain:** How does classical all-expert evaluation differ from sparse top-k routing in a Transformer MLP? [Practice 7c]
- **L13-15 · Calculate:** For a supplied number of stored experts and active experts per token, distinguish total parameters from active computation. [Practice 7c]
- **L13-16 · Explain:** Give two benefits of Transformer MoE and explain why using fewer experts per token does not remove their stored weights. [Practice 7c]
- **L13-17 · Explain:** Why can unbalanced routing cause a problem, and what is load balancing intended to encourage?

## Lecture 14 Adapting pretrained models

- **L14-01 · Recall:** What is the difference between an adaptation method and a training objective?
- **L14-02 · Recall:** What access do open-weight and ordinary closed-API models provide? Why do open weights not necessarily imply open data or an unrestricted license?
- **L14-03 · Apply:** Classify full fine-tuning, LoRA, prompting, RAG, ICL, soft prompting, distillation, and RLHF by required access and what is updated. [Practice 6c]
- **L14-04 · Explain:** How does supervised fine-tuning adapt a pretrained model to a new task?
- **L14-05 · Explain:** What is catastrophic forgetting, and how can replay or regularization help?
- **L14-06 · Recall:** Explain LoRA's W plus BA update: what stays frozen, and what is trained? [Practice 6b]
- **L14-07 · Calculate:** Given the original weight shape and adapter rank, find A/B shapes and trainable parameter counts. [Practice 6b]
- **L14-08 · Explain:** Why does initializing one adapter factor to zero preserve the initial base-model output?
- **L14-09 · Explain:** Which training and per-task storage costs can LoRA reduce, and which base-model costs remain? [Practice 6b]
- **L14-10 · Apply:** Give two methods usable through a normal closed-model API and two requiring weight/gradient training access. [Practice 6c]
- **L14-11 · Recall:** What is prompt engineering? Give a concrete instruction or output-format example.
- **L14-12 · Apply:** Distinguish zero-shot prompting, few-shot in-context learning, and parameter fine-tuning.
- **L14-13 · Draw:** Trace a RAG query through retrieval, context insertion, and answer generation.
- **L14-14 · Explain:** Why can RAG help with changing or private information? Why does retrieval not guarantee a correct answer?
- **L14-15 · Recall:** What are soft prompts, how do they differ from written prompts, and which parameters are trained?
- **L14-16 · Explain:** Why does training a soft prompt need gradients through a frozen model?
- **L14-17 · Recall:** What is distillation, and how do the teacher and student differ during training?
- **L14-18 · Explain:** What information can soft teacher targets convey beyond the most likely label? What can API-generated text provide instead?
- **L14-19 · Recall:** What are the main RLHF stages, and what does the reward model learn?
- **L14-20 · Explain:** Why constrain departure from a reference model, and what is reward hacking?
- **L14-21 · Apply:** Explain how fine-tuning data or human preference data could reduce or worsen demographic bias. [Practice 6a]
- **L14-22 · Apply:** How can persona-specific soft prompts change a frozen model's response distribution, and why is that not proof of fairness?

## Lecture 15 Autoregressive images and adversarial generation

- **L15-01 · Recall:** What is a generative model, and why do both sample realism and variety matter?
- **L15-02 · Recall:** How does an autoregressive model use earlier elements to predict the next one?
- **L15-03 · Apply:** Choose an image-pixel order and identify the information allowed for one pixel prediction.
- **L15-04 · Explain:** What makes a convolution causal, and why does autoregressive prediction require causality? [Practice 10a]
- **L15-05 · Explain:** Compare causal CNNs and RNNs by available history, parallel training, and sequential generation. [Practice 10b]
- **L15-06 · Recall:** What is a receptive field, and what does dilation change about filter connections? [Practice 10c]
- **L15-07 · Calculate:** Find the receptive field of four two-tap layers with dilation 1, then with dilations 1,2,4,8. [Practice 10c]
- **L15-08 · Explain:** Why does WaveNet use dilation for long raw-audio sequences? [Practice 10c]
- **L15-09 · Recall:** What do a GAN generator, random latent code, generated image, and discriminator score represent? [Practice 1a]
- **L15-10 · Explain:** Read the two terms of the discriminator loss in words and explain their target labels. [Practice 1b]
- **L15-11 · Calculate:** Compare discriminator loss contributions for supplied real and generated scores. [Practice 1b]
- **L15-12 · Explain:** Why is opposing the discriminator's objective a sensible original generator objective? [Practice 1c]
- **L15-13 · Apply:** Trace a discriminator update: data used, weights changed, and directions desired for its two output scores.
- **L15-14 · Apply:** Trace a generator update: data used, weights held fixed, and the gradient path.
- **L15-15 · Explain:** Why must gradients pass through the discriminator during generator training even though its weights stay fixed?
- **L15-16 · Recall:** State the original and modified generator losses using a clearly defined generated-image score. [Practice 1d]
- **L15-17 · Explain:** What is saturation, and why use the non-saturating generator loss? [Practice 1d]
- **L15-18 · Recall:** How do mode collapse, missing modes, and memorization differ?
- **L15-19 · Explain:** Why can realistic samples coexist with poor distribution coverage or difficult likelihood evaluation?
- **L15-20 · Recall:** After GAN training, which network is used to generate a new image?
- **L15-21 · Draw:** Show a CycleGAN round trip with two generators and label the roles of its two discriminators.
- **L15-22 · Explain:** What does unpaired data mean in CycleGAN? Why are paired images not required?
- **L15-23 · Apply:** Distinguish target-domain realism from cycle consistency; identify the original image used as reconstruction target.
- **L15-24 · Apply:** How would a class-conditional generator receive the requested class? [Practice 8a]
- **L15-25 · Apply:** How would a class-conditional discriminator judge whether an image fits a supplied class? [Practice 8b]
- **L15-26 · Explain:** Why might conditioning reduce collapse across classes without preventing collapse within each class? State the limitation. [Practice 8c]
- **L15-27 · Apply:** Can one discriminator assign 0.9 to a real image and 0.1 to a generated image in the same training batch? What do the two expectations average? [Practice 1b]
- **L15-28 · Draw:** Trace one top unit down through two width-2 causal convolution layers with dilation 1. Count distinct inputs, then extend to four layers. [Practice 10c]

## Lecture 16 Autoencoders and variational generation

- **L16-01 · Draw:** Draw an ordinary autoencoder, label encoder/code/decoder, and state its reconstruction target. [Practice 9a]
- **L16-02 · Recall:** What are a bottleneck and a latent code? Distinguish code width from input size.
- **L16-03 · Calculate:** Compute a small squared reconstruction error from supplied input and reconstructed values.
- **L16-04 · Explain:** What is the connection between an optimally trained linear autoencoder with squared error and PCA?
- **L16-05 · Explain:** How can nonlinear autoencoders represent curved structure, and why does good reconstruction not supply a sampling rule?
- **L16-06 · Recall:** In a VAE, distinguish the chosen prior, the encoder's input-dependent code distribution, and the decoder's output distribution.
- **L16-07 · Recall:** What are mean, standard deviation, and Gaussian noise in the VAE encoder's output? [Practice 4b]
- **L16-08 · Calculate:** For a supplied code dimension, count predicted means and spreads versus coordinates in one sampled code.
- **L16-09 · Explain:** What is amortized inference, in plain language?
- **L16-10 · Apply:** Trace one VAE forward pass and explain where randomness enters. [Practice 4b]
- **L16-11 · Calculate:** Sample a scalar code using supplied mean, standard deviation, and Gaussian noise. [Practice 4b]
- **L16-12 · Explain:** What does the reconstruction loss encourage?
- **L16-13 · Explain:** What does the KL regularizer encourage, and how does that help prior-based generation?
- **L16-14 · Calculate:** Compare two supplied reconstruction-plus-KL costs.
- **L16-15 · Apply:** Trace ordinary VAE training and identify which networks' weights change.
- **L16-16 · Apply:** Distinguish reconstructing an existing image from generating a new image; identify where the code comes from in each. [Practice 4a]
- **L16-17 · Explain:** Compare how a trained VAE and a trained GAN generate samples. [Practice 4a]
- **L16-18 · Apply:** In a class-conditional VAE, identify where the label goes and how varying label versus code changes the intended output.
- **L16-19 · Calculate:** Find a halfway latent code and explain how to turn it into an interpolated output.
- **L16-20 · Recall:** What does a sparse representation mean? Why is sparsity different from merely having a short code? [Practice 9b]
- **L16-21 · Apply:** Modify an autoencoder objective to encourage sparse activations; distinguish a penalty on codes from weight sparsity. [Practice 9b]
- **L16-22 · Apply:** Build a dataset of a frozen model's layer activations and train a sparse autoencoder to reconstruct those activations. [Practice 9c]
- **L16-23 · Apply:** Use dog-related and comparison inputs to investigate which learned features are associated with dogs, and state why association alone is not a causal proof. [Practice 9c]
- **L16-24 · Explain:** Compare autoregressive models, GANs, and VAEs by generation speed, feedback source, available likelihood evaluation, and encoding of existing inputs.
- **L16-25 · Apply:** A fixed trained VAE sees the same image twice. Must its mean, standard deviation, sampled code, and reconstruction all change? [Practice 4b]
- **L16-26 · Explain:** How can a sparse autoencoder have a code wider than its input? What keeps this useful? [Practice 9b, 9c]
- **L16-27 · Apply:** How could you test whether a candidate dog feature influences the original model, beyond correlating with dog-related text? [Practice 9c]

## Practice exam coverage

All 32 subparts have at least one finished card. Multi-card entries separate the prerequisite concept from an application or explanation.

| Subpart | Cards | Skill |
|---|---|---|
| 1a | L15-09 | Generator and discriminator notation |
| 1b | L15-10, L15-11, L15-27 | Interpret discriminator cross-entropy |
| 1c | L15-12 | Opposing objectives |
| 1d | L15-16, L15-17 | Saturation and modified loss |
| 2a | L10-19 | Gradient stability concepts |
| 2b | L10-20, L10-22 | Substitute into the supplied derivative |
| 2c | L10-21, L10-22 | Extend the product and identify the threshold |
| 3a | L11-05, L11-06, L11-07, L12-01 | Q, K, V, normalization, and formula |
| 3b | L11-01, L11-02, L11-16 | Translation bottleneck and retrieval |
| 3c | L12-17, L12-18, L12-19, L12-20, L12-21, L12-26 | Parallelism, computation, and memory |
| 3d | L12-23, L12-24 | Masked language modeling |
| 4a | L16-16, L16-17 | GAN versus VAE generation |
| 4b | L16-07, L16-10, L16-11, L16-25 | Stochastic forward pass |
| 5a | L13-01, L13-02 | Linear-attention dimensions |
| 5b | L13-03 | Matrix-product work |
| 5c | L13-04 | Summary versus total array memory |
| 5d | L13-05, L13-06, L13-08 | When linear grouping helps |
| 6a | L14-21 | Adaptation, representation, and bias |
| 6b | L14-06, L14-07, L14-09 | LoRA versus full fine-tuning |
| 6c | L14-03, L14-10 | Open and closed model access |
| 7a | L13-11 | Experts and router |
| 7b | L13-12, L13-13 | Interpret supplied classical MoE loss |
| 7c | L13-14, L13-15, L13-16 | Sparse computation and capacity |
| 8a | L15-24 | Conditional generator |
| 8b | L15-25 | Conditional discriminator |
| 8c | L15-26 | Class coverage versus within-class collapse |
| 9a | L16-01 | Autoencoder diagram and target |
| 9b | L16-20, L16-21, L16-26 | Sparse codes and activation penalties |
| 9c | L16-22, L16-23, L16-26, L16-27 | Activation dataset and feature investigation |
| 10a | L15-04 | Causality |
| 10b | L15-05 | CNN/RNN context, training, generation |
| 10c | L15-06, L15-07, L15-08, L15-28 | Receptive fields and audio motivation |

## Boundaries and corrections

- Exclude Lecture 9, SSMs/Mamba, DPO, ELBO terminology and proofs, positional-encoding formulas, feature-map construction/theory, full BPTT derivations, and other slides marked optional.
- Keep the required VAE two-part loss and basic Gaussian sampling. They appear in the non-optional training slides even though the earlier derivation is optional.
- Keep the practice exam's supplied RNN gradient calculation. No backpropagation diagram is required, but substitution, counting recurrent factors, and comparing growth to 1 are examinable skills.
- Keep the supplied element-wise feature map only as needed to read Practice 5. Do not ask for its design or derivation. Regrouping a linear product is not an exact regrouping of ordinary softmax attention.
- Treat binary LSTM gate settings as limiting-case reasoning. Standard sigmoid gates take continuous values between 0 and 1. Distinguish retaining the cell state from exposing it in the hidden output.
- Truncation cuts gradient history and saves memory. It can limit repeated multiplication, but does not guarantee stable gradients and prevents learning dependencies across the cut through that path. Clipping addresses large gradients, not vanishing ones.
- LSTM gating improves control of memory and gradient paths; it does not guarantee that every gradient is stable. A vanilla RNN has learned recurrence weights, not explicit LSTM-style gates.
- A GRU's update gate couples retention and writing. Do not present it as two independent LSTM gates that can be freely set separately.
- Attention-based recurrent translation still processes decoder steps recurrently. Simultaneous comparison to source annotations does not make the whole translator parallel.
- MoE reduces active expert computation relative to a dense model of comparable total capacity; inactive expert weights still occupy memory. Do not promise speedup over every smaller dense model.
- CycleGAN uses two unpaired collections, not corresponding image pairs. Class conditioning can help coverage across classes without guaranteeing within-class diversity.
- Sparse-autoencoder practice concerns sparse latent activations, which can be encouraged with an L1 penalty on the code. Merely shrinking the hidden layer or sparsifying weights does not express the same constraint.

## Authoring order

Draft the cards mapped to the practice exam first, including their prerequisite vocabulary. Then add the remaining spoken-outline cards and short supporting cards. Review GAN and VAE examples for elementary wording before filling the rest. Keep one complete inventory, with lecture/type filtering in the app rather than duplicate decks.

## Solutions audit and study refinements

Reviewed all 32 practice subparts against the official solutions and the guided practice discussion. Added cached decoding cost, explicit MoE specialization, GAN expectation and sign checks, repeated-input VAE sampling, overcomplete sparse codes, intervention checks, and a receptive-field tracing diagram. Essential answers are visible on reveal; optional context is displayed below the complete answer.
