---
# A reformatted copy of the Google Doc, edited by hand. See "Lab docs" in README.md.
title: "Docs"
heading: "Lab Docs"
layout: docs
sitemap: true
permalink: /docs/
source_url: https://docs.google.com/document/d/1tOEkFUuRrjNbbV6ZiNj0htRF0-wEbfPvPkauJ6V4-RU/edit
render_with_liquid: false
---

This is a compilation of resources and guidelines that may be useful for various aspects of research and PhD life. If you have feedback about a resource or want to add a resource to the list, please let Sara know!

- Contents
{:toc}

## Quotes & advice to research by

### Quotes

- “Hypothesize boldly; verify carefully” – Hu Shih (translated)
- “The pessimist sees difficulty in every opportunity. The optimist sees the opportunity in every difficulty” – Winston Churchill

### Time management

Oftentimes in research (and in life!) we get torn between working on things that are “important” versus things that are “urgent.” It is so tempting to always prioritize what is urgent, and sometimes that is necessary, but don’t let the urgent perpetually displace the important.

- Another way Sara has heard this advice is “instead of prioritizing whatever’s on your schedule, schedule what’s in your priorities.”
- When planning your schedule, try to batch together the tasks that don’t require deep thought so that you can leave contiguous chunks of time to think deeply about research.

### Choosing research projects

An ideal research problem is one where (i) if you are successful in solving the problem, some research community will be very excited, (ii) you are interested in the problem, (iii) you or your team has relevant expertise and a promising idea for how to solve the problem, and (iv) the problem is not already solved or actively being solved by someone else.

