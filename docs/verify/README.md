# Verification document

`Qaziyya-for-your-check.docx` was given to the magistrate on 1 January 2027: open questions, decisions already given, and every text in Qaziyya, each with a code.
Keep this copy unchanged. When the edited file comes back, list what changed:

    python3 -I tools/verify/read.py docs/verify/Qaziyya-for-your-check.docx returned.docx

`Qaziyya-for-your-check.codes.json` says which text each code stands for. Put each change in both the app and the handbook.
Never commit the returned file if it holds names or case details.
