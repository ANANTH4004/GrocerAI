import { orderGroceries } from './bot/newbot_bedrock.js'
import { groceries } from './data/groceries.js'

/*
 * Simple example: Order groceries and extract cart data with Bedrock
 */

async function main() {
  try {
    console.log('Starting Zepto bot with Bedrock extraction...\n')

    // Run the bot - it will automatically extract data with Bedrock
    const result = await orderGroceries(groceries)

    console.log('\n========================================')
    console.log('FINAL RESULT')
    console.log('========================================\n')

    if (result.items) {
      console.log('✓ Items extracted:', result.items.length)
      console.log('✓ Grand Total:', result.billing?.grandTotal || 'N/A')
    } else {
      console.log('Raw data returned (LLM processing disabled)')
      console.log(result)
    }

  } catch (error) {
    console.error('\n❌ Error:', error.message)
    process.exit(1)
  }
}

main()