- Before you embark too deeply on a project, answer the first four [Heilmeier questions](https://www.darpa.mil/about/heilmeier-catechism) for yourself to decide if it’s a good problem to devote your time towards solving.
- When you first start a project, come up with the simplest test you can to see if the idea is likely to work. This should be something you can try within a week, where the result will either convince you the idea is too flawed to continue, or convince you the idea is worth investing more time in.

### Perspectives on research

This is not exactly a quote, but Justin Haldar wrote an [editorial piece](https://onlinelibrary.wiley.com/doi/10.1002/mrm.70377) about research philosophy in computational imaging that Sara recommends, as a way to ground progress in computational imaging beyond leaderboard performance.

Sara’s PhD advisor, Ben Recht, has a [blog](https://www.argmin.net/) that often offers a refreshing (sometimes hot!) take on the state of academic research in machine learning. Among other things, he reminds us we all have agency to influence the direction our field is going, for example through our choice of research topics, publication venues, reviewing responsibilities, and teaching/mentoring.

## Lab AI policy

Our lab follows the [AI policy described here](https://www.cs.columbia.edu/~johnhew/lab/ai-policy.html).

In brief, it includes four components:

1. Write the first draft without AI.
2. Be ready to answer any reasonable first follow-up questions, of the sort that an interested lab-mate or advisor or colleague might ask.
3. Share enough detail for your listener to understand what you are explaining, but don’t include lots of irrelevant details even if that is how an AI describes it to you. Make sure everything you share is something you are confident is true.
4. Be in charge of your technical terms. Define your terms and use them precisely; avoid vague but technical-sounding words that AI often introduces.

## Resources for literature review

### Tools

- **[Scholar Inbox](https://www.scholar-inbox.com/)**: Lets you sign up for daily email updates with links to and summaries of relevant papers as they are published. It continually trains a model of your preferences to suggest relevant papers. When you sign up, you give it a list of papers that are relevant to you (e.g. papers you’ve written, papers Sara has written, or other papers you already know of and like). Then each day you can “like” or “dislike” the suggested papers to refine future suggestions. You can also bookmark suggested papers to keep track of them for future reference.
- **[Semantic Scholar](https://www.semanticscholar.org/)**: There are many services for managing lists of references online as you do a literature review: Semantic Scholar, Mendeley, Zotero (more on this below), Google Scholar, etc. These sites will usually let you search the literature by topic, read papers, bookmark papers into categories, and export BibTeX citations.
- **[Google Scholar button](https://chromewebstore.google.com/detail/google-scholar-button/ldipcbpaocekfooobnbcddclnhejkcpn?hl=en)**: The Google Scholar button plugin lets you easily retrieve the BibTeX citation for almost any paper you might be reading online. If a paper came out as a preprint (e.g. on arXiv), check if there is a formal conference or journal version and cite that if it exists (otherwise cite the preprint).
- **[doi2bib](https://www.doi2bib.org/)**: Gives you a high-quality BibTeX entry from a DOI string, usually with more information or better formatting than a particular individual source.

### Finding related papers

If you find a relevant paper, a good strategy to build your understanding of the relevant literature is to (1) read its related work section to see what relevant papers came before it, and (2) search for papers that cite it, to see what relevant papers came after it.

### General tips on how to read papers

There are roughly two “modes” of paper-reading.

- In the first mode, skim the paper (~10 minutes or less). Read the abstract, list of contributions, theorem statements (if applicable), and figures/tables (if applicable). This should be enough to understand at a high level what the paper did and how it relates to what you are doing in your project. To write a Related Work section, you’ll need to be able to group relevant papers into categories based on their methodology, what assumptions they make, and/or what limitations they have. This high level understanding should be enough to state succinctly (1 sentence) what is different between that paper and your project, and why your paper is a meaningful addition to the literature (does it address some limitation of the other paper, does it solve a similar problem in a different setting, etc.).
- The second mode of paper reading is detail-oriented, and will likely take several hours (or even a full day or two for a long paper). Only devote this level of attention to the papers that are most relevant to your project, e.g. the papers whose code or theorems you are building on or comparing to. After a detailed read of a paper you should be able to explain it in detail to a colleague and draw conclusions about what the main ideas of the paper are, how it might be extended or improved, etc. This type of reading is also done when you are asked to review a paper, so that you can spot strengths and weaknesses of the paper and offer constructive suggestions to the authors.

## Resources for writing

### Writing advice

- **[Strunk & White’s Elements of Style](https://faculty.washington.edu/heagerty/Courses/b572/public/StrunkWhite.pdf)**: This is a short, classic book on how to write well in English. The link is to a free PDF.
- **[Paragraph and sentence level writing style advice](https://avajae.blogspot.com/2013/06/the-rhythm-of-your-words.html)**
- **[The Heilmeier Catechism](https://www.darpa.mil/work-with-us/heilmeier-catechism)**: The Heilmeier Catechism is a short list of questions that is often used to evaluate research proposals. When you are starting a new research project, or deciding how to structure the introduction of your paper or fellowship proposal, answering at least the first few Heilmeier questions is a good place to start.
- **[Sample paper](https://drive.google.com/file/d/1lluLl1W5GvP8PoPjdNPXvxoJWbFKyq6o/view)**: This is a somewhat silly example paper from one of Sara’s postdoc advisors. It gives an example of one way to structure the introduction of a paper to tell a clear and compelling story, essentially by turning the Heilmeier answers into paragraphs.
- **[Stanley Chan’s website](https://engineering.purdue.edu/ChanGroup/write_paper.html)**: Has some additional links to online resources/advice for writing papers. There are some real gems in there.
- **[More advice on paper writing](https://medium.com/@black_51980/writing-a-good-scientific-paper-c0f8af480c91)**: Sara agrees with most of this advice, though there are occasional stylistic differences.
- **[Terence Tao’s website](https://terrytao.wordpress.com/advice-on-writing-papers/)**: Has some pithy advice for paper writing. His advice is framed for more theoretical papers but much of it applies more broadly.

### Writing tools

- **[Overleaf](https://www.overleaf.com/)**: Overleaf is where most paper writing happens. It’s like Google Docs but for LaTeX. You can use templates and style files for whatever conference or journal you plan to submit your paper to, and you can add your coauthors and everyone can edit and make comments at the same time. It also keeps track of the version history so you can see what changed over time. If you aren’t familiar with LaTeX or Overleaf, Sara recommends using it for your homework assignments as a way to practice before your first paper.
  - Pro tip for making nice figures in LaTeX: if you see a figure style in a paper on arXiv, e.g. an image with zoomed-in inset boxes, you can download the LaTeX source from arXiv to see how they made it.
- **[Instatext](https://instatext.io/)**: This is an online service for automated copy editing. Sara has not personally used it, but it has been recommended by others as a helpful tool for catching typos and grammatical errors.
- **[iWantHue](https://medialab.github.io/iwanthue/), [ColorBrewer](https://colorbrewer2.org/), and [Data Color Picker](https://www.learnui.design/tools/data-color-picker.html)**: Helpful tools for choosing colors to use in figures, so that the lines in the figure are maximally distinguishable even for colorblind readers. A good rule of thumb is to make sure your figure is still comprehensible even if printed in grayscale.

### Lab guidelines for paper writing

Always communicate with coauthors proactively to ensure there is consensus around paper submission deadlines, important figures, tables, baseline comparisons, etc.

- **Lab rule: you must send Sara a paper draft at least 1 week before the submission deadline**, to allow time for feedback and revision. This rule may be relaxed for more senior students. **If it is your first paper, aim for a draft 2 weeks before the deadline.**
- Use Overleaf for your paper writing (unless you have a compelling reason not to), and add all coauthors as editors.
- **Please proofread your paper draft before sending it to Sara.** Feel free to use online tools like Instatext or chatGPT to help with grammar, but make sure you write the entire section or paragraph with clear logical flow before you ask a tool to edit it for grammar or concision. Always proofread the final draft before sending it to Sara, to make sure that the logic is clear, the explanations and results are accurate, and the grammar is correct.
- For your first paper, it’s a good idea to first outline the paper at the section level, then the paragraph level within each section. Discuss this outline with Sara before you flesh it out into prose.

## Resources for presenting

### Presenting a talk

Sara likes [this advice](https://docs.google.com/document/d/1IzSahN-U65Oteq3iwzyII6ur2BHiib6J_YjFHj65Fdg/edit?tab=t.0), which also has an accompanying [video](https://www.youtube.com/watch?v=G4f98Hut0P4). Read and/or watch this before you make your first talk! Sara recommends Keynote for making slides, if you have a mac.

### Presenting a poster

Make the majority of your poster pictures, and use the minimal text necessary to communicate the main ideas. Ensure that your text and figures are comfortably readable from at least 6 feet (2 meters) away. Prepare a 5 minute pitch of your work to communicate the problem statement, why it matters, and how you solved it. Be ready to answer lots of questions and talk to people from different research areas who have varying levels of background in your topic.

## Resources for coding

### Hardware overview

Currently, our lab has two servers exclusively used by members of the lab:

| Machine | GPUs | \# CPU threads | Access |
| ----- | ----- | ----- | ----- |
| `marigold` | 8 RTX A6000 | 64 (2 x AMD EPYC 7313\) | Tailscale |
| `violet` | 8 RTX 6000 Ada | 96 (2 x AMD EPYC 9254\) | Georgia Tech VPN |

Our lab also has an account on PACE, Georgia Tech’s shared `slurm` cluster for research computing.

Please be respectful and communicative (with Sara and your labmates) regarding your compute needs. As the lab grows, we will need to share the GPU resources and make sure jobs do not conflict. Likewise if the machine runs out of memory we will need to collaborate to free up space by deleting anything that is no longer needed.

Let Sara know if hardware access is blocking your progress on a project. We can find a solution by buying more GPUs, using [shared resources at Georgia Tech](https://pace.gatech.edu/), or using cloud computing services (e.g. via Nvidia’s [academic grants](https://www.nvidia.com/en-us/industries/higher-education-research/academic-grant-program/)).

### Marigold setup

- If you are new to the lab, ask Sara to set up VPN access (via [Tailscale](https://tailscale.com/)) and an account for you.
- Once you get an account, you’ll need to set your password with the command `passwd your_username`. You can also set up ssh key access by pasting your public key into `~/.ssh/authorized_keys` (note this is a file called authorized\_keys, not a directory).
- Datasets belong in `/data/datasets`, so that we can keep a single copy of each dataset to utilize the machine’s storage as effectively as possible.
- You’ll need to install conda (or miniconda) and do any environment setup in your home directory. For python coding, please make a separate conda environment for each project so that there is a clear record of the dependencies for each codebase and projects don’t interfere with each other accidentally.
- By default, students do not have sudo privileges. If you need to install something that requires sudo, ask Sara.

### Violet setup

- If you are new to the lab, ask Sara to set up an account for you. Since `violet` is on the GT network, you need to connect through the GT VPN (GlobalProtect), even if you are on campus internet.
- Once you get an account, connect using `ssh` to [violet.ece.gatech.edu](http://violet.ece.gatech.edu) with appropriate username configuration. Credentials are typically your GT login.
- Create your own workspace directory under `/usr/scratch` (e.g., `/usr/scratch/<your_username>`).
- All other instructions for using the server are similar to marigold.

### PACE setup

Our lab also has an account on PACE, Georgia Tech’s shared `slurm` cluster for research computing. You can learn more about PACE by attending an [orientation session](https://gatech.service-now.com/home?id=kb_article_view&sysparm_article=KB0042355), and if you need to use PACE ask Sara to add you to our lab account.

There is a code-assistant plugin being developed to help with interfacing with PACE (and ICE, for instructional computing): [gt-hive](https://github.com/glennmatlin/gt-hive).

### Software

- **[VOILA lab GitHub organization](https://github.com/voilalab/voilalab.github.io)**: If you are starting a new research project, make a new **private** repository here and add any teammates as collaborators on the repository. Once a paper is released, it’s good practice to also make the corresponding GitHub repository public (check with Sara before changing repository visibility).
- **[VSCode](https://code.visualstudio.com/)**: Sara recommends coding in VSCode, but feel free to use whatever text editor or IDE you like. VSCode is nice because it includes text editing and an integrated terminal, it remembers your ssh configuration to connect to remote servers, and it has good integration with git and other plugins like jupyter notebook.
- **[nvidia-htop](https://github.com/peci1/nvidia-htop)**: `nvidia-htop.py` is a great tool to install in any conda environment you use. It shows you all processes that are using GPUs. You can see which user launched each process, what GPU each process is using, and how much memory and GPU utilization is attributed to each process.
  - This command will continually update the output from `nvidia-smi`, which can be very helpful e.g. to track down a memory leak or see how GPU usage changes over time: `watch -n 0.5 nvidia-smi` or `watch -n 0.5 nvidia-htop.py`.
- **[pdb](https://docs.python.org/3/library/pdb.html)**: If you need to debug an error in some python code, you can add the line `import pdb; pdb.set_trace()` right before the line that errors. Then the code will pause execution at this line and give you a repl (read, eval, print loop) where you can inspect the shapes, values, data types, etc. of your variables and even step through the code line by line.
- **[Magic Wormhole](https://magic-wormhole.readthedocs.io/en/latest/welcome.html#example)**: If you need to transfer a large file or folder from one machine to another, this tool can be much easier to use compared to sftp.
- **[WandB](https://docs.wandb.ai/guides/models/?utm_campaign=hptest_aug&utm_content=models)** (pronounced “weights and biases”): A great tool for managing parameter sweeps. WandB lets you define a quantity (e.g. PSNR) to optimize, and a set of hyperparameters to vary, and then it automatically launches a bunch of jobs to find the best hyperparameters. You can see and filter all the results in the browser. You can also bootstrap it into sweeping over different datasets or different models. The free tier has limited memory but if you need more you can either delete old runs or ask Sara to pay for more memory.
- **[CuPy](https://cupy.dev/)**: CUDA inside Python. If you want to write code that requires automatic differentiation, use PyTorch or JAX. But if you just want to write NumPy-like code that runs on GPU, try CuPy.
- **[Colab](https://colab.research.google.com/)**: A shareable jupyter notebook in your browser, courtesy of Google. Don’t use it for anything slow or intensive because the resources are limited (at least at the free tier) and you can get disconnected at any time, but if you just want to visualize something, compute an empirical expectation, reformat a table for latex, etc. it can be very convenient.

If you need to launch some piece of code many times with different arguments, you can do so all at once by making a shell script (.sh) file. Then you can run it overnight, etc.

### tmux

[tmux](https://tmuxcheatsheet.com/) is a very handy tool for coding on a remote machine (over ssh). Anything you run in a tmux window will remain “alive” even if you break the ssh connection (so it’s fine to launch something in tmux and then close your laptop, and it will still be there when you log back in later). Here are some tmux tips and most commonly used commands:

- You can create a tmux window with `tmux new -s session_name`
- To enter (“attach”) a tmux window, run `tmux a -t session_name`
- To exit (“detach”) a tmux window, use the command `Ctrl+b d` (hold down `Ctrl` and `b` at the same time, then release both keys and press `d`)
- To switch between tmux windows, use the command `Ctrl+b s`, then use the arrow keys to preview your different tmux windows and `enter` to switch to the one you want
- One annoying thing about tmux is that by default, you can’t scroll inside a tmux window. You can enable scrolling by editing the tmux config file as follows:
  - open the config file to edit, e.g. with `vim ~/.tmux.conf`
  - Paste these lines into the config file:  
    `set -g mouse on`  
    `set-option -g status-keys vi`  
    `set-window-option -g mode-keys vi`  
    `bind-key -T copy-mode-vi WheelUpPane send-keys -X scroll-up`  
    `bind-key -T copy-mode-vi WheelDownPane send-keys -X scroll-down`  
  - Save and close the config file and then relaunch tmux by running this command in the terminal: `tmux source-file ~/.tmux.conf`
- The other annoying thing about tmux is that you can’t copy and paste text from a tmux window the same way you would from a regular terminal. Instead, you can copy text by highlighting it with the mouse and then pressing the `shift` key. Then you can paste it as normal.

### Computational imaging libraries

Some libraries that are useful for the kinds of coding that arise in computational imaging:

- **[NeRFStudio](https://docs.nerf.studio/)**: NeRFStudio is the go-to hub for static and dynamic radiance field code. It tends to be reasonably up to date with the most popular models, and it has great integration with tensorboard, wandb, and an in-browser viewer.
- **[Pytorch3D](https://pytorch3d.org/)**: Provides differentiable rendering, sampling, etc. with 3D primitives likes meshes and point clouds.
- **[MRI-NUFFT](https://github.com/mind-inria/mri-nufft)**: If you want to work on an MRI project, check out MRI-NUFFT, which is a differentiable implementation of the nonuniform fast Fourier transform that supports multi-coil measurements.
- **[XCIST](https://github.com/xcist/main)**: If you want to work on CT, there’s a simulator developed by GE Research.
- **[CryoBench](https://cryobench.cs.princeton.edu/)**: If you’re interested in cryoEM, there is code and data here.
- **[Astronomical image compression benchmark](https://openreview.net/pdf?id=kQCHCkNk7s)**: If you’re interested in compression for scientific images, one interesting application is astronomical images, which often face size limitations for storage and transmission. There is a compression benchmark dataset described here.

### Coding best practices

- Write clean, modular code. Use classes to define custom data types. Separate data, models, runners, and config files.
- Document your code. If the function of a block of code is not immediately obvious from the code itself, leave a comment that explains what it does. It’s good practice to leave a (potentially multiline) comment at the beginning of each function or class explaining its inputs and outputs so that anyone who reads the code can tell what data types are expected and what each variable name “means.” If your code uses vectors/arrays/tensors, leave a comment at the end of the line to denote the shape you expect that variable to have, e.g. `# [batch, m, n, d]`. A good codebase is written once and used/modified many times, so write code with the expectation that a new reader, or your future self, should be able to understand it easily.
- Write tests, e.g. with the `unittest` library in python. If you think a function should have a certain behavior, make a test to ensure that it does have that behavior. If your code works on application A, write a test to ensure it retains good performance on A before you move on to adapt it for application B. Before you make a commit, (1) add a test to verify any new functionality that you added in this commit, and (2) run all tests to ensure no regressions.
- Whenever you make an edit that does something useful (adds a feature, fixes a bug, refactors code, etc.), make a commit and push it to the GitHub repository. While you are actively working on a coding project, expect to make one or likely multiple commits per day. This way you retain a useful logbook of your code changes, and you can always go back to an earlier version if something gets broken by a new change.
- Make your commit messages informative. A good default is to write a one-line summary of the commit followed by a short paragraph or bullet point list of the included changes.
- In general, only push code to GitHub (not figures or data). Be careful with jupyter notebooks because embedded figures can take a lot of memory on GitHub, so it’s usually best to keep notebooks local and just export the figures to a Google Slides or Notion logbook for showing Sara/collaborators.
- Use tools to make your life easier. If you need to write some boilerplate code (e.g. a data loader, launch script, or plotter/figure generator), you can ask an LLM or GitHub copilot to write a draft for you and then edit from there–but beware that these initial LLM solutions are often buggy, so be sure to test/verify LLM suggestions before adopting them. If you encounter an error, google the error message and read resources like stackoverflow and github issues.
- If you copy code from the internet (a GitHub repository, stackoverflow, or a tool like chatgpt), even if you later modify it, make a comment denoting where you got it from. This may be necessary for fair attribution and future debugging.

## Resources for managing citations

### Zotero

There are many services for managing lists of references online as you do a literature review: [Semantic Scholar](https://www.semanticscholar.org/), [Mendeley](https://www.mendeley.com/), [Zotero](https://www.zotero.org/), [Google Scholar](https://scholar.google.com/), etc. Our lab maintains a [shared Zotero Group](https://www.zotero.org/groups/6356638/voilalab) for citations from past papers, proposals, grants, and projects. The group has unlimited storage for entries and attachments (e.g. PDFs of books and papers) [thanks to Georgia Tech](https://library.gatech.edu/news/using-zotero-bibliographic-management-storage-now-unlimited).

To use Zotero, it’s recommended that you [install the desktop app](https://www.zotero.org/download/). Zotero also has a mobile app for both [iOS](https://apps.apple.com/us/app/zotero/id1513554812) and [Android](https://play.google.com/store/apps/details?id=org.zotero.android&hl=en_US&pli=1). Because of the unlimited attachment cloud storage, Zotero can effectively replace any paper or book library applications you may have on your phone or computer.

See the [Zotero docs](https://www.zotero.org/support/) for information on how to use Zotero, including how to add citations, manage collections, and create bibliographies. The main friction points for using Zotero to store PDFs or to manage citations are (i) creating new, high-quality entries for papers not already in your library and (ii) managing consistent .bib files.

### Creating new entries

[Zotero connector](https://www.zotero.org/download/connectors) is a browser extension which lets you create a BibTex entry from your browser with a single button press. Zotero connector is mostly great, but can be finicky with certain sources (e.g. generating BibTeXs from conference PDFs). Thus, it’s recommended that you navigate to abstract / forum pages before pressing the button. Examples of how to do this for most major venues relevant to the group are below. From venue pages with a BibTeX button, clicking the button with the Zotero app open will often give you a pop up to download it directly.

- **arXiv**: Change “pdf” or “html” to “abs”
  - ❌ [https://arxiv.org/pdf/2112.05131](https://arxiv.org/abs/2112.05131)
  - ❌ [https://arxiv.org/html/2112.05131](https://arxiv.org/abs/2112.05131)
  - ✅ [https://arxiv.org/abs/2112.05131](https://arxiv.org/abs/2112.05131)
- **CVPR**: Change “papers” to “html” and “.pdf” to “.html”
  - ❌ [https://openaccess.thecvf.com/content/CVPR2022/papers/Fridovich-Keil\_Plenoxels\_Radiance\_Fields\_Without\_Neural\_Networks\_CVPR\_2022\_paper.pdf](https://openaccess.thecvf.com/content/CVPR2022/papers/Fridovich-Keil_Plenoxels_Radiance_Fields_Without_Neural_Networks_CVPR_2022_paper.pdf)
  - ✅ [https://openaccess.thecvf.com/content/CVPR2022/html/Fridovich-Keil\_Plenoxels\_Radiance\_Fields\_Without\_Neural\_Networks\_CVPR\_2022\_paper.html](https://openaccess.thecvf.com/content/CVPR2022/html/Fridovich-Keil_Plenoxels_Radiance_Fields_Without_Neural_Networks_CVPR_2022_paper.html)
- **OpenReview**: Change “pdf” to “forum”
  - ❌ [https://openreview.net/pdf?id=OZljvntsto](https://openreview.net/pdf?id=OZljvntsto)
  - ✅ [https://openreview.net/forum?id=OZljvntsto](https://openreview.net/forum?id=OZljvntsto)
- **NeurIPS**: Change “file” to “hash” and “Paper-Conference.pdf“ to “Abstract-Conference.html”
  - ❌ [https://proceedings.neurips.cc/paper\_files/paper/2022/file/306264db5698839230be3642aafc849c-Paper-Conference.pdf](https://proceedings.neurips.cc/paper_files/paper/2022/file/306264db5698839230be3642aafc849c-Paper-Conference.pdf)
  - ✅ [https://proceedings.neurips.cc/paper\_files/paper/2022/hash/306264db5698839230be3642aafc849c-Abstract-Conference.html](https://proceedings.neurips.cc/paper_files/paper/2022/file/306264db5698839230be3642aafc849c-Paper-Conference.pdf)

### Managing bibliographies

Once you have a collection of papers you’d like to convert to a .bib file, right-click the collection and selecting “Export Collection”. It’s highly recommended that you install the [Better BibTeX](https://retorque.re/zotero-better-bibtex/) extension, which lets you (i) unify entry keys to a single format, (ii) produce higher quality exported bibs, (iii) autonomously convert TeX-formatted abstracts to plaintext abstracts, and more.

## Resources for self study

This is by no means a comprehensive list, but here are some textbooks that are available for free online as PDFs and are good technical references. Don’t expect to read these books cover to cover (perhaps unless you haven’t had the opportunity to take a course in the corresponding subject), but have them handy to reference specific chapters as you need them.

### Linear algebra

- **[The Matrix Cookbook](https://www.math.uwaterloo.ca/~hwolkowi/matrixcookbook.pdf)**: The place to go for useful facts about matrices, like the gradient of an expression with respect to a matrix.
- **[Frank Chiu’s Linear Algebra Notes](https://drive.google.com/file/d/1PRZtVVBcSS813W1nDzbtY_XajGx5llTy/view)**: Intended as a primer/review of linear algebra, as the introduction to Berkeley’s course in linear system theory. Chapter 1 summarizes some helpful matrix and vector decompositions and notations that are very useful yet hard to find compiled elsewhere.
- **[Linear Algebra Done Right](https://linear.axler.net/)**: A good place to start learning linear algebra in a way that should help build intuitive understanding. Bonus: has pdfs available in English and Chinese.
- **[Strang’s Introduction to Linear Algebra](https://students.aiu.edu/submissions/profiles/resources/onlineBook/Y5B7M4_Introduction_to_Linear_Algebra-_Fourth_Edition.pdf)**: Has associated [lectures and exercises](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) from MIT open courseware.
- **[Friedberg, Insel, & Spence’s Linear Algebra](https://anandinstitute.org/pdf/lenearal.pdf)**: There is a newer edition out there, but this one is free online.

### Optimization

- **[Nocedal & Wright](https://www.math.uci.edu/~qnie/Publications/NumericalOptimization.pdf)**: This is the go-to textbook for optimization algorithms. It’ll give you a good foundation in what types of optimization algorithms exist, what kinds of objective functions and constraints they are compatible with, what kind of function, gradient, and/or Hessian information they require, when they have guaranteed convergence and at what rate, and how their memory requirements scale with problem size/dimension. Most of the algorithms in this book have “standard” implementations e.g. in scipy, but referencing the book can help you figure out which algorithm is right for which optimization problem.
- **[Boyd & Vandenberghe](https://web.stanford.edu/~boyd/cvxbook/)**: This is the go-to textbook for the theory of convex optimization, including convex duality. There are recorded [lecture videos](https://www.youtube.com/watch?v=kV1ru-Inzl4) from Boyd’s class at Stanford.
- **[Recht & Wright](https://people.eecs.berkeley.edu/~brecht/opt4ml_book/)**: “Optimization for Modern Data Analysis” – This book covers the optimization algorithms that are most commonly used in large-scale data-fitting type tasks, including nonconvex optimization and stochastic optimization. It includes both practical and theoretical considerations e.g. common convergence proof techniques and advice on what types of tasks each algorithm is best suited for.

### Statistics & probability

- **[Tropp’s Matrix Concentration Inequalities](https://tropp.caltech.edu/books/Tro14-Introduction-Matrix-FnTML-rev.pdf)**: A helpful reference for random matrix theory.
- **[Wainwright’s High-Dimensional Statistics](https://www.cambridge.org/core/books/highdimensional-statistics/8A91ECEEC38F46DAB53E9FF8757C7A4E)**: This is a great reference for non-asymptotic high-dimensional statistics, but unfortunately it is behind a paywall. If you need access let Sara know.
- **[Vershynin’s High-Dimensional Probability](https://www.math.uci.edu/~rvershyn/papers/HDP-book/HDP-book.pdf)**: A great resource to learn high dimensional probability, and freely available online.
- **[Statistical Learning Theory](https://web.stanford.edu/class/cs229t/notes.pdf)**: These are notes from Percy Liang’s Stanford class on statistical learning theory; a great reference and free online.
- **[Introduction to Probability for Data Science](https://probability4datascience.com/index.html)**: Targeted at an undergraduate level, for students who want to review the fundamentals using a resource that is balanced between theory and applications.

### Signal processing

- **[Wright-Ma](https://book-wright-ma.github.io/Book-WM-20201206.pdf)**: Book on High-Dimensional Data Analysis with Low-Dimensional Models, which includes a nice introduction to compressive sensing and algorithms for finding sparse, low-rank, or otherwise “simple” models to fit high-dimensional data.
- **[Oppenheim & Schafer](https://github.com/CovMat/EBooks-of-Geophysics/blob/master/Discrete-Time%20Signal%20Processing%20-__%202ed%20-%20Oppenheim.pdf)**: This is the classic textbook on digital signal processing. Chapters 1, 4, 6, 10, and maybe 11 are the most relevant for our lab.
- **[Eldar & Michaeli’s Beyond Bandlimited Sampling](https://arxiv.org/pdf/0812.3066)**: Written on the eve of compressive sensing, this relatively short text covers the main sampling and reconstruction methods and theorems that use uniform samples (rather than random or incoherent samples as in compressed sensing).

### Algorithms & data structures

- **[Princeton’s introductory course on algorithms and data structures](https://www.cs.princeton.edu/courses/archive/spring24/cos226/lectures.php)**: Recommended by Sara. Has online lecture slides, demos, and assignments.
- **[Princeton’s course on design and analysis of algorithms](https://www.cs.princeton.edu/courses/archive/spring18/cos423/lectures.php)**: Also excellent and has all materials online.
- **[Kleinberg & Tardos](https://edisciplinas.usp.br/pluginfile.php/7933913/course/section/6549987/Algorithm%20Design.pdf)**: This is a great reference for algorithms and their design and analysis.

Note that there are plenty of algorithms and data structures not covered in a single course, so feel free to google or ask if you need an algorithm or data structure with a certain specification.

### Computational imaging

- **[Reinhard Heckel’s Deep Learning for Computational Imaging](https://github.com/MLI-lab/deep_inverse_book.github.io/blob/main/assets/deep_inverse_reader.pdf)**: Published in 2024, this is a great introduction to the highlights of computational imaging. It includes an overview of different inverse problems in computational imaging (CT, MRI, cryo-EM, etc.), convex and nonconvex problems, optimization methods, sparsity & compressive sensing, and deep learning methods including unrolled algorithms and generative priors including diffusion models.
- **[Stanley Chan’s Tutorial on Diffusion Models for Imaging and Vision](https://arxiv.org/pdf/2403.18103)**: Written in 2024, this is a great introduction to diffusion models, including how they work and the different ways they have been used so far in imaging problems.
- **[A from-scratch introduction to diffusion models](https://arxiv.org/abs/2406.08929)**
- **[MIT course notes on flow matching models](https://arxiv.org/pdf/2506.02070)**: If you are interested specifically in flow matching diffusion models for images.
- **[Introduction to Principles of MRI](https://larsonlab.github.io/MRI-education-resources/Introduction.html)**: This is a short and interactive e-book to get you started with magnetic resonance imaging. There are public datasets available e.g. [FastMRI](https://fastmri.med.nyu.edu/).
- **[Fundamentals of CT Algorithms](https://epubs.siam.org/doi/book/10.1137/1.9781611976670)**: If you’re interested in metal artifact reduction, check out the [CT-MAR Grand Challenge](https://www.aapm.org/GrandChallenge/CT-MAR/) for public data.

## Resources at Georgia Tech

### Slack

[Slack](https://gatech.enterprise.slack.com/) is our primary mode of communication for research projects; you can join once your GT email address is active. There is also a slack group for ML@GT (any PhD student in the lab is eligible to join) which includes announcements for seminars and networking events.

### Building access

Note that CODA is card-access only. If you are a new lab member, email Shelli Hatcher (and cc Sara) to add access to your BuzzCard. She will probably ask for a photo of your BuzzCard.

### Travel

If you need to travel e.g. to present your work at a conference, let Sara and Venese ([vbl6@gatech.edu](mailto:vbl6@gatech.edu)) know well in advance (buffer by several months!) so that you can get the best rates for registration and travel, and be sure to follow whatever rules are imposed by GT and funders (e.g. booking travel with US Flag airlines). Note that there is some Georgia Tech paperwork required for travel authorization before booking travel, especially for international destinations, so check/ask Venese (cc Sara) before you buy.

- Once per year you can apply for [travel funds from Georgia Tech](https://www.sga.gatech.edu/conferencefunds/) (with a CoE top-up), and additional [travel funds from ECE](https://ece.gatech.edu/sewb/financial-resources), to attend a conference and present your work or to attend a career development workshop. Apply to both!
- Many conferences have travel awards for student authors. Always apply for these if you are eligible.

### Poster printing

- **[Petit Institute poster printing](https://research.gatech.edu/bio/submit-poster)**: The Petit Institute for Bioengineering and Bioscience offers a free poster printing service for members of the Georgia Tech community if you follow their formatting guidelines (maximum short dimension is 36”) and provide at least 48 hours notice before you need your poster printed. Please cc Sara on the email when you submit your poster, in case they need to verify IBB affiliation.
- **[Library poster printer](https://library.gatech.edu/poster-request)**: There is a poster printer in the library that you can use for a small fee (less than you would pay at a commercial print shop, and students get some poster printing allowance on your BuzzCard automatically each semester). Read this page carefully as it includes instructions for how to format and print your poster, and how much time you should budget for printing. Maximum short dimension is 42”.

### Printing & scanning

See [these instructions](https://support.cc.gatech.edu/support-tools/howto/how-print-coda) for regular printing/scanning in Coda.

### STEM outreach/volunteering

Georgia Tech’s College of Lifetime Learning has a fantastic outreach organization called [CEISMC](https://ceismc.gatech.edu/), the Center for Education Integrating Science, Mathematics, and Computing. They organize K-12 weekend STEM activities during the academic year as well as week-long summer programs. There are many ways to get involved, such as leading an activity in a K-12 classroom, speaking to K-12 students about your research or your path from K-12 to graduate school, or planning lessons for summer programs. You can [join a listserv](https://k12.gatech.edu/directory-form) to learn more about outreach opportunities.

### LLM usage

Georgia Tech has some [guidance on LLM usage](https://grad.gatech.edu/sites/default/files/documents/Guidance%20for%20Effective%20and%20Responsible%20Use%20of%20AI%20in%20Research.pdf) and is working on some licenses to use LLM and coding agents with more privacy (and less cost). Check OIT to see if you can get a free license before you buy one.

## Fellowships

Everyone is encouraged to apply for relevant fellowships they are eligible for. Winning a fellowship to fund your PhD (or Postdoc) is prestigious–it shows future employers that you are able to define a compelling research vision and garner resources to pursue it. It also gives you the most flexibility in your research because then your funding is not tied to a specific project-driven funding source (though Sara will make every effort to provide students with research flexibility regardless of fellowship status).

Georgia Tech has [extensive resources](https://grad.gatech.edu/fellowships-and-funding) to help find PhD fellowships based on eligibility, and find resources to help prepare and polish fellowship applications (scroll down to the section on Preparing Fellowship Applications). There is also a [matching tool](https://gatech.scholarshipuniverse.com/) to help find fellowships, that you can access with your GT login. Please peruse these resources and then check in with Sara to decide which fellowship(s) you should apply to. Be aware that many fellowship deadlines are in the fall or even summer. The ML program has a [helpful list of fellowships](https://ml.gatech.edu/content/fellowship-award-opportunities) including typical deadlines and names of past winners (who might be willing to share their application materials and/or general advice). There is also a [GT President’s Postdoctoral Fellowship](https://ppfp.coe.gatech.edu/) and a more comprehensive [list of postdoc fellowships](https://postdocs.gatech.edu/postdoc-resources/fellowships-grants/list) that (prospective) postdocs are encouraged to apply to. If you apply and are not awarded a fellowship, apply again next year (as long as you remain eligible)!

## PhD progress & expectations

Note that Sara is a good resource for questions about research and career development, but not an expert on the PhD graduation requirements (coursework, exams, dissertation committee composition, etc.) of the different degree programs (e.g. ECE, ML) at Georgia Tech. PhD program directors or administrators can better answer questions about degree requirements.

### Publication & presentations

Research is a very nonlinear process and every PhD journey is different, so don’t worry about comparing yourself to others. A good target to aim for at the beginning of your PhD is one first-author paper per year at a “top-tier” venue. As you gain experience, your rate of publication will likely increase, but it’s best to prioritize quality over quantity of publications.

It’s good to have a healthy mixture of first-author papers (where you lead the project and do most of the work) and middle-author papers (where you help someone else out on a paper they are leading). Prioritize your own first-author papers, but be open to opportunities to help your colleagues and labmates as a middle author as it can expose you to new research directions and collaborations.

Note that external feedback in research can be both sparse and noisy, often only provided through paper reviews and citation metrics (and GitHub stars/forks). Sara will provide more frequent (and hopefully less noisy) feedback during research meetings.

Presenting your work is an important skill to build. If you are planning to present your work at a conference or workshop, do a practice talk with the lab in advance to get feedback and refine your slides and delivery.

### Teaching & taking classes

In general, Sara suggests taking courses in topics related to those covered in the “Resources for self study” section of this document. If you aren’t sure what classes to take, feel free to discuss with Sara and/or your fellow students.

If you are considering an academic career, Sara highly recommends spending at least one semester as a teaching assistant. If you are considering teaching, plan a semester ahead and check in with Sara for suggestions on courses to TA. Note that Sara may also on occasion ask lab members to TA, especially for courses she teaches.

### Dissertation & graduation

Plan for your PhD to take 5 years, but sometimes it takes 6 years and this is ok. Once you have completed all the other degree requirements, the final (and most important) requirement is the dissertation. Sara’s advice is to start planning for your dissertation in year 3 of the PhD. Think through the projects you’ve done so far and search for patterns or groupings, or a particular direction you like the best and want to focus on moving forward. It’s not uncommon for a dissertation to be primarily composed of several papers authored by a student in the latter half of their PhD. It’s fine to have additional publications that don’t end up inside your dissertation, in favor of having a dissertation with a clear and compelling story.

### Meeting norms

Sara prefers in-person meetings when possible, but if e.g. someone is out of town then Zoom is her preferred platform for video meetings. Log in with your Georgia Tech SSO.

If you are sick, please stay home and take care of yourself (sleep, hydrate, etc.). If you feel up to meeting, use Zoom until you are sure you are not contagious. If you feel too ill to meet, it’s ok to postpone or skip a meeting until you’ve recovered.

Most meetings will focus on research and include progress updates, idea generation and discussion, etc. It’s a good idea to have a mental or written agenda for each meeting, to keep things on track and make sure we cover everything you want to discuss. Occasionally, meetings may also include things like advice on coursework, PhD progress, and career planning. In general, weekly meetings are a good way to keep a project on track and make sure you aren’t stuck on anything for too long. But, especially if you are a postdoc or more senior student, if you feel you are making good progress and are not stuck on anything, it’s ok to replace a meeting with an asynchronous update on slack.

## Research ethics & best practices

### Ethics of research

First and foremost, only publish results that you (and all coauthors) are confident are correct. Likewise, if you are presenting intermediate results to Sara or other collaborators, present it with calibrated confidence. For example, if you are concerned your implementation might be buggy, say so and maybe we can figure out what’s going on. Never sweep weird behavior under the rug.

Present your work fairly and honestly.

- Don’t oversell your work. It’s good to explain clearly what your contributions are and how your work improves on the prior literature, but always be polite in your descriptions of prior research and avoid effusive praise of your own work. For example, it’s fine to make factual statements like “our method trains 10 times faster than method X” or “our method is novel in XYZ ways” but avoid statements like “our method is groundbreaking.” Likewise, it’s fine to say “method A has XYZ limitations” but avoid overly negative or impolite statements about other papers. Remember that the authors of those other papers may very well read your paper (or be assigned to review it).
- If you got an idea from another paper, acknowledge it. It’s quite common for one paper to say it was inspired by another, and this is a great way to put your work in context.
- If you are presenting a novel method for an existing task, choose appropriate baselines to compare against. It’s ok to exclude a baseline because they do not have public code, their code doesn’t run, or their code requires unrealistic hardware resources, but don’t exclude a baseline because it performs well or requires some work for you to run it.
- If you are including a baseline method, either (1) use its public code as-is (with default settings), (2) tune its hyperparameters following the same strategy and with the same resources you use for tuning your own method, or (3) if the methods are sufficiently similar, compare all methods in the same training framework so that there are no differences due to extraneous “bells and whistles.”
- If you find yourself struggling to beat a baseline method, consider (1) if it uses some auxiliary strategy that could benefit your method too, and (2) if it might be better than your method along one dimension but not necessarily others. For example, a baseline might produce slightly higher fidelity results but take much longer to train or use much more memory.

### Ethics of authorship

Only put your name on a paper if you made a tangible contribution to that paper, and never add or remove a coauthor without their permission. Contributions can include ideas, coding, writing, editing, making figures, collecting data, etc. If you aren’t sure if someone should be a coauthor, have a professional conversation about it, first with the folks who are definitely coauthors and then individually with the prospective coauthor. If someone helped but their contribution does not rise to the level of authorship, or they do not wish to be a coauthor, acknowledge their assistance in the acknowledgements section of the final paper.

In general, the first author (or joint first authors) are the people who did most of the work for the paper, the middle authors helped out on certain aspects of the paper (e.g. made a figure, ran some baselines, edited the text), and the senior author(s) initiated the project idea and advised on the project (and probably did a fair bit of writing or editing). Have a professional discussion with your coauthors about author ordering if there is any uncertainty.

## Access for new members

If you are new member of the group, below is an exhaustive list of what to request access to, and who to request access from.

### Building

- **CODA**: Email Shelli Hatcher (and cc Sara) requesting access. Attach a photo of your BuzzCard to the email.

### Hardware

- **Marigold**: Ask Sara for tailscale access.
- **Violet**: Ask Sara to email IT on your behalf.
- **PACE**: Ask Sara to add you to the group account.

### Software

- **Slack**: Ask Sara to request access to the ML Slack.
- **GitHub org**: Send Ben (bburns46) your GitHub username.
- **Zotero group**: Request access on [the group page](https://www.zotero.org/groups/6356638/voilalab) or send Ben (bburns46) your Zotero account username.
