//! Match the trusted Transact reply in place. Keep service-only lookups out
//! of relay-core because that crate also determines the verifier's code hash.

use psibase::{Checksum256, ClaimPsszAccessors, Transaction, TransactionPsszAccessors};

pub(super) fn carries(
    transaction: psio::PsszView<'_, Transaction>,
    checker: &Checksum256,
    digest: &Checksum256,
) -> bool {
    if *checker == [0; 32] {
        return false;
    }
    let claims = transaction.claims();
    let matched = claims
        .iter()
        .any(|claim| claim.verifier().bytes() == &checker.0[..] && claim.rawData().bytes() == &digest.0[..]);
    matched
}
