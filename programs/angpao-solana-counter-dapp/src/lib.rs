use anchor_lang::prelude::*;
declare_id!("11111111111111111111111111111111");
#[program]
pub mod angpao_solana_counter_dapp {
    use super::*;
    pub fn ping(_ctx: Context<Ping>) -> Result<()> { Ok(()) }
}
#[derive(Accounts)]
pub struct Ping {}
