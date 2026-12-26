//! Call-only subset of Ipfs/service. Identical wire types and entry points
//! for the two writes Relay makes to the content store.
#![allow(non_snake_case)]
#[derive(
    Debug,
    Clone,
    psio::PsszPack,
    psio::PsszUnpack,
    psio::PsszView,
    psio::ToPsszSchema,
    psio::JsonText,
    psio::Serde,
)]
pub struct ChunkIn {
    pub hash: psibase::Checksum256,
    pub data: Vec<u8>,
}

#[psibase::service(name = "ipfs", dispatch = false)]
#[allow(unused_variables)]
mod service {
    use super::ChunkIn;

    #[action]
    fn putChunks(chunks: Vec<ChunkIn>, tier: u8) {
        unimplemented!()
    }

    #[action]
    fn setPath(path: String, id: String) {
        unimplemented!()
    }
}
