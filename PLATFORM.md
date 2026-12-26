# Psibase integration

The relay core is shared. The Psibase Cargo workspace enables the deployment-root feature for its header field and consensus vectors. The matching PsiDE SDK uses the earlier header and its packaged vectors. The platform HTML uses the workspace Vite entry points.

Edit and commit all app changes in this repository. Use PsiDE for the standalone build and tests. Run workspace-specific tests through the linked package in Psibase. Files in platform/ rely on those workspace paths and dependencies. When changing shared behavior, run both test suites before updating the Psibase pin.
