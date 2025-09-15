import { WebClient } from '@slack/web-api';
import fs from 'fs';
import path from 'path';


const slackToken = 'xoxb-7865618189682-7868149210004-qtS3crxvH3MywJZ2WAht4CIR';
const slackChannel = 'C07RJ3L18SG';

const slackClient = new WebClient(slackToken);

export async function sendFileToSlack(filePath: string) {
  try {
    const response = await slackClient.files.uploadV2({
      channel_id: slackChannel,
      file: fs.createReadStream(filePath),
      filename: path.basename(filePath),
      title: 'Accessibility Report',
      initial_comment: 'Here is the full accessibility report with violations.'
    });

    console.log('✅ Report successfully sent to Slack:', response.ok);
  } catch (error) {
    console.error('❌ Failed to send the report to Slack:', error);
  }
}

export async function consolidateReportsAndSend(reportDir: string) {
  const files = fs.readdirSync(reportDir);
  console.log(`📂 Merging reports from directory: ${reportDir}`);
  console.log(`📄 Found report files:`, files);

  let finalReport = `Accessibility Violations Consolidated Report\n\n`;

  files.forEach((file) => {
    const filePath = path.join(reportDir, file);
    console.log(`🔍 Including file in report: ${file}`);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    finalReport += `Report from file: ${file}\n`;
    finalReport += fileContent + '\n';
    finalReport += '--------------------------------------------------\n';
  });

  const consolidatedFilePath = path.join(reportDir, 'final-accessibility-report.txt');
  fs.writeFileSync(consolidatedFilePath, finalReport);
  console.log(`✅ Final consolidated report saved: ${consolidatedFilePath}`);

  await new Promise((resolve) => setTimeout(resolve, 2000));

  await sendFileToSlack(consolidatedFilePath);

  console.log('🧹 Cleaning up old report files...');
  files.forEach((file) => {
    try {
      fs.unlinkSync(path.join(reportDir, file));
      console.log(`🗑️ Deleted: ${file}`);
    } catch (error) {
      console.error(`❌ Failed to delete file: ${file}`, error);
    }
  });

  if (fs.existsSync(consolidatedFilePath)) {
    try {
      fs.unlinkSync(consolidatedFilePath);
      console.log(`🗑️ Deleted consolidated report: ${consolidatedFilePath}`);
    } catch (error) {
      console.error(`❌ Failed to delete final consolidated report:`, error);
    }
  }

  const remainingFiles = fs.readdirSync(reportDir);
  if (remainingFiles.length === 0) {
    console.log(`✅ Report directory is now empty.`);
  } else {
    console.warn(`⚠️ Some files were not deleted:`, remainingFiles);
  }
}